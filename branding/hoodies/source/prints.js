const {chromium}=require('playwright'),fs=require('fs'),http=require('http');
(async()=>{const srv=http.createServer((q,r)=>{try{r.end(fs.readFileSync('.'+decodeURIComponent(q.url.split('?')[0])))}catch(e){r.statusCode=404;r.end('<body></body>')}}).listen(8931);
const b=await chromium.launch();const p=await b.newPage();p.on('console',m=>console.log(m.text()));p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8931/x');
const LD=fs.readFileSync('favicon.svg','utf8').match(/<path d='([^']+)'/)[1];
await p.evaluate(async LD=>{window.F={};for(const [n,f] of [['Anton','Anton-Regular'],['Bebas','BebasNeue-Regular'],['Grad','Graduate-Regular'],['BarI','BarlowCondensed-ExtraBoldItalic'],['BarS','BarlowCondensed-SemiBold'],['Bar','BarlowCondensed-Bold'],['Yel','Yellowtail-Regular'],['Alfa','AlfaSlabOne-Regular'],['Arch','ArchivoBlack-Regular']]){const ff=new FontFace(n,`url(/fonts/${f}.ttf)`);await ff.load();document.fonts.add(ff)}
 const sv=document.createElementNS('http://www.w3.org/2000/svg','svg'),pe=document.createElementNS('http://www.w3.org/2000/svg','path');pe.setAttribute('d',LD);sv.append(pe);document.body.append(sv);const bb=pe.getBBox();
 window.LG=(x,cx,cy,w,c)=>{const k=w/bb.width,P=new Path2D();P.addPath(new Path2D(LD),new DOMMatrix([k,0,0,k,cx-(bb.x+bb.width/2)*k,cy-(bb.y+bb.height/2)*k]));if(c){x.fillStyle=c;x.fill(P)}return P};window.LH=w=>w*bb.height/bb.width;
 window.IM=async s=>{const i=new Image();i.src='/'+s;await i.decode();return i};
 window.T=(x,s,X,Y,f,sz,c,o={})=>{x.font=`${sz}px ${f}`;x.letterSpacing=(o.ls||0)+'px';x.textAlign=o.al||'left';x.textBaseline='alphabetic';if(o.fit){const m=x.measureText(s).width-(o.ls||0);sz*=o.fit/m;x.font=`${sz}px ${f}`;x.letterSpacing=(o.ls||0)*o.fit/m+'px'}if(o.st){x.lineJoin='round';x.strokeStyle=o.st;x.lineWidth=o.sw;x.strokeText(s,X,Y)}x.fillStyle=c;x.fillText(s,X,Y);return sz};
 // text on an arch
 window.ARC=(x,s,cx,cy,R,f,sz,c,o={})=>{x.font=`${sz}px ${f}`;x.letterSpacing='0px';x.textAlign='center';x.textBaseline='alphabetic';const sp=o.ls||0,w=[...s].map(k=>x.measureText(k).width+sp),tot=w.reduce((a,b)=>a+b)-sp;let a=-tot/2/R;for(const [st,cc,sw] of [[1,o.st,o.sw],[1,o.st2,o.sw2],[0,c]]){if(!cc)continue;let q=a;[...s].forEach((k,i)=>{const m=(w[i]-sp)/2/R;x.save();x.translate(cx+Math.sin(q+m)*R,cy-Math.cos(q+m)*R);x.rotate(q+m);if(st){x.lineJoin='round';x.strokeStyle=cc;x.lineWidth=sw;x.strokeText(k,0,0)}else{x.fillStyle=cc;x.fillText(k,0,0)}x.restore();q+=w[i]/R})}};
 window.PALM=(x,X,Y,h,lean,c,seed)=>{let s=seed;const R=()=>(s=(s*16807)%2147483647)/2147483647;x.fillStyle=c;const top=[X+lean,Y-h];x.beginPath();const N=40,w=h*.020;const P=t=>[X+lean*Math.pow(t,1.7),Y-h*t];for(let i=0;i<=N;i++){const t=i/N,q=P(t),ww=w*(1.35-.65*t)*(1+(i%2?.10:-.06));x.lineTo(q[0]-ww,q[1])}for(let i=N;i>=0;i--){const t=i/N,q=P(t),ww=w*(1.35-.65*t)*(1+(i%2?.10:-.06));x.lineTo(q[0]+ww,q[1])}x.fill();
  for(let k=0;k<15;k++){const a=-Math.PI*(-.12+1.24*(k+.5)/15)+(R()-.5)*.18,L=h*(.36+R()*.12),dr=.45+R()*.45;const ca=Math.cos(a),sa=Math.sin(a);const C=t=>[top[0]+ca*L*t,top[1]+sa*L*t*1.12+dr*L*t*t*.80];x.strokeStyle=c;x.lineCap='round';x.lineWidth=h*.008;x.beginPath();for(let i=0;i<=24;i++){const q=C(i/24);x[i?'lineTo':'moveTo'](...q)}x.stroke();
   for(let i=2;i<46;i++){const t=i/46,q=C(t),q2=C(t+.02),tx=q2[0]-q[0],ty=q2[1]-q[1],l=Math.hypot(tx,ty),dx=tx/l,dy=ty/l,ll=L*.26*Math.sin(Math.PI*Math.min(1,t*.86+.10))*(.85+R()*.3);for(const sd of [-1,1]){const ex=q[0]+dx*ll*.55+(-dy*sd)*ll*.62,ey=q[1]+dy*ll*.55+dx*sd*ll*.62+ll*.42;const ww=h*.0052;x.beginPath();x.moveTo(q[0]-dx*ww,q[1]-dy*ww);x.quadraticCurveTo(q[0]+(ex-q[0])*.5-dx*ww,q[1]+(ey-q[1])*.36,ex,ey);x.quadraticCurveTo(q[0]+(ex-q[0])*.5+dx*ww*1.6,q[1]+(ey-q[1])*.5,q[0]+dx*ww*1.4,q[1]+dy*ww*1.4);x.fill()}}}};
 window.STAR=(x,X,Y,r,c)=>{x.fillStyle=c;x.beginPath();for(let i=0;i<=200;i++){const a=i/200*Math.PI*2,k=r*Math.pow(Math.abs(Math.cos(a*2)),9)*.93+r*.07;x.lineTo(X+Math.sin(a)*k,Y-Math.cos(a)*k)}x.fill()};
 window.BLK=(x,s,X,Y,w,h,c)=>{x.font='1000px Anton';x.letterSpacing='0px';x.textAlign='left';x.textBaseline='alphabetic';const m=x.measureText(s);x.save();x.translate(X,Y);x.scale(w/(m.actualBoundingBoxRight+m.actualBoundingBoxLeft),h/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent));x.fillStyle=c;x.fillText(s,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);x.restore()};
 // worn-in ink
 window.WORN=(x,W,H,amt,seed)=>{const n=document.createElement('canvas');n.width=W/4;n.height=H/4;const c=n.getContext('2d'),d=c.createImageData(n.width,n.height);let s=seed;for(let i=0;i<d.data.length;i+=4){s=(s*16807)%2147483647;const v=s/2147483647;d.data[i+3]=v<amt?255:0}c.putImageData(d,0,0);x.save();x.globalCompositeOperation='destination-out';x.imageSmoothingEnabled=true;x.globalAlpha=.85;x.drawImage(n,0,0,W,H);x.restore()};
},LD);
const D={
race:[3600,3900,async x=>{const N='#1b2444',B='#8ea6dc',O='#f5f1e8';const cl=await IM('k_close.png'),car=await IM('k_car.png');
 const gx=1500,gy=90,cw=290,ch=196;for(let j=0;j<11;j++)for(let i=0;i<7;i++)if((i+j)%2==0&&!(j>8&&i<3)){x.fillStyle=B;x.fillRect(gx+i*cw,gy+j*ch,cw+1,ch+1)}
 x.drawImage(cl,0,0,cl.width,cl.height,110,90,1480,cl.height*1480/cl.width);
 const w=3560;x.drawImage(car,10,1420,w,car.height*w/car.width);
 T(x,'ZIMAN SITES',110,3560,'BarI',470,N,{fit:1900});T(x,'WEB DESIGN TEAM',118,3720,'Bar',112,N,{ls:34,fit:1240});
 x.fillStyle=B;x.fillRect(2360,3300,280,196);x.fillStyle='rgba(27,36,68,.28)';x.fillRect(2920,3300,280,196);x.fillStyle=N;x.fillRect(2640,3496,280,196);x.fillStyle=B;x.fillRect(3200,3496,280,196);}],
surf:[3600,3900,async x=>{const N='#1b2444',O='#f7f2e6',W='#f4c48c';const sea=await IM('k_sea.png');
 ARC(x,'ZIMAN SITES',1800,2960,2360,'Grad',440,O,{ls:20,st:N,sw:50});
 const X=520,Y=900,w=2560,h=1990;x.save();x.beginPath();x.moveTo(X,Y+h);x.lineTo(X,Y+760);x.bezierCurveTo(X,Y+180,X+600,Y,X+w/2,Y);x.bezierCurveTo(X+w-600,Y,X+w,Y+180,X+w,Y+760);x.lineTo(X+w,Y+h);x.closePath();const P=x;x.fillStyle=O;x.fill();x.clip();const sw=2900;x.drawImage(sea,1800-1600,Y-130,sw*1.10,sea.height*sw*1.10/sea.width);x.restore();
 x.lineWidth=26;x.strokeStyle=O;const ar=e=>{x.beginPath();x.moveTo(X-e,Y+h+e);x.lineTo(X-e,Y+760);x.bezierCurveTo(X-e,Y+180-e,X+600-e*.5,Y-e,X+w/2,Y-e);x.bezierCurveTo(X+w-600+e*.5,Y-e,X+w+e,Y+180-e,X+w+e,Y+760);x.lineTo(X+w+e,Y+h+e);x.closePath();x.stroke()};ar(46);
 PALM(x,820,2990,1560,-210,N,11);PALM(x,1120,2990,1120,170,N,29);PALM(x,2890,2990,1330,190,N,71);
 x.save();x.translate(1800,3290);x.rotate(-.055);x.textAlign='center';T(x,'Web Surf Club',0,0,'Yel',660,O,{al:'center',fit:2750,st:N,sw:70});x.restore();
 T(x,'SURFING THE WEB DAILY',1800,3650,'Bar',140,O,{al:'center',ls:52,fit:1960});}],
mtn:[3600,3900,async x=>{const O='#eef1f8',B='#8ea6dc';const m=await IM('k_mtn.png');
 BLK(x,'BUILD',120,70,3360,1120,O);
 x.fillStyle=B;x.beginPath();x.arc(2560,1610,560,0,7);x.fill();
 const w=3600;x.save();x.beginPath();x.rect(0,0,3600,2920);x.clip();const q=document.createElement('canvas');q.width=3600;q.height=3900;const y=q.getContext('2d');y.drawImage(m,0,3330-m.height,w,m.height);y.globalCompositeOperation='destination-in';const gr=y.createLinearGradient(0,2380,0,2860);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');y.fillStyle=gr;y.fillRect(0,0,3600,3900);x.drawImage(q,0,0);x.restore();
 x.fillStyle=O;x.fillRect(0,0,0,0);BLK(x,'HIGHER',120,2700,3360,960,O);
 T(x,'ZIMAN SITES',150,3850,'Bar',130,B,{ls:30});T(x,'ZIMANSITES.COM',3450,3850,'Bar',130,B,{ls:30,al:'right'});}],
chrome:[3600,3300,async x=>{const O='#e9eefb',B='#8ea6dc';const c=await IM('k_chrome.png');
 x.strokeStyle=B;for(let i=0;i<13;i++){x.globalAlpha=.95-.05*i;x.lineWidth=9;x.beginPath();x.ellipse(1800,1500,1660,470+i*74,-.20,0,7);x.stroke()}x.globalAlpha=1;
 const w=3300;x.drawImage(c,150,1500-c.height*w/c.width/2,w,c.height*w/c.width);
 STAR(x,640,820,430,'#fff');STAR(x,2960,2060,360,'#fff');STAR(x,2790,640,190,'#fff');STAR(x,830,2210,160,'#fff');
 T(x,'ZIMAN SITES',1800,3010,'Arch',300,O,{al:'center',fit:2700,ls:24});T(x,'DESIGNED FOR THE WORLD WIDE WEB',1800,3200,'Bar',120,B,{al:'center',fit:2680,ls:36});}],
silk:[3400,3900,async x=>{const N='#1b2444',O='#f5f1e8';const s=await IM('k_silk.jpg');T(x,'ZIMAN',110,560,'Arch',600,N,{fit:1700,ls:-16});
 T(x,'WEBSITES, BRANDS',3290,290,'Bar',118,N,{al:'right',ls:10});T(x,'AND EVERYTHING',3290,420,'Bar',118,N,{al:'right',ls:10});T(x,'IN BETWEEN.',3290,550,'Bar',118,N,{al:'right',ls:10});
 const X=110,Y=680,w=3180,h=2420;const k=Math.max(w/s.width,h/s.height);x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();x.drawImage(s,X,Y-(s.height*k-h)*.35,s.width*k,s.height*k);x.restore();LG(x,1700,Y+h/2,1560,O);
 T(x,'SITES',3290,3680,'Arch',600,N,{al:'right',fit:1700,ls:-16});
 T(x,'ZIMANSITES.COM',110,3300,'Bar',118,N,{ls:10});x.fillStyle='#8ea6dc';x.fillRect(110,3400,280,280);x.fillStyle='#4a5c93';x.fillRect(390,3400,280,280);x.fillStyle=N;x.fillRect(670,3400,280,280);}],
chest:[1400,500,async x=>{LG(x,300,250,430,'#1b2444');T(x,'ZIMAN SITES',600,255,'BarI',150,'#1b2444',{fit:740});T(x,'WEB DESIGN TEAM',604,345,'Bar',70,'#1b2444',{fit:600,ls:12})}],
chestw:[1400,500,async x=>{LG(x,300,250,430,'#f5f1e8');T(x,'ZIMAN SITES',600,300,'BarI',150,'#f5f1e8',{fit:740})}],
chestsurf:[1400,620,async x=>{T(x,'Web Surf Club',700,350,'Yel',300,'#f7f2e6',{al:'center',fit:1240,st:'#1b2444',sw:30});T(x,'ZIMAN SITES',700,520,'Bar',110,'#f7f2e6',{al:'center',ls:40})}],
logow:[1000,620,async x=>{LG(x,500,310,900,'#f5f1e8')}],logon:[1000,620,async x=>{LG(x,500,310,900,'#1b2444')}],
nape:[1400,220,async x=>{T(x,'ZIMANSITES.COM',700,150,'Bar',150,'#f5f1e8',{al:'center',fit:1300,ls:34})}],napen:[1400,220,async x=>{T(x,'ZIMANSITES.COM',700,150,'Bar',150,'#1b2444',{al:'center',fit:1300,ls:34})}],
varsity:[3600,1900,async x=>{const N='#1b2444',O='#f5f1e8';ARC(x,'ZIMAN SITES',1800,4300,3330,'Grad',500,N,{ls:16,st:N,sw:88,st2:O,sw2:50});T(x,'DESIGN DEPARTMENT',1800,1560,'Grad',200,N,{al:'center',fit:1840,ls:26});x.fillStyle=N;x.fillRect(560,1470,250,26);x.fillRect(2790,1470,250,26);WORN(x,3600,1900,.035,77)}],
patch:[1800,1200,async x=>{const P=LG(x,900,600,1330);x.lineJoin='round';x.strokeStyle='#1b2444';x.lineWidth=210;x.stroke(P);x.strokeStyle='#f7f3ea';x.lineWidth=140;x.stroke(P);x.fillStyle='#1b2444';x.fill(P)}],
};
const only=process.argv[2]&&process.argv[2].split(',');await p.evaluate(()=>window.Dx={});
for(const k in D){if(only&&!only.includes(k))continue;const [w,h,f]=D[k];const u=await p.evaluate(async([w,h,src])=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';await eval('('+src+')')(x);const bl=await new Promise(r=>c.toBlob(r));const a=new Uint8Array(await bl.arrayBuffer());let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode(...a.subarray(i,i+32768));return btoa(s)},[w,h,f.toString()]);fs.writeFileSync('p_'+k+'.png',Buffer.from(u,'base64'))}
await b.close();srv.close()})()
