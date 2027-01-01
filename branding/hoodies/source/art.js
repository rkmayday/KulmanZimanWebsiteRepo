const {chromium}=require('playwright'),fs=require('fs');
const FS=`#version 300 es
precision highp float;precision highp sampler2D;out vec4 o;uniform vec2 off;uniform vec2 R;uniform int M;uniform sampler2D LG;
float h2(vec2 p){p=fract(p*vec2(.1031,.1030)+vec2(.11,.17));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float logo(vec2 p){return texture(LG,clamp(p,-1.,1.)*.5+.5).r+length(max(abs(p)-.98,0.));}
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cp(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-r;}
float rc(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r1,r2,h);}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float el(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec2 U(vec2 a,float d,float m){return d<a.x?vec2(d,m):a;}
// x forward, y up, z side. material: 1 body 2 carbon 3 tyre 4 rim 5 helmet 6 visor
vec2 car(vec3 p){vec3 q=vec3(p.xy,abs(p.z));vec2 r=vec2(9.,0.);
 float tub=rc(q*vec3(1,1,.86),vec3(-.5,.42,0),vec3(1.05,.43,0),.33,.235);tub=sm(tub,rc(q*vec3(1,1.1,.80),vec3(1.0,.47,0),vec3(2.42,.22,0),.225,.085),.16);
 float eng=rc(q*vec3(1,1,1.25),vec3(-.28,.76,0),vec3(-2.05,.46,0),.215,.085);tub=sm(tub,eng,.18);
 tub=sm(tub,bx(q-vec3(-1.25,.72,0),vec3(.62,.24,.010),.01),.04);
 float pod=el(q-vec3(-.42,.40,.50),vec3(.98,.235,.30));pod=max(pod,q.x-.28-.3*(q.y-.4));tub=sm(tub,pod,.14);
 float inl=bx(q-vec3(.30,.44,.55),vec3(.16,.10,.135),.05);tub=max(tub,-inl);
 float ck=el(q-vec3(.34,.74,0),vec3(.46,.22,.205));tub=max(tub,-ck);r=U(r,tub,1.);
 r=U(r,max(bx(q-vec3(-.05,.80,0),vec3(.10,.17,.16),.07),-el(q-vec3(.1,.84,0),vec3(.14,.11,.10))),1.);
 r=U(r,bx(q-vec3(-.55,.115,0),vec3(1.5,.022,.74-.16*smoothstep(.4,1.,q.x)),.02),2.);
 r=U(r,bx(q-vec3(.55,.24,.60),vec3(.22,.13,.012),.01),2.);
 // front wing
 vec3 w=q-vec3(2.34-.22*q.z,.115,0);for(int i=0;i<4;i++){vec3 e=w-vec3(-.13*float(i),.035+.045*float(i),.0);float gp=.06+.16*step(1.,float(i));e.z-=.52+gp*.5;e.xy=rt(.16+.13*float(i))*e.xy;r=U(r,bx(e,vec3(.085,.010,.46-gp*.5),.008),i==0?2.:1.);}
 r=U(r,bx(q-vec3(2.02,.20,.985),vec3(.27,.135,.012),.01),1.);r=U(r,cp(q,vec3(2.3,.22,.07),vec3(2.28,.13,.10),.022),2.);
 // rear wing
 vec3 e=q-vec3(-2.34,.86,0);e.xy=rt(.22)*e.xy;r=U(r,bx(e,vec3(.17,.016,.50),.012),1.);e=q-vec3(-2.50,.975,0);e.xy=rt(.62)*e.xy;r=U(r,bx(e,vec3(.10,.014,.50),.010),1.);
 r=U(r,bx(q-vec3(-2.36,.72,.51),vec3(.26,.30,.012),.01),1.);r=U(r,bx(q-vec3(-2.2,.58,.05),vec3(.05,.28,.012),.01),2.);r=U(r,bx(q-vec3(-2.38,.36,0),vec3(.10,.014,.50),.01),2.);
 // suspension
 vec3 fw=vec3(1.52,.36,.80),rw=vec3(-1.62,.37,.78);
 float s=cp(q,vec3(1.28,.52,.16),fw+vec3(0,.12,-.12),.017);s=min(s,cp(q,vec3(1.72,.46,.13),fw+vec3(0,.12,-.12),.017));s=min(s,cp(q,vec3(1.22,.30,.16),fw+vec3(0,-.13,-.12),.017));s=min(s,cp(q,vec3(1.78,.28,.11),fw+vec3(0,-.13,-.12),.017));s=min(s,cp(q,vec3(1.45,.54,.13),fw+vec3(0,-.12,-.12),.014));
 s=min(s,cp(q,vec3(-1.25,.50,.16),rw+vec3(0,.12,-.1),.019));s=min(s,cp(q,vec3(-1.9,.48,.10),rw+vec3(0,.12,-.1),.019));s=min(s,cp(q,vec3(-1.3,.24,.16),rw+vec3(0,-.13,-.1),.019));r=U(r,s,2.);
 // wheels
 for(int i=0;i<2;i++){vec3 c=q-(i==0?fw:rw)-vec3(0,0,.03);float W=i==0?.165:.215;float l=length(c.xy);vec2 d=vec2(l-.365,abs(c.z)-W);float t=length(max(d+.06,0.))+min(max(d.x+.06,d.y+.06),0.)-.06;float hole=max(l-.235,-(c.z-W*.55));t=max(t,-hole);r=U(r,t,3.);
  float a=atan(c.y,c.x);float k=6.2832/9.;a=mod(a+k*.5,k)-k*.5;vec2 pz=l*vec2(cos(a),sin(a));float sp=max(max(abs(pz.y)-.020-.02*(l/.235),abs(c.z-W*.62+.10*(1.-l/.235))-.022),l-.24);sp=min(sp,max(l-.055,abs(c.z-W*.6)-.05));sp=min(sp,max(abs(l-.235)-.012,abs(c.z-W*.7)-.05));r=U(r,sp,4.);r=U(r,max(l-.235,abs(c.z-W*.15)-.02),2.);}
 // driver + halo
 r=U(r,el(q-vec3(.30,.80,0),vec3(.165,.15,.135)),5.);r=U(r,max(el(q-vec3(.312,.80,0),vec3(.166,.145,.136)),max(abs(q.y-.815)-.038,.33-q.x)),6.);
 float ha=max(length(vec2(length((q.xz-vec2(.22,0.))*vec2(.60,1.))-.235,q.y-.93+.10*(q.x-.2)))-.026,-(q.x+.16));ha=min(ha,cp(q,vec3(.60,.91,0.),vec3(.80,.58,0.),.022));ha=min(ha,cp(q,vec3(-.14,.95,.22),vec3(-.24,.66,.24),.03));r=U(r,ha,2.);
 r=U(r,cp(q,vec3(.62,.66,.24),vec3(.60,.72,.42),.012),2.);r=U(r,bx(q-vec3(.60,.74,.44),vec3(.03,.045,.075),.02),1.);
 return r;}
vec3 cn(vec3 p){vec2 e=vec2(.0012,0);return normalize(vec3(car(p+e.xyy).x-car(p-e.xyy).x,car(p+e.yxy).x-car(p-e.yxy).x,car(p+e.yyx).x-car(p-e.yyx).x));}
float csh(vec3 p,vec3 l){float t=.02,r=1.;for(int i=0;i<44;i++){float d=car(p+l*t).x;r=min(r,9.*d/t);t+=clamp(d,.015,.18);if(r<.01||t>4.)break;}return clamp(r,0.,1.);}
float cao(vec3 p,vec3 n){float a=0.,w=1.;for(int i=1;i<=5;i++){float h=.05*float(i);a+=w*(h-car(p+n*h).x);w*=.7;}return clamp(1.-2.2*a,0.,1.);}
vec3 nd(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);float a=hs(i),b=hs(i+vec2(1,0)),c=hs(i+vec2(0,1)),d=hs(i+vec2(1,1));return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
float ter(vec2 p,int oc){float a=0.,b=1.;vec2 d=vec2(0);for(int i=0;i<oc;i++){vec3 n=nd(p);d+=n.yz;a+=b*n.x/(1.+dot(d,d));b*=.5;p=mat2(1.6,-1.2,1.2,1.6)*p;}return a;}
float pk(vec2 p,vec2 c,float w){float d=length((p-c)/w);return 1./(1.+d*d*1.3)*smoothstep(3.4,0.,d);}
float hgt(vec2 p,int oc){float e=1.62*pk(p,vec2(.05,5.2),1.25)+.80*pk(p,vec2(-1.95,6.2),.95)+.72*pk(p,vec2(2.0,6.4),.95);float t=ter(p*1.15+vec2(11.3,4.1),oc);return e*(.66+.46*t)+.24*t-.50;}
void main(){vec2 uv=(2.*(gl_FragCoord.xy+off)-R)/R.y;vec4 C=vec4(0);
 if(M==0||M==1){vec3 ta=M==0?vec3(.17,.40,0.):vec3(.55,.60,.15),ro=M==0?vec3(6.6,2.0,5.0):vec3(3.1,1.25,1.95);vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f);if(M==1){float a=-.16;vec3 r0=r;r=r*cos(a)+u*sin(a);u=u*cos(a)-r0*sin(a);}
  vec3 rd=normalize(f*(M==0?6.1:2.5)+uv.x*r+uv.y*u);float t=.5;vec2 h;bool hit=false;for(int i=0;i<190;i++){h=car(ro+rd*t);if(h.x<.0006*t){hit=true;break;}t+=h.x*.75;if(t>16.)break;}
  vec3 l=normalize(vec3(.25,1.,.55));float tg=-ro.y/rd.y;
  if(hit&&(tg<0.||t<tg)){vec3 p=ro+rd*t,n=cn(p);float m=h.y,sh=csh(p+n*.004,l),oc=cao(p,n);float a=.85,ac=0.;vec3 q=vec3(p.xy,abs(p.z));
   if(m<1.5){ // livery: light nose + accent sweep + logo
    float sw=q.y-.50+.16*(q.x-.1)+.02;ac=smoothstep(-.004,.004,-sw)*step(-2.15,p.x)*step(p.x,1.9);if(p.x>1.95)ac=step(.62,q.z);if(p.x<-2.1)ac=step(.5,q.y)*step(q.z,.495);a=mix(.96,.62,ac);
    float L=logo(vec2(p.x+.50,p.y-.47)/.36)*.36;if(p.z>.2&&L<0.&&abs(p.x+.5)<.4){a=.03;ac=0.;}else if(p.z>.2&&abs(p.x+.5)<.40&&p.y>.30){ac=0.;a=.96;}
    if(p.x<-2.1&&n.y>-.2&&false)a=1.;}
   else if(m<2.5)a=.10;else if(m<3.5){a=.055;vec3 c=q-(p.x>0.?vec3(1.52,.36,.80):vec3(-1.62,.37,.78));float L=length(c.xy);if(abs(c.z)>.1&&abs(L-.305)<.012)a=.8;}else if(m<4.5)a=.42;else if(m<5.5){a=.95;ac=step(.86,q.y);if(ac>.5)a=.6;}else a=.03;
   float df=max(dot(n,l),0.)*sh;vec3 rf=reflect(rd,n);float e=smoothstep(.15,.95,rf.y)*.5+smoothstep(.06,.0,abs(rf.y-.42))*.5;float fr=pow(1.-max(dot(n,-rd),0.),4.);
   float v=a*(df*.95+.30*oc*(.6+.4*n.y)+.10*max(dot(n,normalize(vec3(1,.2,.3))),0.))+e*(m<1.5?.16+.5*fr:m<2.5?.10+.3*fr:m<3.5?.03+.10*fr:.2)*oc;
   C=vec4(v,ac,1.,1.);}
  else if(tg>0.){vec3 p=ro+rd*tg;float sh=csh(p+vec3(0,.01,0),normalize(vec3(.10,1.,.25)));float ao=cao(p,vec3(0,1,0));float s=1.-sh*mix(.35,1.,ao);s*=smoothstep(3.6,2.2,length(p.xz*vec2(.95,1.5)));C=vec4(.04,0.,s,1.);}
  else C=vec4(0,0,0,1);
 } else if(M==2){vec3 ro=vec3(0.,.60,0.),rd=normalize(vec3(uv.x,uv.y+.16,3.1));float t=1.5;bool hit=false;float dt=0.;for(int i=0;i<420;i++){vec3 p=ro+rd*t;float h=p.y-hgt(p.xz,8);if(h<.0012*t){hit=true;break;}dt=max(h*.35,.0012*t);t+=dt;if(t>10.)break;}
  if(hit){vec3 p=ro+rd*t;vec2 e=vec2(.0016*t,0);int O=11;vec3 n=normalize(vec3(hgt(p.xz-e.xy,O)-hgt(p.xz+e.xy,O),2.*e.x,hgt(p.xz-e.yx,O)-hgt(p.xz+e.yx,O)));vec3 l=normalize(vec3(-.80,.52,-.50));
   float sh=1.,s=.02;for(int i=0;i<60;i++){vec3 q=p+l*s;float h=q.y-hgt(q.xz,6);sh=min(sh,14.*h/s);s+=clamp(h*.6,.015,.12);if(sh<.01||s>3.)break;}sh=clamp(sh,0.,1.);
   float sn=smoothstep(.50,.66,n.y+.14*(ns(p.xz*30.)-.5)+.06*(p.y-.7));float a=mix(.10,1.,sn);float v=a*(max(dot(n,l),0.)*sh*1.35+.13+.10*n.y);v=mix(v,.62,1.-exp(-max(t-4.2,0.)*.16));C=vec4(v,0.,smoothstep(-.30,.16,p.y+.05*ns(p.xz*5.)),1.);}
  else C=vec4(0,0,0,1);
 } else {float hz=-.12;float y=uv.y-hz;vec2 sn=vec2(uv.x,uv.y-hz-.30);float v=0.,sun=0.;
  if(y>0.){float d=length(sn);sun=smoothstep(.402,.398,d);v=.50-.28*y+.25*exp(-d*2.2);vec2 cq=vec2(uv.x*1.1+4.,y*6.);cq+=.5*vec2(ns(cq*2.),ns(cq*2.+9.));float cl=ns(cq)*.5+ns(cq*2.1+3.)*.25+ns(cq*4.3+5.)*.14+ns(cq*8.9)*.08+ns(cq*18.)*.05;v+=.30*smoothstep(.52,.75,cl)*smoothstep(0.,.25,y);v=mix(v,1.,sun);C=vec4(v,sun,1.,1.);}
  else {float z=.18/(-y+.004);vec2 p=vec2(uv.x*z*1.3,z*2.0);float px=z*z*.0022+.0008;float h=0.;vec2 g=vec2(0);
   for(int i=0;i<46;i++){float fi=float(i);float k=1.6*pow(1.13,fi);float an=(hs(vec2(fi,3.))-.5)*2.2;vec2 dr=vec2(sin(an),cos(an));float am=.055/pow(k/1.6,1.02);am*=exp(-k*k*px*px*9.);float ph=dot(p,dr)*k+hs(vec2(fi,9.))*6.28+ns(p*.7+fi)*2.;float s=sin(ph);h+=am*s;g+=dr*am*k*cos(ph);}
   vec3 n=normalize(vec3(-g.x*1.3,1.,-g.y*1.3));vec3 rd=normalize(vec3(uv.x,y*1.,1.6));vec3 rf=reflect(rd,n);rf.y=abs(rf.y);float ry=rf.y/max(rf.z,.05)*1.6,rx=rf.x/max(rf.z,.05)*1.6;float d=length(vec2(rx,ry-.30));
   float fr=.06+.94*pow(1.-max(dot(n,-rd),0.),5.);v=.05+fr*(.55+.3*exp(-ry))*.9+1.3*smoothstep(.55,.30,d)*(.25+fr)+.55*smoothstep(.10,.0,h*-1.+.16);v*=mix(1.,.75,smoothstep(0.,-1.,y));C=vec4(v,0.,1.,1.);}
 }
 o=vec4(pow(clamp(C.r,0.,1.),1./2.2),C.g,C.b,1.);}`;
(async()=>{const T=128,b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();p.on('console',m=>{if(!/Driver/.test(m.text()))console.log(m.text())});
const sd=fs.readFileSync('sdf.bin').toString('base64');const sc=+process.argv[3]||1;const SZ={0:[1800,1000],1:[1000,1000],2:[1500,1300],3:[1400,1200]};
for(const md of process.argv[2].split(',').map(Number)){const [W,H]=SZ[md].map(v=>Math.round(v*sc));const url=await p.evaluate(async([FS,W,H,T,sd,md])=>{const c=document.createElement('canvas');c.width=c.height=T;const g=c.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});const P=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'],[g.FRAGMENT_SHADER,FS]]){const s1=g.createShader(t);g.shaderSource(s1,s);g.compileShader(s1);if(!g.getShaderParameter(s1,g.COMPILE_STATUS))console.log(g.getShaderInfoLog(s1));g.attachShader(P,s1)}g.linkProgram(P);g.useProgram(P);
const u8=Uint8Array.from(atob(sd),c=>c.charCodeAt(0));g.getExtension('OES_texture_float_linear');g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.R32F,1024,1024,0,g.RED,g.FLOAT,new Float32Array(u8.buffer));for(const [a,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,v);
const U=n=>g.getUniformLocation(P,n);g.uniform2f(U('R'),W,H);g.uniform1i(U('M'),md);const O=document.createElement('canvas');O.width=W;O.height=H;const x=O.getContext('2d');for(let i=0;i<W;i+=T)for(let j=0;j<H;j+=T){g.uniform2f(U('off'),i,j);g.drawArrays(g.TRIANGLES,0,3);x.drawImage(c,i,H-T-j);await new Promise(r=>setTimeout(r))}return O.toDataURL('image/png')},[FS,W,H,T,sd,md]);
fs.writeFileSync('a'+md+'.png',Buffer.from(url.split(',')[1],'base64'))}await b.close()})()
