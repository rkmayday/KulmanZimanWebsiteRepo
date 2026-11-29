// Ziman Sites art wallpapers: five designed pieces, each for iPhone 17 Pro and MacBook Air. node branding/wallpapers/make-art.js <contact-sheet.png>
const { chromium } = require('playwright'); const fs = require('fs');
const R = '/home/user/kulmanzimanwebsiterepo', O = R + '/branding/wallpapers/art', TMP = require('os').tmpdir() + '/zs-art.html';
const D = fs.readFileSync(R + '/assets/kz-logo.svg', 'utf8').match(/ d="([^"]+)"/)[1];
const FONTS = `<link rel="stylesheet" href="file://${R}/assets/fonts/fonts.css">`;
// shared canvas helpers, run in the page
const K=2;
const LIB = `const K=2;const D=${JSON.stringify(D)};const W=innerWidth,H=innerHeight,PH=H>W;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const zsPath=(cx,cy,w)=>{const m=new DOMMatrix().translate(cx-w/2,cy-w*335/1200).scale(w/600);const p=new Path2D();p.addPath(new Path2D(D),m);return p};
const cv=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

const bg=x=>{x.fillStyle='#050506';x.fillRect(0,0,W,H)};
const threads=(x,p,N,af,al,len=90)=>{x.lineCap='round';for(let i=0;i<N;i++){let px=rnd()*W,py=rnd()*H;if(x.isPointInPath(p,px,py))continue;
  x.beginPath();x.moveTo(px,py);for(let n=0;n<len;n++){const a=af(px,py);px+=Math.cos(a)*6*K;py+=Math.sin(a)*6*K;if(x.isPointInPath(p,px,py)||px<0||px>W||py<0||py>H)break;x.lineTo(px,py)}
  x.strokeStyle='rgba(255,255,255,'+al(px,py)+')';x.lineWidth=(rnd()<.06?2.2:1)*K;x.stroke()}};
const edge=(x,p,a=.9)=>{x.strokeStyle='rgba(255,255,255,'+a+')';x.lineWidth=2*K;x.stroke(p)};
const blurMap=(p,b)=>{const o=cv(),ox=o.getContext('2d');ox.filter='blur('+b+'px)';ox.fill(p);return ox.getImageData(0,0,W,H).data};
const geo=()=>{const L=PH?W*.72:W*.42,cy=PH?H*.62:H*.5;return {L,cy,p:zsPath(W/2,cy,L)}};
const fade=(cx,cy,b,m)=>(px,py)=>b+m*Math.max(0,1-Math.hypot(px-cx,py-cy)/Math.max(W,H)*1.6);
const chromeZS=(x,cy,L,dark)=>{const p=zsPath(W/2,cy,L),g=x.createLinearGradient(W/2-L/2,cy-L*.28,W/2+L/2,cy+L*.28);
  (dark?[[0,'#3a3a3e'],[.35,'#0d0d0f'],[.5,'#4a4a50'],[.62,'#121214'],[1,'#2a2a2e']]:[[0,'#fafafa'],[.35,'#9c9ca2'],[.5,'#e9e9ec'],[.62,'#6b6b72'],[1,'#d4d4d8']]).forEach(([o,c])=>g.addColorStop(o,c));
  x.save();x.filter='none';x.shadowColor='rgba(0,0,0,'+(dark?.25:.6)+')';x.shadowBlur=L*.08;x.shadowOffsetY=L*.03;x.fillStyle=g;x.fill(p);x.restore()};
const fogL=()=>PH?W*.34:W*.16;
const blobs=(x,list,col='255,255,255')=>{x.save();x.filter='blur('+Math.max(W,H)*.06+'px)';for(const [a,b,r,o,rot=-.4,sq=.45] of list){x.fillStyle='rgba('+col+','+o+')';x.beginPath();x.ellipse(W*a,H*b,Math.max(W,H)*r,Math.max(W,H)*r*sq,rot,0,7);x.fill()}x.restore()};
const noise=(x,y)=>Math.sin(x*1.7+Math.sin(y*1.3))*.5+Math.sin(y*2.1+Math.cos(x*.9))*.5+Math.sin((x+y)*.7)*.3;`;
const ART = {
  // 1 FLOW: thousands of light threads stream around the ZS, which is left as dark negative space
  flow: `const c=cv();document.body.append(c);const x=c.getContext('2d');x.fillStyle='#050506';x.fillRect(0,0,W,H);
    const L=PH?W*.72:W*.42,cy=PH?H*.62:H*.5,p=zsPath(W/2,cy,L);x.lineCap='round';
    const N=PH?9000:12000;for(let i=0;i<N;i++){let px=rnd()*W,py=rnd()*H;if(x.isPointInPath(p,px,py))continue;
      x.beginPath();x.moveTo(px,py);let n=0;for(;n<90;n++){const a=noise(px/W*3,py/H*3)*2.4+(py-cy)/H*1.2;
        px+=Math.cos(a)*6*K;py+=Math.sin(a)*6*K;if(x.isPointInPath(p,px,py)||px<0||px>W||py<0||py>H)break;x.lineTo(px,py)}
      const d=Math.hypot(px-W/2,py-cy)/Math.max(W,H);x.strokeStyle='rgba(255,255,255,'+(0.05+0.22*Math.max(0,1-d*1.6))+')';x.lineWidth=(rnd()<.06?2.2:1)*K;x.stroke()}
    x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2*K;x.stroke(p);`,
  // 2 HALFTONE: the whole screen is a dot screen; the ZS rises out of it like a print under a spotlight
  halftone: `const c=cv();document.body.append(c);const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,W,H);
    const L=PH?W*.8:W*.5,cy=PH?H*.62:H*.5,o=cv(),ox=o.getContext('2d');ox.filter='blur('+L*.09+'px)';ox.fillStyle='rgba(255,255,255,.45)';ox.fill(zsPath(W/2,cy,L));
    ox.filter='none';ox.fillStyle='#fff';ox.fill(zsPath(W/2,cy,L));const im=ox.getImageData(0,0,W,H).data,s=Math.round(W/(PH?95:170));
    for(let j=0;j<H;j+=s)for(let i=(j/s%2)*s/2;i<W;i+=s){const v=im[(j*W+Math.round(i))*4+3]/255,d=Math.hypot(i-W/2,j-cy)/Math.max(W,H);
      const g=v>.99?1:Math.max(0,.14-d*.18)+v*.55;if(g<.015)continue;x.fillStyle='rgba(255,255,255,'+(v>.99?1:.3+g)+')';x.beginPath();x.arc(i,j,s*.48*Math.sqrt(g),0,7);x.fill()}`,
  // 3 TOPOGRAPHY: the ZS as a summit on a contour map, the lines rippling out across the screen
  contour: `const c=cv();document.body.append(c);const x=c.getContext('2d');const L=PH?W*.7:W*.42,cy=PH?H*.62:H*.5,o=cv(),ox=o.getContext('2d');
    ox.fillStyle='#000';ox.fillRect(0,0,W,H);ox.globalCompositeOperation='lighter';
    for(const [b,a] of [[L*.35,.5],[L*.15,.35],[L*.04,.3]]){ox.filter='blur('+b+'px)';ox.fillStyle='rgba(255,255,255,'+a+')';ox.fill(zsPath(W/2,cy,L))}
    ox.filter='blur('+W*.08+'px)';for(let k=0;k<7;k++){ox.fillStyle='rgba(255,255,255,'+(.08+rnd()*.12)+')';ox.beginPath();ox.arc(rnd()*W,rnd()*H,W*(.1+rnd()*.25),0,7);ox.fill()}
    const f=ox.getImageData(0,0,W,H).data,out=x.createImageData(W,H),o2=out.data,N=34,lv=i=>{const v=f[i*4]/255+noise((i%W)/W*4,(i/W|0)/H*4)*.025;return Math.floor(v*N)};
    for(let y=0;y<H-1;y++)for(let i=0;i<W-1;i++){const k=y*W+i,a=lv(k),q=k*4;let col=6+(f[q]/255)*14;
      if(a!==lv(k+1)||a!==lv(k+W)){col=a%5===0?245:150+a*3}o2[q]=o2[q+1]=o2[q+2]=col;o2[q+3]=255}
    x.putImageData(out,0,0);x.fillStyle='#050506';x.fill(zsPath(W/2,cy,L));x.strokeStyle='#fff';x.lineWidth=2.5*K;x.stroke(zsPath(W/2,cy,L));
    x.font='500 '+W*(PH?.016:.0075)+'px "IBM Plex Mono"';x.fillStyle='rgba(255,255,255,.6)';x.fillText('ZS / SUMMIT',W/2+L*.3,cy-L*.26);`,
  // 4 POSTER: a Swiss type poster. Giant cropped ZIMAN, a grid, and small print
  poster: `document.body.insertAdjacentHTML('beforeend',\`<div class="pg"></div><div class="big">ZIMAN</div>
    <svg class="pz" viewBox="0 0 600 335"><defs><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fafafa"/><stop offset=".35" stop-color="#9c9ca2"/><stop offset=".5" stop-color="#e9e9ec"/><stop offset=".62" stop-color="#6b6b72"/><stop offset="1" stop-color="#d4d4d8"/></linearGradient></defs><path d="\${D}" fill="url(#c)"/></svg>
    <div class="t t1">ZIMAN SITES<br>WEBSITES THAT MOVE</div><div class="t t2">DESIGNED / BUILT / LAUNCHED</div><div class="t t3">ZIMANSITES.COM</div><div class="t t4">ZS-01</div>
    <div class="line">Built to be<br><em>remembered.</em></div>\`)`,
  // 5 WINDOWS: an endless tunnel of browser windows falling away into the dark, the ZS in the nearest one
  windows: `const c=cv();document.body.append(c);const x=c.getContext('2d');const g=x.createRadialGradient(W/2,H*(PH?.4:.46),0,W/2,H*(PH?.4:.46),Math.max(W,H)*.6);
    g.addColorStop(0,'#1d1d21');g.addColorStop(1,'#030304');x.fillStyle=g;x.fillRect(0,0,W,H);const cx=W/2,cy=H*(PH?.52:.5),bw=PH?W*.8:W*.42,bh=bw*.625;
    const rr=(w,h,r)=>{x.beginPath();x.roundRect(-w/2,-h/2,w,h,r)};
    for(let i=44;i>=0;i--){const s=1/(1+i*.16),a=Math.max(.16,1-i*.018);x.save();x.translate(cx+Math.sin(i*.22)*bw*.35*(1-s),cy-i*bh*(PH?.045:.03));x.rotate(-Math.sin(i*.15)*.25);x.scale(s,s);
      rr(bw,bh,26*K);x.fillStyle='rgba(6,6,8,'+(i?.6:.85)+')';x.fill();x.lineWidth=(2.4+(i?0:1))*K;x.strokeStyle='rgba(255,255,255,'+a*.9+')';x.stroke();
      x.beginPath();x.moveTo(-bw/2,-bh/2+54*K);x.lineTo(bw/2,-bh/2+54*K);x.strokeStyle='rgba(255,255,255,'+a*.45+')';x.stroke();
      for(let k=0;k<3;k++){x.beginPath();x.arc(-bw/2+(28+k*24)*K,-bh/2+27*K,7*K,0,7);x.strokeStyle='rgba(255,255,255,'+a*.7+')';x.stroke()}x.restore()}
    x.save();x.shadowColor='rgba(255,255,255,.5)';x.shadowBlur=40*K;x.fillStyle='#fff';x.fill(zsPath(cx,cy+bh*.06,bw*.55));x.restore();`,

  // 6 VORTEX: threads spiral in a slow whirlpool around the ZS
  vortex: `const c=cv();document.body.append(c);const x=c.getContext('2d');bg(x);const {L,cy,p}=geo();
    threads(x,p,PH?10000:13000,(px,py)=>Math.atan2(py-cy,px-W/2)+1.85+noise(px/W*2.5,py/H*2.5)*.35,fade(W/2,cy,.05,.24),110);edge(x,p);`,
  // 7 RIDGES: stacked lines like a sound wave or a mountain range, lifted by the ZS, which is cut out of them
  ridges: `const c=cv();document.body.append(c);const x=c.getContext('2d');bg(x);const {L,cy,p}=geo();const f=blurMap(p,L*.1),A=L*.3,rows=PH?120:85,st=3*K;
    for(let r=0;r<rows;r++){const y0=H*.03+r*(H*.94/rows),row=Math.min(H-1,y0|0);x.beginPath();let first=true;
      for(let px=0;px<=W;px+=st){const y=y0-(f[(row*W+Math.min(W-1,px|0))*4+3]/255)*A-noise(px/W*4,r*.13)*A*.04;
        if(x.isPointInPath(p,px,y)){first=true;continue}first?x.moveTo(px,y):x.lineTo(px,y);first=false}
      x.lineWidth=1.4*K;x.strokeStyle='rgba(255,255,255,'+(.18+.6*Math.max(0,1-Math.abs(y0-cy)/H*2))+')';x.stroke()}
    edge(x,p);`,
  // 8 BURST: light speed. Threads shoot outward from the ZS
  burst: `const c=cv();document.body.append(c);const x=c.getContext('2d');bg(x);const {L,cy,p}=geo();
    threads(x,p,PH?11000:14000,(px,py)=>Math.atan2(py-cy,px-W/2)+noise(px/W*3,py/H*3)*.12,fade(W/2,cy,.04,.4),70);
    const g=x.createRadialGradient(W/2,cy,0,W/2,cy,L*.8);g.addColorStop(0,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
    x.fillStyle='#050506';x.fill(p);edge(x,p,1);`,
  // 9 FIELD: magnetic field lines that wrap around the letters like the ZS is pulling on them
  field: `const c=cv();document.body.append(c);const x=c.getContext('2d');bg(x);const {L,cy,p}=geo();const f=blurMap(p,L*.12),F=(px,py)=>f[((py|0)*W+(px|0))*4+3]||0;
    threads(x,p,PH?10000:13000,(px,py)=>{const gx=F(px+4*K,py)-F(px-4*K,py),gy=F(px,py+4*K)-F(px,py-4*K),m=Math.hypot(gx,gy),n=noise(px/W*2,py/H*2)*1.6;
      const w=Math.min(1,m/25)*2.2,vx=Math.cos(n)+(m?-gy/m*w:0),vy=Math.sin(n)+(m?gx/m*w:0);return Math.atan2(vy,vx)},fade(W/2,cy,.05,.24),110);edge(x,p);`,
  // 10 STORM: tighter, wilder currents with a few bright streaks
  storm: `const c=cv();document.body.append(c);const x=c.getContext('2d');bg(x);const {L,cy,p}=geo();
    threads(x,p,PH?12000:16000,(px,py)=>noise(px/W*6,py/H*6)*2.2+noise(py/H*2,px/W*2)*1.2,(px,py)=>rnd()<.03?.7:fade(W/2,cy,.04,.2)(px,py),80);
    x.save();x.shadowColor='rgba(255,255,255,.6)';x.shadowBlur=30*K;edge(x,p,1);x.restore();`,

  // 11 ECLIPSE: a black ZS in front of a soft ring of light
  eclipse: `const c=cv();document.body.append(c);const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,W,H);const {L,cy,p}=geo();
    x.save();x.filter='blur('+L*.06+'px)';x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=L*.02;x.stroke(p);x.restore();
    x.save();x.filter='blur('+L*.012+'px)';x.strokeStyle='#fff';x.lineWidth=L*.008;x.stroke(p);x.restore();x.fillStyle='#000';x.fill(p);`,
  // 12 SPLIT: half white, half black on a slant; the ZS flips color where it crosses
  split: `const c=cv();document.body.append(c);const x=c.getContext('2d');const {L,cy,p}=geo();x.fillStyle='#0a0a0a';x.fillRect(0,0,W,H);
    x.fillStyle='#ecebe7';x.beginPath();x.moveTo(W*.5+H*.18,0);x.lineTo(W,0);x.lineTo(W,H);x.lineTo(W*.5-H*.18,H);x.fill();
    x.globalCompositeOperation='difference';x.fillStyle='#e6e5e1';x.fill(p);`,
  // 13 FOG: soft gray light drifting across black, with a small chrome ZS
  fog: `const c=cv();document.body.append(c);const x=c.getContext('2d');x.fillStyle='#060607';x.fillRect(0,0,W,H);const {cy}=geo(),L=PH?W*.34:W*.16,p=zsPath(W/2,cy,L);
    x.filter='blur('+Math.max(W,H)*.06+'px)';for(const [a,b,r,o] of [[.2,.25,.45,.22],[.8,.7,.5,.16],[.55,.4,.3,.12],[.3,.85,.35,.1]]){x.fillStyle='rgba(255,255,255,'+o+')';x.beginPath();x.ellipse(W*a,H*b,Math.max(W,H)*r,Math.max(W,H)*r*.45,-.4,0,7);x.fill()}
    x.filter='none';const g=x.createLinearGradient(W/2-L/2,cy-L*.28,W/2+L/2,cy+L*.28);[[0,'#fafafa'],[.35,'#9c9ca2'],[.5,'#e9e9ec'],[.62,'#6b6b72'],[1,'#d4d4d8']].forEach(([o,c])=>g.addColorStop(o,c));
    x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=L*.08;x.shadowOffsetY=L*.03;x.fillStyle=g;x.fill(p);`,
  // 14 LINES: plain vertical lines; they turn bright where they pass through the ZS
  lines: `const c=cv();document.body.append(c);const x=c.getContext('2d');x.fillStyle='#050506';x.fillRect(0,0,W,H);const {L,cy,p}=geo(),g=W/(PH?90:170);
    for(let px=g/2;px<W;px+=g){x.fillStyle='rgba(255,255,255,.1)';x.fillRect(px-K*.6,0,K*1.2,H)}
    x.save();x.clip(p);for(let px=g/2;px<W;px+=g){x.fillStyle='#fff';x.fillRect(px-g*.22,0,g*.44,H)}x.restore();`,
  // 15 CROP: a giant ZS that runs off the edges, gray on black, very quiet
  crop: `const c=cv();document.body.append(c);const x=c.getContext('2d');x.fillStyle='#070708';x.fillRect(0,0,W,H);const L=PH?W*2.1:W*1.25,p=zsPath(PH?W*.62:W*.58,PH?H*.6:H*.62,L);
    const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#1c1c1f');g.addColorStop(1,'#0e0e10');x.fillStyle=g;x.fill(p);x.strokeStyle='rgba(255,255,255,.14)';x.lineWidth=1.5*K;x.stroke(p);
    x.font='500 '+(PH?W*.026:W*.008)+'px "IBM Plex Mono"';x.fillStyle='rgba(255,255,255,.5)';x.fillText('ZIMAN SITES',W*.06,H*(PH?.06:.08));`,

  // 16-20: more in the Fog family. Soft light, small chrome ZS
  dawn: `const c=cv();document.body.append(c);const x=c.getContext('2d');x.fillStyle='#050506';x.fillRect(0,0,W,H);const {cy}=geo();
    blobs(x,[[.5,1.05,.55,.38,0,.35],[.5,.95,.3,.25,0,.3],[.15,.1,.25,.06,.3,.6]]);chromeZS(x,cy,fogL());`,
  beam: `const c=cv();document.body.append(c);const x=c.getContext('2d');x.fillStyle='#050506';x.fillRect(0,0,W,H);const {cy}=geo();
    blobs(x,[[.5,cy/H,.75,.24,PH?-1.15:-.55,.12],[.5,cy/H,.45,.14,PH?-1.15:-.55,.08],[.85,.15,.2,.05]]);chromeZS(x,cy,fogL());`,
  orb: `const c=cv();document.body.append(c);const x=c.getContext('2d');x.fillStyle='#040405';x.fillRect(0,0,W,H);const {cy}=geo(),L=fogL();
    x.save();x.filter='blur('+L*.35+'px)';x.fillStyle='rgba(255,255,255,.32)';x.beginPath();x.arc(W/2,cy,L*.75,0,7);x.fill();x.restore();
    blobs(x,[[.2,.2,.3,.05],[.8,.85,.3,.05]]);chromeZS(x,cy,L);`,
  silk: `const c=cv();document.body.append(c);const x=c.getContext('2d');x.fillStyle='#060607';x.fillRect(0,0,W,H);const {cy}=geo();
    x.save();x.filter='blur('+Math.max(W,H)*.025+'px)';for(let k=0;k<4;k++){x.beginPath();for(let i=0;i<=60;i++){const t=i/60,px=t*W*1.2-W*.1,py=H*(.18+k*.2)+Math.sin(t*5+k*1.7)*H*.07;i?x.lineTo(px,py):x.moveTo(px,py)}
      x.strokeStyle='rgba(255,255,255,'+(.1+k%2*.07)+')';x.lineWidth=Math.max(W,H)*(.04+k*.012);x.stroke()}x.restore();chromeZS(x,cy,fogL());`,
  pearl: `const c=cv();document.body.append(c);const x=c.getContext('2d');x.fillStyle='#d9d8d4';x.fillRect(0,0,W,H);const {cy}=geo();
    blobs(x,[[.25,.25,.45,.7],[.8,.7,.5,.5],[.6,.4,.3,.4]]);blobs(x,[[.85,.15,.3,.12],[.15,.85,.3,.1]],'0,0,0');chromeZS(x,cy,fogL(),true);`,
};
const CSS = {
  poster: (w, h, ph) => `body{background:#0a0a0a;color:#f2f2f0;font-family:"Inter Tight",sans-serif}
    .pg{position:absolute;inset:0;background-image:linear-gradient(90deg,rgba(255,255,255,.07) ${K}px,transparent ${K}px),linear-gradient(rgba(255,255,255,.07) ${K}px,transparent ${K}px);background-size:${w/6}px ${w/6}px}
    .big{position:absolute;font:800 ${ph?w*.62:h*.72}px/0.8 "Bricolage Grotesque",sans-serif;letter-spacing:-.04em;color:transparent;-webkit-text-stroke:${2*K}px rgba(255,255,255,.22);white-space:nowrap;
      ${ph?`writing-mode:vertical-rl;left:${w*.08}px;top:${-h*.04}px`:`left:${-w*.03}px;bottom:${-h*.1}px`}}
    .pz{position:absolute;width:${ph?w*.6:w*.3}px;${ph?`right:${w*.07}px;top:${h*.2}px`:`left:50%;top:50%;transform:translate(-50%,-50%)`};filter:drop-shadow(0 ${30*K}px ${50*K}px rgba(0,0,0,.8))}
    .t{position:absolute;font:500 ${ph?w*.022:w*.0085}px/1.5 "IBM Plex Mono",monospace;letter-spacing:.12em;color:rgba(255,255,255,.7)}
    .t1{left:${ph?w*.5:w*.06}px;top:${h*.07}px}.t2{right:${w*.06}px;top:${h*.07}px;text-align:right;${ph?'display:none':''}}.t3{right:${w*.06}px;bottom:${h*.05}px}.t4{left:${ph?w*.5:w*.06}px;${ph?`top:${h*.12}px`:`top:${h*.12}px`}}
    .line{position:absolute;${ph?`right:${w*.07}px;top:${h*.38}px;text-align:right`:`right:${w*.08}px;bottom:${h*.12}px;text-align:right`};font:700 ${ph?w*.085:w*.042}px/1 "Bricolage Grotesque",sans-serif;letter-spacing:-.03em}
    .line em{font-style:normal;color:rgba(255,255,255,.45)}`,
  windows: (w, h, ph) => `body{background:radial-gradient(60% 50% at 50% ${ph?40:46}%,#1d1d21,#050506 70%)}
    .tun{position:absolute;left:50%;top:${ph?40:46}%;perspective:${ph?900:1400}px;perspective-origin:50% 50%;transform-style:preserve-3d}
    .win{position:absolute;left:0;top:0;width:${ph?w*.78:w*.46}px;aspect-ratio:16/10;border-radius:${ph?22:26}px;border:2px solid rgba(255,255,255,.85);background:rgba(8,8,10,.55);box-shadow:0 30px 80px rgba(0,0,0,.6)}
    .win i{position:absolute;top:${ph?16:20}px;width:${ph?12:14}px;height:${ph?12:14}px;border-radius:50%;border:2px solid rgba(255,255,255,.7)}
    .win i:nth-child(1){left:20px}.win i:nth-child(2){left:44px}.win i:nth-child(3){left:68px}
    .win::before{content:"";position:absolute;left:0;right:0;top:${ph?44:54}px;height:2px;background:rgba(255,255,255,.5)}
    .win svg{position:absolute;left:50%;top:56%;width:62%;transform:translate(-50%,-50%);filter:drop-shadow(0 0 30px rgba(255,255,255,.35))}`,
};
const page = (n, w, h) => `<!doctype html><meta charset="utf-8">${FONTS}<style>*{margin:0}body{width:${w}px;height:${h}px;overflow:hidden;position:relative;background:#000}
canvas{position:absolute;inset:0}.g{position:absolute;inset:0;opacity:.05;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
${CSS[n] ? CSS[n](w, h, h > w) : ''}</style><body><script>document.fonts.ready.then(()=>{${LIB}${ART[n]};document.body.insertAdjacentHTML('beforeend','<div class="g"></div>');document.title='ok'})</script>`;
(async () => { const b = await chromium.launch(); fs.mkdirSync(O, { recursive: true });
  const ONLY = process.argv[3] ? process.argv[3].split(',') : Object.keys(ART);
  for (const n of ONLY) for (const [dev, w, h] of [['iphone-17-pro', 1206*K, 2622*K], ['macbook-air', 2560*K, 1664*K]]) {
    fs.writeFileSync(TMP, page(n, w, h)); const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('pageerror', e => console.log(n, e.message)); await p.goto('file://' + TMP); await p.waitForFunction(() => document.title == 'ok', null, { timeout: 120000 }); await p.waitForTimeout(300);
    await p.screenshot({ path: `${O}/ziman-sites-${n}-${dev}.png` }); await p.close(); }
  const rows = ONLY.map(n => `<div>${['iphone-17-pro', 'macbook-air'].map(dv => `<img src="file://${O}/ziman-sites-${n}-${dv}.png" style="height:330px;margin:6px;border-radius:8px">`).join('')}</div>`).join('');
  fs.writeFileSync(TMP, `<body style="margin:0;background:#333">${rows}</body>`); const p = await b.newPage({ viewport: { width: 700, height: 400 } });
  await p.goto('file://' + TMP); await p.waitForTimeout(800); await p.screenshot({ path: process.argv[2], fullPage: true }); await b.close(); })();
