const {chromium}=require('playwright'),fs=require('fs');
const FS=`#version 300 es
precision highp float;precision highp sampler2D;out vec4 o;uniform vec2 off;uniform float R;uniform int M;uniform sampler2D LG;
const vec3 OW=vec3(.90,.885,.845);
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 silk(vec2 w){float y1=.16+.34*w.x+.20*sin(w.x*2.1-.5),y2=-.74+.26*w.x+.16*sin(w.x*2.3+.4);
 vec3 bg=mix(vec3(.088,.112,.215),vec3(.128,.168,.300),smoothstep(-.9,.9,w.y+.35*sin(w.x*1.7+1.)));
 bg=mix(bg,vec3(.055,.072,.155),.75*exp(-pow((w.y-y1-.40)/.24,2.))*smoothstep(.9,-.6,w.x));
 float b1=w.y-y1;bg=mix(bg,mix(vec3(.270,.325,.510),vec3(.44,.51,.73),smoothstep(.1,1.05,w.x)),exp(-pow(b1/(b1>0.?.17:.25),2.)));
 bg=mix(bg,vec3(.075,.098,.195),.65*exp(-pow((w.y-y1+.50)/.20,2.)));
 float b2=w.y-y2;bg=mix(bg,vec3(.230,.285,.465),.85*exp(-pow(b2/(b2>0.?.15:.28),2.)));
 return pow(bg,vec3(2.2));}
vec3 env(vec3 d){vec3 c=mix(vec3(.010,.014,.045),vec3(.085,.115,.26),smoothstep(-.9,.9,d.y));
 c+=vec3(1.9,1.85,1.75)*smoothstep(.16,.04,abs(d.y-.62+.25*d.x))*smoothstep(1.,.5,abs(d.x+.1));
 c+=vec3(.42,.54,1.05)*smoothstep(.20,.02,abs(d.y+.30-.35*d.x))*.8;
 c+=vec3(.9,.95,1.1)*smoothstep(.10,.02,abs(d.x-.82))*smoothstep(.9,.2,abs(d.y));
 c+=vec3(.25,.33,.65)*smoothstep(.25,.0,abs(d.x+.85));return c;}
float logo(vec2 p){return texture(LG,clamp(p,-1.,1.)*.5+.5).r+length(max(abs(p)-.98,0.));}
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
float cp(vec3 p,float x,float h,float r){p.x-=x;p.y-=clamp(p.y,-h,h);return length(p)-r;}
int HB;float map(vec3 p){
 if(M==1){p=ry(-.30)*rx(.16)*p;float d=logo(p.xy/.98)*.98;vec2 w=vec2(d+.030,abs(p.z)-.13+.030);return min(max(w.x,w.y),0.)+length(max(w,0.))-.030;}
 float d=9.;HB=0;float H[4]=float[4](.36,.19,.27,.07);vec3 a=vec3(abs(p.x),p.yz);for(int i=0;i<4;i++){float q=cp(a,.535+float(i)*.108,H[i],.033);if(q<d){d=q;HB=1;}}
 float l=logo(p.xy/.56)*.56;vec2 w=vec2(l+.014,abs(p.z)-.045+.014);float q=min(max(w.x,w.y),0.)+length(max(w,0.))-.014;if(q<d){d=q;HB=0;}return d;}
vec3 nrm(vec3 p){vec2 e=vec2(M==1?.0035:.0015,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float shd(vec3 p,vec3 l){float t=.02,r=1.;for(int i=0;i<36;i++){float d=map(p+l*t);r=min(r,5.*d/t);t+=clamp(d,.015,.12);if(r<.01||t>2.)break;}return clamp(r,0.,1.);}
void main(){vec2 uv=((gl_FragCoord.xy+off)/R-.5)*2.;vec3 c=silk(uv);
 if(M==0){ // glass orb with the logo inside
  float r=.74,l=length(uv);float a=smoothstep(r+1.5/R,r-1.5/R,l);
  c*=1.-.45*exp(-pow(length((uv-vec2(0.,-.80))/vec2(.55,.10)),2.));
  if(a>0.){vec3 n=vec3(uv/r,sqrt(max(1.-l*l/(r*r),0.)));vec3 v=vec3(0,0,1);
   vec2 q=uv/r;float k=dot(q,q);vec2 s=q*(1.-.38*k);
   float t1=ns(s*1.7+3.),t2=ns(s*2.3+vec2(t1*1.8,7.));float y=s.y+.55*sin(s.x*1.9+t1*2.2)*.55+.28*t2-.16;
   vec3 g=mix(vec3(.010,.016,.055),vec3(.030,.048,.145),t2);
   g=mix(g,vec3(.135,.20,.46),exp(-pow((y-.20)/.17,2.)));g=mix(g,vec3(.42,.50,.80),.85*exp(-pow((y-.235)/.055,2.)));
   g=mix(g,vec3(.10,.15,.36),.9*exp(-pow((y+.42)/.20,2.)));g=mix(g,vec3(.30,.38,.68),.6*exp(-pow((y+.46)/.05,2.)));
   g*=mix(1.,.30,smoothstep(.35,1.,sqrt(k)));
   float d=logo(s/.60)*.60;float sh=logo((s-vec2(.025,-.04))/.60)*.60;g*=mix(.45,1.,smoothstep(-.02,.10,sh));
   float w=1.6/R/r;vec3 lc=OW*mix(.80,1.05,smoothstep(-.3,.3,s.y));g=mix(g,lc,smoothstep(w,-w,d));
   float fr=pow(1.-n.z,3.2);vec3 rf=env(reflect(-v,n));g+=rf*(.035+fr*.85);
   g+=vec3(.30,.40,.78)*pow(1.-n.z,2.2)*.55*smoothstep(-.9,.6,-n.y+n.x*.5);
   float hl=smoothstep(.10,.0,abs(length(q-vec2(.10,-.12))-.93))*smoothstep(.35,.9,dot(normalize(q),normalize(vec2(-.6,.8))));g+=vec3(.85,.88,1.)*hl*.55;
   c=mix(c,g,a);}
 } else if(M==6){ // glass orb that is speaking
  float r=.70,l=length(uv),a=smoothstep(r+1.5/R,r-1.5/R,l);
  c*=.55;c+=vec3(.07,.11,.36)*exp(-pow(max(l-r,0.)/.10,1.2))*.60;
  for(int i=0;i<3;i++){float rr=.775+float(i)*.072;float e=abs(l-rr);float A=.50*pow(.56,float(i));c+=vec3(.42,.52,.95)*A*(smoothstep(.0055,.0015,e)*.75+.22*exp(-e*e/.0004));}
  if(a>0.){vec2 q=uv/r;float k=dot(q,q);vec3 n=vec3(q,sqrt(max(1.-k,0.)));vec2 s=q*(1.-.30*k);
   vec3 g=mix(vec3(.006,.010,.036),vec3(.018,.030,.105),exp(-k*1.6));
   float x=s.x/.80,ev=pow(max(1.-x*x,0.),1.9);
   g+=vec3(.12,.17,.52)*ev*exp(-abs(s.y)/.22)*.40;
   float F[6]=float[6](3.1,4.3,5.6,3.8,6.9,2.4);float H[6]=float[6](.4,2.1,4.2,5.3,1.2,3.3);float A[6]=float[6](.68,.60,.54,.44,.32,.52);
   vec3 C[6]=vec3[6](vec3(.25,.38,1.),vec3(.46,.42,1.),vec3(.30,.62,1.),vec3(.95,.93,.98),vec3(.55,.66,1.),vec3(.20,.30,.90));
   for(int i=0;i<6;i++){float y=A[i]*ev*sin(F[i]*s.x+H[i]);float y2=-y*.62;float lo=min(y,y2),hi=max(y,y2);
    float sl=sqrt(1.+pow(A[i]*F[i]*.7*ev,2.));float in1=smoothstep(-.010,.010,s.y-lo)*smoothstep(-.010,.010,hi-s.y);float t=clamp((s.y-y2)/(y-y2+1e-4),0.,1.);
    g+=C[i]*in1*(.05+.30*t*t)*smoothstep(0.,.05,hi-lo);
    float d=abs(s.y-y)/sl;g+=C[i]*(smoothstep(.0085,.0015,d)*.85+.030/(1.+d*d*1500.)*6.)*smoothstep(0.,.12,ev);}
   float L=logo(s/.50)*.50;g*=mix(.20,1.,smoothstep(-.01,.11,L));
   g*=mix(1.,.45,smoothstep(.55,1.,sqrt(k)));
   float w=1.6/R/r;g=mix(g,OW*1.02,smoothstep(w,-w,L));
   float fr=pow(1.-n.z,3.2);g+=env(reflect(vec3(0,0,-1),n))*(.016+fr*.60);
   g+=vec3(.30,.40,.88)*pow(1.-n.z,2.6)*.62;
   float hl=smoothstep(.09,.0,abs(length(q-vec2(.10,-.12))-.95))*smoothstep(.45,.95,dot(normalize(q),normalize(vec2(-.6,.8))));g+=vec3(.85,.88,1.)*hl*.45;
   c=mix(c,g,a);}
 } else if(M==1||M==2){
  vec3 ro=vec3(0,0,5.2),rd=normalize(vec3(uv*(M==1?1.12:1.10),-5.2));float t=3.8;bool hit=false;for(int i=0;i<140;i++){float d=map(ro+rd*t);if(d<.0006){hit=true;break;}t+=d*.8;if(t>7.)break;}
  if(!hit){ // soft shadow on the silk
   float s=0.;vec3 p0=ro+rd*((-.45-ro.z)/rd.z);float d=map(vec3(p0.xy+vec2(-.05,.13),0.));c*=mix(.42,1.,smoothstep(-.02,.22,d));}
  else {vec3 p=ro+rd*t,n=nrm(p),v=-rd;map(p);int hb=HB;vec3 l=normalize(vec3(-.5,.8,.9));float sh=mix(.45,1.,shd(p+n*.004,l));vec3 rf=env(reflect(rd,n));float fr=pow(1.-max(dot(n,v),0.),4.);
   if(M==1){float br=.5+.5*ns(vec2(p.x*4.,p.y*260.));vec3 b=mix(vec3(.50,.55,.68),vec3(.86,.86,.88),smoothstep(-.35,.40,p.y+.25*p.x));
    float face=smoothstep(.90,.99,n.z*.0+abs(dot(n,(vec3(0,0,1)*(ry(-.30)*rx(.16))))));
    c=mix(rf*vec3(.92,.96,1.1)*1.15+.03,b*(.50+.42*max(dot(n,l),0.))*(.95+.07*br)+rf*.16,face);c*=mix(.75,1.,sh);}
   else {float u=smoothstep(-.62,.62,p.y);vec3 b=hb==0?OW*1.12:mix(vec3(.17,.235,.50),vec3(.34,.42,.70),u);c=b*(.42+.62*max(dot(n,l),0.)*sh)+rf*(.10+.6*fr)+pow(max(dot(n,normalize(l+v)),0.),120.)*.5;}
  }}
 c=c*(1.+c*.1)/(1.+c*.14);o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(h2(gl_FragCoord.xy+off)-.5)/255.,1);}`;
(async()=>{const N=+process.argv[2],T=128,b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();p.on('console',m=>{if(!/Driver/.test(m.text()))console.log(m.text())});
const sd=fs.readFileSync('sdf.bin').toString('base64');
for(const md of process.argv[3].split(',').map(Number)){const url=await p.evaluate(async([FS,N,T,sd,md])=>{const c=document.createElement('canvas');c.width=c.height=T;const g=c.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});const P=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'],[g.FRAGMENT_SHADER,FS]]){const s1=g.createShader(t);g.shaderSource(s1,s);g.compileShader(s1);if(!g.getShaderParameter(s1,g.COMPILE_STATUS))console.log(g.getShaderInfoLog(s1));g.attachShader(P,s1)}g.linkProgram(P);g.useProgram(P);
const u8=Uint8Array.from(atob(sd),c=>c.charCodeAt(0));g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,(g.getExtension('OES_texture_float_linear'),g.R32F),1024,1024,0,g.RED,g.FLOAT,new Float32Array(u8.buffer));for(const [a,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,v);
const U=n=>g.getUniformLocation(P,n);g.uniform1f(U('R'),N);g.uniform1i(U('M'),md);const O=document.createElement('canvas');O.width=O.height=N;const x=O.getContext('2d');for(let i=0;i<N;i+=T)for(let j=0;j<N;j+=T){g.uniform2f(U('off'),i,j);g.drawArrays(g.TRIANGLES,0,3);x.drawImage(c,i,N-T-j);await new Promise(r=>setTimeout(r))}return O.toDataURL('image/png')},[FS,N,T,sd,md]);
fs.writeFileSync('g'+md+'.png',Buffer.from(url.split(',')[1],'base64'))}await b.close()})()
