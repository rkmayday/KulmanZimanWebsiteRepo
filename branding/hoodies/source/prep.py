# turns the rendered art into screen-print ink layers (transparent PNGs)
import numpy as np, cv2, sys
def load(k): 
    i=cv2.imread(f'a{k}.png')[...,::-1].astype(np.float32)/255; return i[...,0],i[...,1],i[...,2]
def up(v,w): return cv2.resize(v,(w,round(v.shape[0]*w/v.shape[1])),interpolation=cv2.INTER_CUBIC)
def ht(cov,cell=15,ang=45,soft=.22):
    H,W=cov.shape;y,x=np.mgrid[0:H,0:W].astype(np.float32);a=np.deg2rad(ang);u=(x*np.cos(a)+y*np.sin(a))*np.pi/cell;v=(-x*np.sin(a)+y*np.cos(a))*np.pi/cell
    s=.5+.25*(np.cos(2*u)+np.cos(2*v));c=np.clip(cov,0,1);return np.clip((c-(1-s)*.98-.01)/soft*1.0+.5,0,1)*(c>.015)
def crv(v,lo,hi,g=1.): return np.clip((v-lo)/(hi-lo),0,1)**g
def grit(shape,amt,seed):
    r=np.random.default_rng(seed);n=cv2.resize(cv2.GaussianBlur(r.standard_normal((shape[0]//3+1,shape[1]//3+1)).astype(np.float32),(0,0),1.1),(shape[1],shape[0]));b=cv2.resize(cv2.GaussianBlur(r.standard_normal((shape[0]//40+2,shape[1]//40+2)).astype(np.float32),(0,0),2),(shape[1],shape[0]));n=n/n.std()+b/b.std()*.7;return np.clip((n+amt)*2.2,0,1)
def save(name,layers,w,h):
    out=np.zeros((h,w,4),np.float32)
    for a,c in layers:
        c=np.array(c,np.float32)/255;A=out[...,3];na=a+A*(1-a);out[...,:3]=(c*a[...,None]+out[...,:3]*(A*(1-a))[...,None])/np.maximum(na,1e-4)[...,None];out[...,3]=na
    cv2.imwrite(name,(np.clip(out,0,1)[...,[2,1,0,3]]*255).astype(np.uint8))
NAVY=(27,36,68);SL=(122,146,208);OW=(245,241,232);LT=(176,194,236)
def car():
    v,ac,a=[up(x,3500) for x in load(0)];g=crv(v,.10,1.02,1.15);ink=ht(1-g,14);body=np.clip(up(load(0)[2],3500),0,1);sh=(v<.25)&(a<.995)
    solid=(a>.99).astype(np.float32);solid=cv2.GaussianBlur(solid,(0,0),1.2);gs=ht(np.clip(a*(1-solid),0,1)*.9,14)
    save('k_car.png',[(gs,NAVY),(solid,OW),(solid*np.clip(ac,0,1),SL),(ink*solid,NAVY)],v.shape[1],v.shape[0])
def close():
    v,ac,a=load(1);g=v*a+ (1-a)*.0
    H,W=v.shape;y,x=np.mgrid[0:H,0:W].astype(np.float32)/H
    bgr=.78-.5*crv(y,0,.9);r=np.random.default_rng(4);st=cv2.GaussianBlur(r.standard_normal((H,W)).astype(np.float32),(0,0),sigmaX=60,sigmaY=1.6);bgr+=st/st.std()*.10
    g=np.where(a>.02,v*a+bgr*(1-a),bgr);g=up(g,1900);g=g[:,260:1660];ac=up(ac,1900)[:,260:1660]
    g=crv(g,.16,.92,1.25);ink=ht(1-g,12);f=np.ones_like(g);hh=g.shape[0];yy=np.arange(hh)[:,None]/hh;r=np.random.default_rng(8);col=cv2.GaussianBlur(r.standard_normal((1,g.shape[1])).astype(np.float32),(0,0),9);col/=col.std();f=np.clip((.93+col*.05-yy)/.10,0,1);f=ht(f*1.02,12)*(f>0)
    full=np.ones_like(g);save('k_close.png',[(full*f,OW),(np.clip(ac,0,1)*f,SL),(ink*f,NAVY)],g.shape[1],g.shape[0])
def mtn():
    v,_,a=[up(x,3600) for x in load(2)];g=crv(v,.12,.98,1.15);ink=ht(g*a,13);solid=crv(a,.5,.9)
    save('k_mtn.png',[(solid,(24,26,32)),(ink,(236,240,248))],v.shape[1],v.shape[0])
def sea():
    v,s,_=[up(x,3000) for x in load(3)];H,W=v.shape;hz=int(H*.56);y=np.arange(H)[:,None]/H
    sky=(np.arange(H)[:,None]<hz)&(s<.5);sn=s>.5
    g=crv(v,.08,1.,1.1);ink=ht(1-g,13);full=np.ones_like(v)
    st=np.ones_like(v)
    for i in range(7):
        y0=.30+i*.040;w=.004+i*.0026;st*=1-np.clip((w-np.abs(y-y0))/.0008,0,1)
    warm=(244,196,140)
    save('k_sea.png',[(full,OW),(sn*st,warm),(sky*ht(np.clip(.62-.55*y/.56,0,1),13,20),(150,178,226)),(ink*(1-sn),NAVY)],W,H)
def chrome():
    N=3600;im=cv2.imread('logo_big.png',0).astype(np.float32)/255;H,W=im.shape;m=(im>.5).astype(np.uint8);d=cv2.distanceTransform(m,cv2.DIST_L2,5);w=150.;t=np.clip(d/w,0,1);z=w*.95*np.sqrt(1-(1-t)**2+1e-6);z=cv2.GaussianBlur(z,(0,0),9);z=np.where(m>0,z,0);gx=cv2.Sobel(z,cv2.CV_32F,1,0,ksize=5)/128;gy=cv2.Sobel(z,cv2.CV_32F,0,1,ksize=5)/128
    gx=cv2.GaussianBlur(gx,(0,0),4);gy=cv2.GaussianBlur(gy,(0,0),4);nz=1/np.sqrt(1+gx*gx+gy*gy);nx=-gx*nz;ny=gy*nz
    Y,X=np.mgrid[0:H,0:W].astype(np.float32)/H;ry=2*nz*ny+.16*np.sin(X*5+1)+.25*(.5-Y);rx=2*nz*nx
    k=[-2,-1.0,-.55,-.20,-.03,.0,.05,.22,.50,.85,1.2,2];V=[(20,26,54),(40,54,104),(120,144,206),(214,224,246),(255,255,255),(16,22,48),(40,58,116),(116,142,208),(214,226,250),(255,255,255),(150,172,226),(60,80,140)]
    c=np.stack([np.interp(ry+.18*rx,k,[v[i] for v in V]) for i in range(3)],-1);hl=np.exp(-((nx+.45)**2+(ny-.55)**2)/.012)[...,None];c=c*(1-hl)+255*hl
    a=cv2.GaussianBlur(im,(0,0),.8);o=np.dstack([c[...,::-1],a*255]);cv2.imwrite('k_chrome.png',np.clip(o,0,255).astype(np.uint8))
def silkf(W,H,sc=1.,seed=0):
    y,x=np.mgrid[0:H,0:W].astype(np.float32);u=x/W*sc*(W/H)*1.0;v=y/H*sc
    w1=np.sin(u*2.3+v*1.1+.6+seed)+.5*np.sin(u*4.1-v*2.2+1.7);p=v*3.1-u*1.9+.55*w1+.25*np.sin(u*6.+v*3.+w1)
    h=.5*np.sin(p*2.2)+.30*np.sin(p*4.1+1.2*w1+.8)+.12*np.sin(p*8.3+w1*2.);gy,gx=np.gradient(h,1/H,1/H);gx*=.16;gy*=.16;nz=1/np.sqrt(1+gx*gx+gy*gy);l=(-gx*-.45-gy*-.62)*nz+nz*.64
    sp=np.clip(l,0,1);return np.clip(.10+.62*sp**1.6+.5*np.clip((sp-.72)/.28,0,1)**2.2,0,1)
def tone(s,K=((10,13,28),(28,38,76),(62,80,134),(128,148,208),(214,224,246))):
    k=np.linspace(0,1,len(K));return np.stack([np.interp(s,k,[c[i] for c in K]) for i in range(3)],-1)
def silk():
    s=silkf(1800,2200,1.25,2.);cv2.imwrite('k_silk.jpg',tone(s)[...,::-1].astype(np.uint8),[1,95])
    s=silkf(2760,2580,1.45,2.);cv2.imwrite('k_silkall.jpg',tone(np.clip(s*.80,0,1))[...,::-1].astype(np.uint8),[1,95])
if __name__=='__main__':
    for n in sys.argv[1:]: globals()[n]()
