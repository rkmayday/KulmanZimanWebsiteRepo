const {chromium}=require('playwright'),fs=require('fs');(async()=>{const N=+process.argv[2],b=await chromium.launch();const p=await b.newPage({viewport:{width:N,height:N}});
const bg='data:image/png;base64,'+fs.readFileSync('g3.png').toString('base64');const d=fs.readFileSync('favicon.svg','utf8').match(/<path d='([^']+)'/)[1];
for(const m of [4,5]){const u=await p.evaluate(async([N,bg,d,m])=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');const im=new Image();im.src=bg;await im.decode();x.drawImage(im,0,0,N,N);
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');const pe=document.createElementNS('http://www.w3.org/2000/svg','path');pe.setAttribute('d',d);sv.append(pe);document.body.append(sv);const bb=pe.getBBox();
const LP=w=>{const k=w/bb.width,P=new Path2D();P.addPath(new Path2D(d),new DOMMatrix([k,0,0,k,-(bb.x+bb.width/2)*k,-(bb.y+bb.height/2)*k]));return P};
const vg=x.createRadialGradient(N/2,N/2,0,N/2,N/2,N*.55);vg.addColorStop(0,'rgba(9,13,34,.62)');vg.addColorStop(1,'rgba(9,13,34,.18)');x.fillStyle=vg;x.fillRect(0,0,N,N);
x.setTransform(N/2,0,0,N/2,N/2,N/2);x.lineJoin=x.lineCap='round';
if(m==4){x.globalCompositeOperation='lighter';
 const gl=x.createRadialGradient(0,0,.50,0,0,.92);gl.addColorStop(0,'rgba(90,115,210,0)');gl.addColorStop(.42,'rgba(90,115,210,.30)');gl.addColorStop(1,'rgba(90,115,210,0)');x.fillStyle=gl;x.fillRect(-1,-1,2,2);
 const K=110;for(let k=0;k<K;k++){const f=k/(K-1),g=f*2-1;const gr=x.createLinearGradient(-.7,-.7,.7,.7);const A=.10+.30*Math.pow(1-Math.abs(g),1.5);gr.addColorStop(0,`rgba(244,240,232,${A*1.25})`);gr.addColorStop(.5,`rgba(128,150,226,${A})`);gr.addColorStop(1,`rgba(96,120,205,${A*.8})`);x.strokeStyle=gr;x.lineWidth=.0026;x.beginPath();
  for(let i=0;i<=720;i++){const t=i/720*Math.PI*2;const r=.685+.078*g*Math.sin(2*t+.6+g*.35)+.012*Math.sin(3*t+g*1.5)+.014*Math.sin(5*t-1.+g*2.2);const q=1.5*t; x[i?'lineTo':'moveTo'](r*Math.cos(t),r*Math.sin(t))}x.stroke()}
 x.globalCompositeOperation='source-over';x.fillStyle='#f4f1ea';x.fill(LP(.72));
}else{const P=LP(1.30),t=document.createElement('canvas').getContext('2d');const ins=(a,b)=>t.isPointInPath(P,a,b);
 const k=1.30/bb.width,pts=[],L=pe.getTotalLength(),n=Math.round(L*k/.052);const add=(a,b,e,md)=>{for(const q of pts)if(Math.hypot(q[0]-a,q[1]-b)<md)return;pts.push([a,b,e])};
 // corners first so the letters stay crisp
 const S=2400,pp=[];for(let i=0;i<S;i++){const q=pe.getPointAtLength(i/S*L);pp.push([(q.x-bb.x-bb.width/2)*k,(q.y-bb.y-bb.height/2)*k])}
 for(let i=0;i<S;i++){const a=pp[(i+S-6)%S],q=pp[i],c2=pp[(i+6)%S];const v=Math.atan2(c2[1]-q[1],c2[0]-q[0])-Math.atan2(q[1]-a[1],q[0]-a[0]);if(Math.hypot(a[0]-q[0],a[1]-q[1])<.05&&Math.hypot(c2[0]-q[0],c2[1]-q[1])<.05&&Math.abs(Math.atan2(Math.sin(v),Math.cos(v)))>.9)add(q[0],q[1],1,.035)}
 for(let i=0;i<S;i+=3)add(pp[i][0],pp[i][1],1,.046);
 for(let i=0;i<9000;i++){const a=R()*1.4-.7,b=R()*1.1-.55;if(ins(a,b))add(a,b,0,.060)}
 // threads going out to the edge
 const outs=pts.filter(q=>q[2]&&R()<.34);for(const q of outs){let a=Math.atan2(q[1],q[0])+(R()-.5)*.7,X=q[0],Y=q[1];if(ins(X+Math.cos(a)*.03,Y+Math.sin(a)*.03))continue;let st=8+R()*13|0;for(let i=0;i<st;i++){a+=(R()-.5)*.42;const nx=X+Math.cos(a)*.045,ny=Y+Math.sin(a)*.045;if(ins(nx,ny))break;const al=.52*Math.pow(1-i/st,1.1);x.strokeStyle=`rgba(140,160,228,${al})`;x.lineWidth=.0062*(1-.6*i/st);x.beginPath();x.moveTo(X,Y);x.lineTo(nx,ny);x.stroke();X=nx;Y=ny;if(i%4==3||i==st-1){x.fillStyle=`rgba(165,183,240,${al+.12})`;x.beginPath();x.arc(X,Y,.0075,0,7);x.fill()}}}
 x.fillStyle='rgba(120,142,222,.20)';x.fill(P);
 for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],D=Math.hypot(a[0]-b[0],a[1]-b[1]);if(D<.105&&[.2,.35,.5,.65,.8].every(f=>ins(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f))){x.strokeStyle=`rgba(244,240,232,${.72-3.6*D})`;x.lineWidth=.0045;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}}
 x.strokeStyle='rgba(244,240,232,.95)';x.lineWidth=.0085;x.stroke(P);
 x.fillStyle='#f4f1ea';for(const q of pts){x.beginPath();x.arc(q[0],q[1],q[2]?.0112:.0092,0,7);x.fill()}}
return c.toDataURL('image/png')},[N,bg,d,m]);fs.writeFileSync('g'+m+'.png',Buffer.from(u.split(',')[1],'base64'))}await b.close()})()
