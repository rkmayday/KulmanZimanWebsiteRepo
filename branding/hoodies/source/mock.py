import numpy as np, cv2, sys
from concurrent.futures import ThreadPoolExecutor
V={}
def view(n):
    if n not in V:
        z=np.load(n+'.npz');V[n]={k:z[k].astype(np.float32) for k in z.files}
        v=V[n];v['gxs']=cv2.GaussianBlur(v['gx'],(0,0),5);v['gys']=cv2.GaussianBlur(v['gy'],(0,0),5)
    return V[n]
H,W=2580,2760
lin=lambda c:(np.array(c,np.float32)/255)**2.2
rng=np.random.default_rng(1)
def nz(sx,sy,seed,q=1):
    r=np.random.default_rng(seed).standard_normal((H//q+1,W//q+1)).astype(np.float32);r=cv2.GaussianBlur(r,(0,0),sigmaX=sx/q,sigmaY=sy/q);r/=r.std();return cv2.resize(r,(W,H)) if q>1 else r[:H,:W]
def base(v,c,parts={},tex=None):
    b=np.empty((H,W,3),np.float32);b[:]=lin(c)
    for k,cc in parts.items():
        m=v.get('m_'+k)
        if m is not None: b=b*(1-m[...,None])+lin(cc)*m[...,None]
    if isinstance(tex,str) and tex=='heather':
        n=nz(5,1.3,5)*.45+nz(1.4,2.4,6)*.55+nz(3,3,7)*.35;b*=np.clip(1+.12*n,.35,1.5)[...,None]
    if isinstance(tex,str) and tex=='wash':
        n=nz(90,90,8,8)*.5+nz(30,40,9,4)*.35+nz(8,8,10,2)*.2;b*=np.clip(1+.16*n,.6,1.6)[...,None]
    if isinstance(tex,np.ndarray):
        rb=np.maximum.reduce([v.get('m_'+k,np.zeros((H,W),np.float32)) for k in('cuff','hem','cord','metal','in')])[...,None];b=tex*(1-rb)+b*rb
    for k,cc in (('metal',(176,178,184)),):
        m=v.get('m_'+k)
        if m is not None:b=b*(1-m[...,None])+lin(cc)*m[...,None]
    return b
def put(v,b,ex,art,x,y,w,mode='print',on=('body',),op=.97):
    p=cv2.imread('p_%s.png'%art,-1).astype(np.float32)/255;h=round(p.shape[0]*w/p.shape[1]);A=p[...,3:];q=np.dstack([(p[...,2::-1]**2.2)*A,A]);q=cv2.resize(q,(w,h),interpolation=cv2.INTER_AREA)
    full=np.zeros((H,W,4),np.float32);x0=int(x-w/2);full[y:y+h,x0:x0+w]=q
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32);full=cv2.remap(full,xx+v['gxs']*4,yy+v['gys']*4,cv2.INTER_LINEAR)
    m=sum(v['m_'+k] for k in on if 'm_'+k in v);m=np.clip(m,0,1);a=full[...,3]*m*op;col=full[...,:3]/np.maximum(full[...,3:],1e-3)
    if mode!='print':
        d=cv2.GaussianBlur(a,(0,0),2.2 if mode=='emb' else 6);gx=cv2.Sobel(d,cv2.CV_32F,1,0)/8;gy=cv2.Sobel(d,cv2.CV_32F,0,1)/8;k=2.6 if mode=='emb' else 9.
        ex*=np.clip(1+k*(gx*.55+gy*.75),.45,1.7);sh=cv2.GaussianBlur(cv2.warpAffine(a,np.float32([[1,0,3],[0,1,5]]),(W,H)),(0,0),4 if mode=='emb' else 7);ex*=1-.34*sh*(1-a)
        if mode=='emb': ex*=1+a*(.07*np.sin((xx*.8+yy)*2*np.pi/5.2))
    else: col=col*(1+.05*nz(1,1,33)[...,None])
    if mode=='tonal': col=np.broadcast_to(lin((46,60,104)),col.shape)
    b[:]=b*(1-a[...,None])+col*a[...,None]
def shade(v,b,ex):
    sh=np.clip(v['sh'],0,1.5)*ex;lum=b.mean(-1,keepdims=True);im=b*np.clip(sh,0,1.45)[...,None];dark=np.clip(1-lum*6,0,1)
    im+=dark*np.array([.013,.015,.021],np.float32)*(np.clip(sh-.62,0,1.2)**1.5)[...,None]*1.3+v['rim'][...,None]*.012;return im
BG=(226,226,224)
def scene(items,w,h):
    yy,xx=np.mgrid[0:h,0:w].astype(np.float32);g=1.03-.16*((xx/w-.42)**2+(yy/h-.36)**2)**.5-.03*yy/h;c=lin(BG)*g[...,None]
    c=c.astype(np.float32)
    for im,a,cx,cy,s in items:
        M=np.float32([[s,0,cx-W/2*s],[0,s,cy-H/2*s]]);k=max(1,0);bl=.5/s*.9
        if s<.8: im=cv2.GaussianBlur(im,(0,0),.42/s);a=cv2.GaussianBlur(a,(0,0),.42/s)
        A=cv2.warpAffine(a,M,(w,h),flags=cv2.INTER_LINEAR);I=cv2.warpAffine(im*a[...,None],M,(w,h),flags=cv2.INTER_LINEAR)
        for dx,dy,sg,am in((10,16,9,.22),(26,44,34,.26),(40,80,90,.16)):
            sh=cv2.GaussianBlur(cv2.warpAffine(A,np.float32([[1,0,dx*s],[0,1,dy*s]]),(w,h)),(0,0),sg*s);c*=(1-am*sh)[...,None]
        c=c*(1-A[...,None])+I
    o=np.clip(c,0,1)**(1/2.2)*255+np.random.default_rng(0).normal(0,.6,(h,w,1));return np.clip(o,0,255).astype(np.uint8)
CREAM=(240,235,223);NAVY=(25,33,60);BLK=(25,26,30);CHAR=(52,53,58);HEA=(196,198,203);SLB=(151,167,198);STONE=(222,218,208)
def sil():
    i=cv2.resize(cv2.imread('k_silkall.jpg')[...,::-1],(W,H)).astype(np.float32);return (i/255)**2.2
def R(front,c,prints,parts={},tex=None):
    v=view('front' if front else 'back');b=base(v,c,parts,tex() if callable(tex) else tex);ex=np.ones((H,W),np.float32)
    for p in prints: put(v,b,ex,*p[:4],**(p[4] if len(p)>4 else {}))
    return shade(v,b,ex),v['a']
BX,CX=1380,1712
D={
'01-race-day':(CREAM,[('race',BX,945,985)],[('chest',1746,900,350)],{},None,0),
'02-web-surf-club':(SLB,[('surf',BX,925,1030)],[('chestsurf',1740,880,350)],{},'wash',0),
'03-build-higher':(CHAR,[('mtn',BX,960,950)],[('chestw',1746,900,350)],{},'wash',0),
'04-chrome':(NAVY,[('chrome',BX,955,1060)],[('logow',CX,900,200)],{},None,0),
'05-silk-poster':(STONE,[('silk',BX,945,930)],[('logon',CX,900,200)],{},None,0),
'06-blackout':(BLK,[('nape',BX,960,300)],[('logow',CX,900,190,dict(mode='emb'))],{},None,1),
'07-varsity':(HEA,[('napen',BX,960,300)],[('varsity',BX,1070,1030)],{},'heather',1),
'08-colorblock':(CREAM,[('napen',BX,960,300)],[('patch',BX,1120,600,dict(mode='emb'))],{k:NAVY for k in('hood','rim','in','sleeve','cuff','hem','cord')},None,1),
'09-tonal':(NAVY,[('nape',BX,960,300)],[('logow',BX,985,960,dict(mode='tonal'))],{},None,1),
'10-silk-all-over':(NAVY,[('logow',BX,1000,210)],[('logow',CX,900,200)],{},sil,1)}
def make(k):
    c,pb,pf,parts,tex,ff=D[k];B=R(0,c,pb,parts,tex);F=R(1,c,pf,parts,tex)
    w,h=3200,2000
    hero,sec=(F,B) if ff else (B,F)
    im=scene([(*sec,2360,1080,.64),(*hero,1010,985,.80)],w,h);cv2.imwrite(f'h_{k}.png',im[...,::-1]);return k
if __name__=='__main__':
    ks=[k for k in D if not sys.argv[1:] or k[:2] in sys.argv[1:]]
    for k in ks: make(k)
