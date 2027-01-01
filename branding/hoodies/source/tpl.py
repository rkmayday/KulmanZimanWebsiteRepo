import numpy as np, cv2, re, sys
W,H=1600,1720
rng=np.random.default_rng(5)
def path(d,mir=False):
    t=re.findall(r'[MCLZ]|-?\d+\.?\d*',d);i=0;P=[];c=None;cmd=None
    while i<len(t):
        if t[i] in 'MCLZ': cmd=t[i];i+=1
        if cmd=='Z': continue
        if cmd in 'ML': c=np.array([float(t[i]),float(t[i+1])]);i+=2;P.append(c);cmd='L'
        elif cmd=='C':
            a=np.array([float(x) for x in t[i:i+6]]).reshape(3,2);i+=6
            for u in np.linspace(0,1,40)[1:]: P.append((1-u)**3*c+3*(1-u)**2*u*a[0]+3*(1-u)*u*u*a[1]+u**3*a[2])
            c=a[2]
    P=np.array(P)
    if mir: P=P.copy();P[:,0]=W-P[:,0]
    return P
def mask(P):
    m=np.zeros((H*2,W*2),np.uint8);cv2.fillPoly(m,[np.round(P*2*16).astype(np.int32)],255,cv2.LINE_AA,4)
    return cv2.resize(m,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)/255
def G(a,s): return cv2.GaussianBlur(a,(0,0),s)
def dist(m): return cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,5)
def noise(sx,sy,seed,ang=0):
    r=np.random.default_rng(seed);n=r.standard_normal((H//4,W//4)).astype(np.float32)
    n=cv2.GaussianBlur(n,(0,0),sigmaX=sx/4,sigmaY=sy/4);n/=n.std();n=cv2.resize(n,(W,H),interpolation=cv2.INTER_CUBIC)
    if ang: n=cv2.warpAffine(n,cv2.getRotationMatrix2D((W/2,H/2),ang,1.35),(W,H),borderMode=cv2.BORDER_REFLECT)
    return n
def stroke(h,pts,w,a,sharp=.45):
    """tapered fold ridge: a>0 ridge with a crease on one side"""
    pts=np.array(pts,float);u=np.linspace(0,1,60)
    if len(pts)==2: pts=np.array([pts[0],(pts[0]+pts[1])/2,pts[1]])
    if len(pts)==3: q=np.array([(1-t)**2*pts[0]+2*(1-t)*t*pts[1]+t*t*pts[2] for t in u])
    else: q=np.array([(1-t)**3*pts[0]+3*(1-t)**2*t*pts[1]+3*(1-t)*t*t*pts[2]+t**3*pts[3] for t in u])
    x0,y0=np.maximum(q.min(0)-w*4,0).astype(int);x1,y1=np.minimum(q.max(0)+w*4,[W,H]).astype(int)
    if x1<=x0 or y1<=y0:return
    yy,xx=np.mgrid[y0:y1:2,x0:x1:2].astype(np.float32)
    best=np.full(xx.shape,1e9,np.float32);sd=np.zeros_like(best);tt=np.zeros_like(best)
    d=np.gradient(q,axis=0);d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-6
    for k in range(60):
        dx=xx-q[k,0];dy=yy-q[k,1];D=dx*dx+dy*dy;m=D<best;best[m]=D[m];sd[m]=(dx*-d[k,1]+dy*d[k,0])[m];tt[m]=u[k]
    r=np.sqrt(best)*np.sign(sd);tap=np.clip(np.sin(np.pi*np.clip(tt,0,1)),0,1)**.7
    ww=w*(.45+.55*tap)
    f=np.exp(-(r/ww)**2)-sharp*np.exp(-((r-ww*1.25)/(ww*.75))**2)
    f=f*tap*a
    h[y0:y1,x0:x1]+=cv2.resize(f.astype(np.float32),(x1-x0,y1-y0),interpolation=cv2.INTER_LINEAR)
def puff(d,w,h): 
    m=(d>0).astype(np.float32);e=G(d,max(w*.10,1.2))/np.maximum(G(m,max(w*.10,1.2)),.05);e=np.minimum(e,d*1.25);t=np.clip(e/w,0,1);o=h*np.sqrt(1-(1-t)**2+1e-6)
    k=w*.16;b=G(o*m,k)/np.maximum(G(m,k),.05);q=np.clip(d/(w*.5),0,1);return o*(1-q)+b*q
class Garment:
    def __init__(s): s.h=np.zeros((H,W),np.float32);s.a=np.zeros((H,W),np.float32);s.occ=np.ones((H,W),np.float32);s.seam=np.zeros((H,W),np.float32);s.rib=np.zeros((H,W),np.float32);s.ids={};s.dark=np.ones((H,W),np.float32)
    def add(s,name,m,h,shadow=(6,12,16,.45),dark=1):
        if shadow:
            dx,dy,sg,am=shadow;sh=G(cv2.warpAffine(m,np.float32([[1,0,dx],[0,1,dy]]),(W,H)),sg);s.occ*=1-am*sh*(1-m)
            sh=G(m,4);s.occ*=1-.20*sh*(1-m)
        s.h=s.h*(1-m)+h*m;s.a=np.maximum(s.a,m);s.occ=s.occ*(1-m)+m;s.dark=s.dark*(1-m)+dark*m;s.seam*=1-m;s.rib*=1-m
        for k in s.ids: s.ids[k]=s.ids[k]*(1-m)
        s.ids[name]=np.maximum(s.ids.get(name,0),m)
def seamline(g,pts,w=2.2,am=1.):
    l=np.zeros((H,W),np.float32);cv2.polylines(l,[np.round(np.array(pts)*16).astype(np.int32)],False,1.,2,cv2.LINE_AA,4)
    k=g.a; g.h-=G(l,3.2)*9*am*k;g.seam=np.maximum(g.seam,G(l,1.1)*1.6*am)
def stitches(g,pts,off=0):
    p=np.array(pts);s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))];n=int(s[-1]/9)
    l=np.zeros((H,W),np.float32)
    for i in range(n):
        a=np.array([np.interp(i*9+o,s,p[:,0]) for o in(0,5.5)]);b=np.array([np.interp(i*9+o,s,p[:,1]) for o in(0,5.5)])
        cv2.line(l,(int(a[0]*16),int(b[0]*16)),(int(a[1]*16),int(b[1]*16)),1.,1,cv2.LINE_AA,4)
    g.h+=G(l,.8)*1.6;g.seam=np.maximum(g.seam,G(l,.7)*.55)
def curve(d,mir=False): return path(d,mir)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
# ---------- shapes
SL="M 452 372 C 372 392 322 452 300 560 C 268 720 236 880 222 1040 C 212 1150 210 1240 218 1312 C 250 1340 340 1344 372 1318 C 392 1230 404 1120 424 1000 C 444 880 470 760 494 650 C 500 560 500 440 452 372 Z"
CUFF="M 226 1306 C 222 1340 226 1390 232 1420 C 262 1436 328 1438 356 1424 C 364 1392 370 1340 368 1308 C 330 1326 262 1326 226 1306 Z"
BODY="M 640 292 C 580 330 500 350 446 372 C 436 440 446 560 462 660 C 462 860 446 1100 444 1290 C 444 1360 452 1410 462 1436 L 1138 1436 C 1148 1410 1156 1360 1156 1290 C 1154 1100 1138 860 1138 660 C 1154 560 1164 440 1154 372 C 1100 350 1020 330 960 292 C 900 320 700 320 640 292 Z"
HEM="M 462 1414 C 468 1470 474 1510 480 1536 C 640 1556 960 1556 1120 1536 C 1126 1510 1132 1470 1138 1414 C 960 1428 640 1428 462 1414 Z"
def sleeve(g,mir,seed):
    r=np.random.default_rng(seed);m=mask(path(SL,mir));d=dist(m);h=puff(d,92,62)
    X=lambda x:W-x if mir else x
    f=np.zeros((H,W),np.float32)
    # elbow + stacked folds down to the cuff
    for i,(y,a,w,tilt) in enumerate([(470,7,26,70),(600,8,24,90),(735,12,22,-60),(800,14,20,40),(858,13,18,-46),(930,10,22,70),(1020,11,20,-50),(1085,13,17,34),(1140,15,16,-28),(1190,16,15,24),(1236,17,14,-16),(1276,15,12,10)]):
        cx=np.interp(y,[400,700,1000,1300],[400,368,318,294]);ln=np.interp(y,[400,1000,1300],[78,92,82])*r.uniform(.8,1.15);y+=r.uniform(-12,12);o=r.uniform(-24,24)
        stroke(f,[(X(cx-ln+o),y-tilt/2),(X(cx+o),y+r.uniform(8,24)),(X(cx+ln+o),y+tilt/2)],w*r.uniform(.85,1.2),a*r.uniform(.8,1.2),.6)
    stroke(f,[(X(440),420),(X(390),640),(X(340),900)],34,9);stroke(f,[(X(478),640),(X(420),720),(X(330),760)],22,11,.7);stroke(f,[(X(486),610),(X(440),640),(X(350),640)],18,8,.7)
    f+=noise(30,16,seed+3)*2.2+noise(70,40,seed+4)*3.0
    g.add('sleeve',m,h+f*np.clip(d/34,0,1),None)
    m=mask(path(CUFF,mir));d=dist(m);rb=np.sin((xx+ (yy-1300)*(.03 if mir else -.03))*2*np.pi/9.5)
    g.add('cuff',m,puff(d,46,40)+rb*1.5+noise(18,30,seed+9)*1.6,(0,5,7,.35));g.rib=np.maximum(g.rib,m*(.5-.5*rb))
def body(g,seed,front):
    r=np.random.default_rng(seed);m=mask(path(BODY));d=dist(m);h=puff(d,175,74)
    f=np.zeros((H,W),np.float32)
    for mir in(0,1):
        X=lambda x:W-x if mir else x
        k=lambda:r.uniform(.8,1.25)
        stroke(f,[(X(472),655),(X(545),720),(X(640),700)],26*k(),13*k(),.7);stroke(f,[(X(470),690),(X(540),800),(X(660),850)],28*k(),11*k(),.6)
        stroke(f,[(X(468),640),(X(520),560),(X(560),440)],30*k(),10*k(),.5);stroke(f,[(X(470),760),(X(520),930),(X(600),1060)],34*k(),9*k(),.5)
        stroke(f,[(X(458),1000),(X(530),1120),(X(560),1300)],36*k(),9*k(),.5)
        for i,(x0,y0,x1,y1,x2,y2,w,a) in enumerate([(470,1180,560,1300,700,1400,30,12),(468,1290,560,1370,690,1426,24,13),(480,1380,580,1404,720,1410,18,10),(560,1150,640,1290,780,1390,34,7),(466,1080,520,1210,620,1330,32,9)]):
            o=lambda:r.uniform(-22,22);stroke(f,[(X(x0+o()*.4),y0+o()),(X(x1+o()),y1+o()),(X(x2+o()*2),y2+o()*.5)],w*k(),a*k(),.6)
    stroke(f,[(700,620),(690,900),(720,1260)],60,7,.3);stroke(f,[(905,700),(930,980),(900,1330)],64,7,.3);stroke(f,[(600,900),(790,960),(1000,905)],50,4,.3)
    f+=noise(60,120,seed+1)*3.2+noise(34,26,seed+2)*1.3+noise(130,90,seed+3)*5.5+noise(22,70,seed+5,28)*1.3+noise(22,70,seed+6,-28)*1.3
    g.add('body',m,h+f*np.clip(d/40,0,1),(0,8,16,.22))
    # drop-shoulder armhole seams
    for mir in(0,1):
        s=curve("M 447 374 C 438 440 448 560 463 662",mir);seamline(g,s,am=.7);ss=s.copy();ss[:,0]+=(-9 if mir else 9);stitches(g,ss)
    m=mask(path(HEM));d=dist(m);rb=np.sin(xx*2*np.pi/10.5)
    g.add('hem',m,puff(d,60,46)+rb*1.7+noise(60,20,seed+8)*2.6,(0,6,8,.38));g.rib=np.maximum(g.rib,m*(.5-.5*rb))
    st=curve("M 462 1406 C 640 1420 960 1420 1138 1406");stitches(g,st)
def back():
    g=Garment()
    # inside of the neck
    m=mask(path("M 640 300 C 650 240 720 214 800 212 C 880 214 950 240 960 300 C 930 380 670 380 640 300 Z"));g.add('in',m,np.full((H,W),5,np.float32)+noise(20,20,2)*1,None,.55)
    sleeve(g,0,21);sleeve(g,1,57);body(g,11,False)
    HOOD="M 622 300 C 640 262 700 246 800 244 C 900 246 960 262 978 300 C 1004 352 996 404 960 462 C 920 528 860 596 800 606 C 740 596 680 528 640 462 C 604 404 596 352 622 300 Z"
    m=mask(path(HOOD));d=dist(m);f=np.zeros((H,W),np.float32)
    for p,w,a in [([(640,330),(720,430),(780,585)],30,15),([(960,330),(886,440),(822,580)],30,15),([(625,345),(700,330),(800,345),(975,330)],24,12),([(660,420),(760,400),(940,420)],30,9),([(690,300),(740,420),(770,520)],20,8),([(915,300),(870,400),(840,500)],22,8),([(670,490),(790,520),(930,490)],24,7)]: stroke(f,p,w,a,.6)
    f+=noise(40,40,71)*3+noise(18,18,72)*1
    g.add('hood',m,puff(d,120,88)+f*np.clip(d/30,0,1),(4,26,26,.55))
    seamline(g,curve("M 800 262 C 804 380 798 500 800 600"),am=.8)
    for o in(-9,9): stitches(g,curve("M %d 262 C %d 380 %d 500 %d 592"%(800+o,804+o,798+o,800+o)))
    # hood opening rim, rolled
    m=mask(path("M 622 300 C 640 256 700 234 800 232 C 900 234 960 256 978 300 C 960 322 900 300 800 298 C 700 300 640 322 622 300 Z"));d=dist(m);g.add('rim',m,puff(d,26,34)+40+noise(40,14,77)*2.5,(0,6,9,.4));stitches(g,curve("M 640 306 C 700 290 760 288 800 288 C 840 288 900 290 960 306"))
    return g
def front():
    g=Garment()
    O="M 606 404 C 560 330 590 210 660 150 C 710 112 890 112 940 150 C 1010 210 1040 330 994 404 C 930 470 670 470 606 404 Z"
    m=mask(path(O));d=dist(m);f=np.zeros((H,W),np.float32)
    for p,w,a in [([(610,360),(640,240),(720,150)],30,12),([(990,360),(960,240),(880,150)],30,12),([(690,135),(800,165),(910,135)],20,9)]: stroke(f,p,w,a,.5)
    g.add('hood',m,puff(d,80,66)+(f+noise(36,36,81)*3)*np.clip(d/30,0,1),None)
    m=mask(path("M 660 392 C 628 320 652 228 712 192 C 756 170 844 170 888 192 C 948 228 972 320 940 392 C 900 470 840 500 800 512 C 760 500 700 470 660 392 Z"))
    f=np.zeros((H,W),np.float32);stroke(f,[(700,240),(740,340),(790,470)],30,10);stroke(f,[(900,240),(860,340),(810,470)],30,10);seam=curve("M 800 180 C 797 280 803 380 800 500")
    dd=dist(m);inner=-(puff(dd,110,46))+30
    sleeve(g,0,121);sleeve(g,1,157);body(g,111,True)
    # hood sits on the body: redraw the neck part over it
    m2=mask(path("M 606 372 C 590 330 590 210 660 150 C 710 112 890 112 940 150 C 1010 210 1010 330 994 372 C 972 440 890 520 800 556 C 710 520 628 440 606 372 Z"));d=dist(m2);f2=np.zeros((H,W),np.float32)
    for p,w,a in [([(610,360),(634,240),(720,150)],26,12),([(990,360),(966,240),(880,150)],26,12),([(622,400),(700,470),(790,536)],18,9),([(978,400),(900,470),(810,536)],18,9),([(690,135),(800,160),(910,135)],16,8)]: stroke(f2,p,w,a,.5)
    g.add('hood',m2,puff(d,52,58)+20+(f2+noise(30,30,83)*3)*np.clip(d/24,0,1),(2,20,22,.5))
    g.add('in',m,inner+f+noise(26,26,84)*2,None,.62)
    ao=G(m,26);g.occ*=1-m*(.55*np.clip(1-dd/95,0,1)**1.3);seamline(g,seam,am=.5)
    ov=curve("M 800 512 C 806 526 804 542 800 556");seamline(g,ov,am=1.)
    for mir in(0,1): stitches(g,curve("M 640 392 C 604 312 634 214 704 174 C 744 156 780 154 800 154",mir));stitches(g,curve("M 640 392 C 690 480 750 515 796 534",mir))
    # pocket
    P=path("M 612 1040 C 700 1046 900 1046 988 1040 C 1010 1100 1052 1180 1086 1226 C 1090 1300 1088 1370 1084 1428 L 516 1428 C 512 1370 510 1300 514 1226 C 548 1180 590 1100 612 1040 Z");m=mask(P);d=dist(m);r=np.random.default_rng(9);f=np.zeros((H,W),np.float32)
    for p,w,a in [([(530,1230),(640,1290),(700,1420)],30,8),([(1070,1230),(960,1290),(900,1420)],30,8),([(640,1060),(800,1110),(960,1060)],26,7),([(560,1340),(760,1370),(900,1330)],26,7),([(800,1180),(790,1300),(810,1424)],30,6)]: stroke(f,p,w,a,.5)
    low=g.h.copy();g.add('pocket',m,G(low,14)*.7+puff(d,16,13)+14+f+noise(60,50,91)*3+noise(26,22,92)*1.2,(2,7,7,.5))
    for a,b in [("M 612 1040 C 590 1100 548 1180 514 1226",0),("M 612 1040 C 590 1100 548 1180 514 1226",1)]:
        q=curve(a,b);n=q.copy();n[:,0]+=(-14 if b else 14);n[:,1]+=4;stitches(g,n);n2=n.copy();n2[:,0]+=(-8 if b else 8);stitches(g,n2)
    stitches(g,curve("M 622 1054 C 700 1058 900 1058 978 1054"))
    for mir in(0,1):
        stitches(g,curve("M 524 1236 C 522 1300 522 1370 526 1420",mir))
    # eyelets + drawstrings
    for mir,y2 in((0,668),(1,694)):
        X=lambda x:W-x if mir else x
        e=np.zeros((H,W),np.float32);cv2.circle(e,(int(X(728)*16),int(500*16)),11*16,1.,-1,cv2.LINE_AA,4);g.add('metal',e,np.full((H,W),70,np.float32)+puff(dist(e),5,7),(1,3,3,.4))
        q=curve("M 728 500 C 718 545 726 600 %d %d"%(720+(6 if mir else 0),y2),mir);c=np.zeros((H,W),np.float32);cv2.polylines(c,[np.round(q*16).astype(np.int32)],False,1.,15,cv2.LINE_AA,4)
        d=dist(c);br=np.sin((yy+np.abs(xx-X(722))*1.2)*2*np.pi/8)*1.1
        g.add('cord',c,g.h*0+78+puff(d,7.5,11)+br,(7,7,6,.5))
        t=np.zeros((H,W),np.float32);ex,ey=q[-1];cv2.rectangle(t,(int((ex-7.5)*16),int((ey-4)*16)),(int((ex+7.5)*16),int((ey+40)*16)),1.,-1,cv2.LINE_AA,4);g.add('metal',t,90+puff(dist(t),7,10),(6,6,5,.5))
    return g
def light(g):
    h=G(g.h,1.1);gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8;gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8
    k=1.05;nz=1/np.sqrt(1+(gx*k)**2+(gy*k)**2);nx=-gx*k*nz;ny=-gy*k*nz
    L=np.array([-.46,-.56,.69]);L/=np.linalg.norm(L);df=np.clip(nx*L[0]+ny*L[1]+nz*L[2],0,1)/L[2]
    F=np.array([.75,-.15,.5]);F/=np.linalg.norm(F);fl=np.clip(nx*F[0]+ny*F[1]+nz*F[2],0,1)/F[2]
    ao=np.clip(1-.030*np.clip(G(h,13)-h,0,30)-.010*np.clip(G(h,45)-h,0,40),.3,1)
    sh=(.60*df+.10*fl+.30*(.55+.45*nz))*ao*g.occ*(1-.13*g.rib)*(1-.30*np.clip(g.seam,0,1))*g.dark
    lo=.66;sh=np.where(sh<lo,lo-(lo-sh)*.58,sh)*np.where(g.dark<.9,.80,1)
    rim=np.clip(1-nz,0,1)
    return sh.astype(np.float32),rim.astype(np.float32),gx,gy
if __name__=='__main__':
    for n,f in(('back',back),('front',front)):
        g=f();sh,rim,gx,gy=light(g);a=g.a
        R=lambda v:cv2.resize(v.astype(np.float32),(2760,2580),interpolation=cv2.INTER_CUBIC)
        gr=np.random.default_rng(3).standard_normal((2580,2760)).astype(np.float32);gr=G(gr,.9)*2.2+cv2.GaussianBlur(gr,(0,0),sigmaX=.8,sigmaY=2.2)*1.6
        np.savez('%s.npz'%n,sh=(R(sh)*(1+gr*.011)).astype(np.float16),rim=R(rim).astype(np.float16),gx=R(gx).astype(np.float16),gy=R(gy).astype(np.float16),a=np.clip(R(a),0,1).astype(np.float16),**{'m_'+k:np.clip(R(v),0,1).astype(np.float16) for k,v in g.ids.items()})
        z=np.load('%s.npz'%n);o=[]
        for col in((238,233,222),(36,48,84)):
            c=(np.array(col,float)/255)**2.2;q=lambda v:cv2.resize(z[v].astype(np.float32),(1380,1290),interpolation=cv2.INTER_AREA);im=c*np.clip(q('sh'),0,1.35)[...,None]+q('rim')[...,None]*.02;A=q('a')[...,None];im=im*A+np.array([.80,.80,.79])*(1-A);o.append((np.clip(im,0,1)**(1/2.2)*255).astype(np.uint8))
        cv2.imwrite('t_%s.png'%n,np.hstack(o)[...,::-1])
