(function(){
'use strict';
function qn(b){var f=b.closest('form.cart'),i=f&&$('input.qty',f);return i?Math.min(99,Math.max(1,+i.value||1)):1}

var D=document,W=window,R=D.documentElement,$=function(s,r){return (r||D).querySelector(s)},$$=function(s,r){return [].slice.call((r||D).querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=matchMedia('(min-width:821px)');
var VIDEO='https://www.perfectsleeppad.com/wp-content/uploads/2024/03/Perfectsleeppad-Banner-Video.mp4';
var cl=function(v,a,b){return v<a?a:v>b?b:v};
/* bar */
var bar=$('.bar'),burger=$('.burger');
var hw=$('.wa'),abt=$('.abt'),mega=$('.mega');
function drop2(o){if(!abt)return;abt.setAttribute('aria-expanded',o);mega.classList.toggle('on',o)}
if(abt){abt.addEventListener('click',function(e){e.stopPropagation();drop2(!mega.classList.contains('on'))});D.addEventListener('click',function(e){if(!mega.contains(e.target))drop2(false)});mega.addEventListener('focusout',function(e){if(e.relatedTarget&&!mega.contains(e.relatedTarget)&&e.relatedTarget!==abt)drop2(false)})}
addEventListener('scroll',function(){R.classList.toggle('small',scrollY>60)},{passive:true});R.classList.toggle('small',scrollY>60);
function menu(o){R.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)}
burger&&burger.addEventListener('click',function(){menu(!R.classList.contains('open'))});
$$('.sheet a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('dialog[open]')){menu(false);drop2(false);hub(false);shut()}});
/* runs f(true/false) as an element comes near / leaves the screen */
function near(el,f,m){if(!el)return;new IntersectionObserver(function(e){f(e[e.length-1].isIntersecting)},{rootMargin:m||'0px'}).observe(el)}
function film(v){v.muted=true;v.playsInline=true;if(!v.src)v.src=VIDEO;return v}
function play(v,no){var p=v.play();if(p&&p.catch)p.catch(no||function(){})}

/* a lens that slides under the pressed button of a .tabs row */
function lens(box){var L=$('.lens',box),B=$$('button',box);
 function go(){var b=B.filter(function(x){return x.getAttribute('aria-pressed')==='true'})[0];L.classList.toggle('no',!b);if(b){L.style.width=b.offsetWidth+'px';L.style.transform='translateX('+b.offsetLeft+'px)'}}
 function set(b){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});go()}
 new ResizeObserver(go).observe(box);if(D.fonts)D.fonts.ready.then(go);go();return{set:set,all:B}}
/* digits that roll to their new value; each column is as wide as the digit it shows */
var mc=D.createElement('canvas').getContext('2d'),dw={};function digw(wt,c){var k=wt+c;if(!dw[k]){mc.font=wt+' 100px Outfit,sans-serif';dw[k]=mc.measureText(c).width/100}return dw[k]}
function rolled(){$$('.roll').forEach(function(e){if(e._v)roll(e,e._v)})}
if(D.fonts&&D.fonts.load)Promise.all([200,500].map(function(w){return D.fonts.load(w+' 100px Outfit','0123456789')})).then(function(){dw={};rolled()});
function roll(el,str){var pat=str.replace(/\d/g,'0');
 if(el._p!==pat){var old=(el._v||'').replace(/\D/g,''),n=pat.replace(/\D/g,'').length;el._p=pat;el.textContent='';el._d=[];
  str.split('').forEach(function(c){var x=D.createElement('span');if(/\d/.test(c)){x.className='d';var st=D.createElement('i');for(var k=0;k<10;k++){var u=D.createElement('u');u.textContent=k;st.appendChild(u)}x.appendChild(st);var j=el._d.length,o=old[old.length-n+j]||'0';st.style.transform='translateY(-'+o*10+'%)';el._d.push(st)}else{x.className='s';x.textContent=c}el.appendChild(x)});void el.offsetWidth}
 el._v=str;var wt=getComputedStyle(el).fontWeight;str.replace(/\D/g,'').split('').forEach(function(c,j){el._d[j].parentNode.style.width=digw(wt,c).toFixed(3)+'em';el._d[j].style.transform='translateY(-'+c*10+'%)'})}
function gls(cv,fs){var gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});if(!gl)return null;
 function sh(ty,src){var s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return s}
 var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(pr,0,'p');gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 gl.u=function(n){return gl.getUniformLocation(pr,n)};return gl}

/* 1. the film, with its four moments as chapters */
var hero=$('.hero');if(hero){(function(){
 var v=film($('video',hero)),tb=lens($('.reel .tabs',hero)),C=tb.all,at=C.map(function(b){return +b.dataset.at}),bar=$('.lens b',hero),pp=$('.pp',hero),held=still,seen=true,raf=0,cur=-1;
 function end(i){return i<at.length-1?at[i+1]:(v.duration||13)}
 function draw(){raf=0;var t=v.currentTime,i=at.length-1;while(i&&t<at[i])i--;if(i!==cur){cur=i;tb.set(C[i])}bar.style.transform='scaleX('+cl((t-at[i])/(end(i)-at[i]),0,1).toFixed(3)+')';if(!v.paused)raf=requestAnimationFrame(draw)}
 function kick(){if(!raf)raf=requestAnimationFrame(draw)}
 function state(){hero.classList.toggle('stopped',v.paused);pp.setAttribute('aria-label',v.paused?'Play the video':'Pause the video');kick()}
 function sync(){if(seen&&!held&&!D.hidden)play(v,state);else v.pause()}
 v.loop=true;['play','pause','seeked'].forEach(function(e){v.addEventListener(e,state)});
 C.forEach(function(b,i){b.addEventListener('click',function(){v.currentTime=at[i]+.05;held=false;sync()})});
 pp.addEventListener('click',function(){held=!v.paused;sync()});
 near(hero,function(o){seen=o;sync()});D.addEventListener('visibilitychange',sync);state();
})()}
/* the control unit settles and its parts get their names */
var stg=$('.stage');if(stg)new IntersectionObserver(function(e,o){if(e[e.length-1].isIntersecting){stg.classList.add('in');o.disconnect()}},{threshold:wide.matches?.35:.12}).observe(stg);

/* plays one moment of the film, rests on a clean still of its last frame, then plays it again */
function moment(v,a,b){var tm=0,on=false,A=a,B=b,job=0;
 function start(){var j=++job;clearTimeout(tm);v.pause();v.classList.add('off');if(still)return;
  tm=setTimeout(function(){if(j!==job||!on)return;
   var jump=function(){v.removeEventListener('loadedmetadata',jump);if(j!==job)return;var go=function(){v.removeEventListener('seeked',go);if(j!==job||!on)return;v.classList.remove('off');play(v,function(){v.classList.add('off')})};v.addEventListener('seeked',go);v.currentTime=A};
   if(v.readyState>0)jump();else v.addEventListener('loadedmetadata',jump)},450)}
 v.addEventListener('timeupdate',function(){if(v.currentTime>=B&&!v.paused){v.pause();v.classList.add('off');clearTimeout(tm);tm=setTimeout(function(){if(on)start()},2600)}});
 return{show:function(o){if(o===on)return;on=o;if(o){if(!v.src){v.preload='auto';film(v);v.load()}start()}else{job++;clearTimeout(tm);v.pause()}},set:function(a2,b2){if(a2===A)return;A=a2;B=b2;if(on)start()}}}

/* 2. how it works: the film between two words opens up to the whole screen, then plays its three steps */
var how=$('.how');if(how){(function(){
 var pin=$('.pin',how),slot=$('.slot',how),scr=$('.screen',how),card=$('.card',how),ol=$('ol',card),L=$$('li',ol),B=$$('.bars b',card),I=$$('img',scr),m=moment($('video',scr),+L[0].dataset.a,+L[0].dataset.b),cur=0,q=0,seen=false,g={},grow=1,len=1,top=0,H=1,Wd=1;
 function meas(){var a=slot.getBoundingClientRect(),b=pin.getBoundingClientRect();Wd=pin.offsetWidth;H=pin.offsetHeight;g={x:a.left-b.left,y:a.top-b.top,w:a.width,h:a.height};top=how.getBoundingClientRect().top+scrollY;len=Math.max(1,how.offsetHeight-H);grow=H*.95;draw()}
 function draw(){q=0;var y=cl(scrollY-top,-H,len),p=cl(y/grow,0,1);p=p*p*(3-2*p);
  var w=g.w+(Wd-g.w)*p,h=g.h+(H-g.h)*p,x=g.x*(1-p),yy=g.y*(1-p),s=Math.max(w/Wd,h/H),cx=(Wd-w/s)/2,cy=cl(H*(wide.matches?.5:.37)-h/s/2,0,H-h/s),r=Math.min(g.h/2,34)*(1-p)/s;
  scr.style.transform='translate3d('+(x-cx*s).toFixed(2)+'px,'+(yy-cy*s).toFixed(2)+'px,0) scale('+s.toFixed(4)+')';var c='inset('+cy.toFixed(2)+'px '+cx.toFixed(2)+'px '+Math.max(0,H-cy-h/s).toFixed(2)+'px round '+r.toFixed(2)+'px)';scr.style.webkitClipPath=c;scr.style.clipPath=c;scr.classList.add('go');
  var st=(y-grow*.92)/(len-grow*.92),n=L.length;card.classList.toggle('on',y>grow*(wide.matches?.92:.6));var k=cl(Math.floor(st*n),0,n-1);B.forEach(function(b,i){b.style.transform='scaleX('+cl(st*n-i,0,1).toFixed(3)+')'});
  if(k!==cur){cur=k;scr.dataset.k=k;ol.style.transform='translateY('+(-k*L[0].offsetHeight)+'px)';I.forEach(function(e,i){e.classList.toggle('off',i!==k)});m.set(+L[k].dataset.a,+L[k].dataset.b)}}
 addEventListener('scroll',function(){if(seen&&!q)q=requestAnimationFrame(draw)},{passive:true});
 near(how,function(o){seen=o;m.show(o);draw()},'60px');new ResizeObserver(meas).observe(D.body);if(D.fonts)D.fonts.ready.then(meas);meas();
})()}

/* temperatures: one unit setting for the whole page */
var celsius=false,watch=[];
function deg(f){return (celsius?Math.round((f-32)*5/9):Math.round(f))+'\u00b0'}
function units(){$$('[data-f]').forEach(function(e){e.textContent=deg(+e.dataset.f)});watch.forEach(function(f){f()})}
var S=[[0,20,112,200],[.3,91,185,234],[.5,226,230,233],[.74,243,154,74],[1,217,61,32]];
function rgb(x){for(var i=1;i<S.length;i++)if(x<=S[i][0]){var a=S[i-1],b=S[i],k=(x-a[0])/(b[0]-a[0]);return[1,2,3].map(function(j){return a[j]+(b[j]-a[j])*k})}return S[4].slice(1)}
var set=[62,96],tint=function(){return set};
var F=[[55,'As cold as it goes'],[60,'As cool as a wine cellar'],[69,'Cool sheets'],[80,'About room temperature'],[92,'Gently warm'],[104,'Warm as a bath'],[117,'Hot, for the coldest nights'],[119,'As hot as it goes']];
function feel(t){for(var i=0;i<F.length;i++)if(t<=F[i][0])return F[i][1]}

/* 3. set your side of the bed */
var bed=$('.bed');if(bed){(function(){
 var ut=lens($('.unitsw',bed));ut.all.forEach(function(b){b.addEventListener('click',function(){celsius=b.dataset.u==='c';ut.set(b);units()})});
 var pr=lens($('.pre .tabs',bed));pr.all.forEach(function(b){b.addEventListener('click',function(){var t=b.dataset.p.split(',');put(0,+t[0]);put(1,+t[1]);intro=false})});
 var N=43,NS='http://www.w3.org/2000/svg',intro=!still,A0=135,AS=270;
 var sides=$$('.side',bed).map(function(el,i){var d=$('.dial',el),o={d:d,n:$('.num',el),r:$('input',el),w:$('.feel',el),k:$('.knob',el),last:feel(set[i]),tm:0,L:[]},sv=$('svg',d);
  for(var j=0;j<N;j++){var a=(A0+AS*j/(N-1))*Math.PI/180,l=D.createElementNS(NS,'line'),c=Math.cos(a),s=Math.sin(a);l.setAttribute('x1',200+c*165);l.setAttribute('y1',200+s*165);l.setAttribute('x2',200+c*185);l.setAttribute('y2',200+s*185);sv.appendChild(l);o.L.push([l,'rgb('+rgb(j/(N-1)).map(function(v){return Math.round(v*.93)})+')',false])}
  o.r.value=set[i];o.r.addEventListener('input',function(){intro=false;put(i,+o.r.value)});
  $$('.pm button',el).forEach(function(b){b.addEventListener('click',function(){intro=false;put(i,cl(set[i]+ +b.dataset.d,55,118))})});
  var held=false;function at(e,jump){var b=d.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,a=(Math.atan2(y,x)*180/Math.PI-A0+720)%360;if(a>AS)a=a>AS+45?0:AS;var t=Math.round(55+63*a/AS);if(!jump&&Math.abs(t-set[i])>31)return;if(t!==set[i])put(i,t)}
  d.addEventListener('pointerdown',function(e){if(e.button)return;var b=d.getBoundingClientRect(),q=Math.hypot(e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2)/(b.width/2),kn=e.target===o.k;if(!kn&&(q<.66||e.pointerType==='touch'))return;held=true;intro=false;d.classList.add('held');d.setPointerCapture(e.pointerId);if(!kn)at(e,true);e.preventDefault()});
  d.addEventListener('pointermove',function(e){if(held)at(e)});['pointerup','pointercancel','lostpointercapture'].forEach(function(n){d.addEventListener(n,function(){held=false;d.classList.remove('held')})});
  d.addEventListener('click',function(e){var b=d.getBoundingClientRect(),q=Math.hypot(e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2)/(b.width/2);if(q>.66&&e.pointerType==='touch'&&e.target!==o.k){intro=false;at(e,true)}});
  return o});
 function put(i,t){set[i]=t;show(i);wake();paint();var m=pr.all.filter(function(b){return b.dataset.p===set.join(',')})[0];pr.set(m)}
 function show(i){var o=sides[i],t=set[i],w=feel(t),f=(t-55)/63,a=(A0+AS*f)*Math.PI/180;o.r.value=t;roll(o.n,deg(t));o.r.setAttribute('aria-valuetext',deg(t)+(celsius?'C, ':'F, ')+w);
  o.L.forEach(function(l,j){var on=j/(N-1)<=f+.001;if(on!==l[2]){l[2]=on;l[0].style.stroke=on?l[1]:''}});o.k.style.transform='translate('+(Math.cos(a)*43.75).toFixed(2)+'cqw,'+(Math.sin(a)*43.75).toFixed(2)+'cqw)';
  if(w!==o.last){o.last=w;clearTimeout(o.tm);o.w.classList.add('x');o.tm=setTimeout(function(){o.w.textContent=o.last;o.w.classList.remove('x')},160)}}
 watch.push(function(){show(0);show(1)});
 /* the first time you reach the bed, both dials turn from room temperature to their own side */
 if(intro){tint=function(){return intro?[62,96]:set};set=[78,78];new IntersectionObserver(function(e,ob){if(!e[e.length-1].isIntersecting)return;ob.disconnect();var t0=0,to=[62,96];setTimeout(function step(n){if(!intro)return;if(typeof n!=='number'){requestAnimationFrame(step);return}t0=t0||n;var k=cl((n-t0)/1500,0,1);k=1-Math.pow(1-k,3);[0,1].forEach(function(i){var t=Math.round(78+(to[i]-78)*k);if(t!==set[i])put(i,t)});if(k<1)requestAnimationFrame(step)},350)},{threshold:.4}).observe($('.sides',bed))}
 show(0);show(1);
 /* the pad: a white quilt with water running through its tubes, colored by each side's temperature */
 var cv=$('canvas',bed),cur=[.5,.5],raf=0,seen=false,t0=0,T=0,u={};
 var fs='precision highp float;uniform vec2 r;uniform float t,a,b,ph;'+
 'float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}'+
 'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}'+
 'vec3 tc(float x){vec3 A=vec3(.03,.40,.80),B=vec3(.30,.70,.93),C=vec3(.88,.90,.91),E=vec3(.97,.56,.22),G=vec3(.88,.20,.09);return x<.3?mix(A,B,x/.3):x<.5?mix(B,C,(x-.3)/.2):x<.74?mix(C,E,(x-.5)/.24):mix(E,G,(x-.74)/.26);}'+
 'float quilt(vec2 q){float w=sin(q.x*9.+sin(q.y*9.)*.9),z=sin(q.y*9.+sin(q.x*9.)*.9);return pow(abs(w),.35)*pow(abs(z),.35);}'+
 'void main(){vec2 p=gl_FragCoord.xy/r;float as=r.x/r.y;float k=1./(1.18-.62*p.y);vec2 q=vec2((p.x-.5)*as*k,k*1.9);'+
 'float s=smoothstep(-.03,.03,q.x),T=mix(a,b,s);vec3 c=tc(T);'+
 'float hq=quilt(q),lt=hq-quilt(q+vec2(.018,-.018));vec3 base=vec3(.935,.948,.96)+lt*.13+hq*.035-.02;'+
 'float sp=mix(.088,.082,ph),x=q.x/sp,id=floor(x),d=abs(fract(x)-.5)*sp;'+
 'float w=.0095,core=exp(-d*d/(w*w)),halo=exp(-d*d/(w*w*11.));'+
 'float dr=mod(id,2.)*2.-1.;float fl=ns(vec2(id*7.3,q.y*5.+dr*t*.55))*.65+ns(vec2(id*3.1+9.,q.y*13.+dr*t*1.05))*.35;'+
 'float pw=smoothstep(.1,.5,abs(T-.5)+.12);float soak=ns(q*2.3+vec2(t*.05,-t*.04));'+
 'float am=(.16+.22*soak)*pw+halo*(.16+.36*fl)*pw+core*(.22+.62*fl);'+
 'vec3 col=mix(base,c*(.86+.2*hq),clamp(am,0.,.92));col+=core*pow(fl,3.)*.55;'+
 'float seam=exp(-q.x*q.x/.00012);col=mix(col,vec3(.80,.84,.88),seam*.55);'+
 'float top=smoothstep(mix(.34,.50,ph),mix(.74,.72,ph),p.y);col=mix(col,vec3(.933,.945,.957),top);'+
 'gl_FragColor=vec4(col,1.);}';
 var gl=gls(cv,fs);function wake(){if(gl&&seen&&!raf)raf=requestAnimationFrame(frame)}
 if(!gl){cv.remove();return}
 ['r','t','a','b','ph'].forEach(function(n){u[n]=gl.u(n)});
 function size(){var d=Math.min(W.devicePixelRatio||1,1.5),w=Math.round(bed.clientWidth*d),h=Math.round(bed.clientHeight*d),m=Math.sqrt(2400000/(w*h));if(m<1){w=Math.round(w*m);h=Math.round(h*m)}if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}wake()}
 function frame(n){raf=0;var dt=Math.min(.05,(n-t0)/1000||.016);t0=n;T+=dt;var moving=false;[0,1].forEach(function(i){var g=(set[i]-55)/63,e=g-cur[i];if(Math.abs(e)>.0015){cur[i]+=e*(1-Math.exp(-dt*4.5));moving=true}else cur[i]=g});
  gl.uniform2f(u.r,cv.width,cv.height);gl.uniform1f(u.t,still?8:T);gl.uniform1f(u.a,cur[0]);gl.uniform1f(u.b,cur[1]);gl.uniform1f(u.ph,wide.matches?0:1);gl.drawArrays(gl.TRIANGLES,0,3);if(seen&&(!still||moving))raf=requestAnimationFrame(frame)}
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();cv.style.display='none'});
 new ResizeObserver(size).observe(bed);near(bed,function(o){seen=o;if(o)wake();else if(raf){cancelAnimationFrame(raf);raf=0}},'80px');size();
})()}

/* 4. 55 to 118: water rises through the number as you scroll, and changes color as it warms */
var rg=$('.range');if(rg){(function(){
 var pin=$('.pin',rg),cv=$('canvas',rg),alt=$('.alt',rg),ul=$('ul',rg),li=$$('li',ul),top=0,len=1,seen=false,raf=0,T=0,t0=0,f=0,want=0,last='',cur=0,u={},box=[0,0,1,1],dirty=true,dp=1;
 var fs='precision highp float;uniform vec2 r;uniform float t,L,k,s;uniform sampler2D N;uniform vec4 b;'+
 'float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}'+
 'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}'+
 'vec3 tc(float x){vec3 A=vec3(.035,.29,.60),B=vec3(.09,.40,.67),C=vec3(.40,.33,.56),E=vec3(.72,.31,.17),G=vec3(.72,.15,.06);return x<.28?mix(A,B,x/.28):x<.52?mix(B,C,(x-.28)/.24):x<.76?mix(C,E,(x-.52)/.24):mix(E,G,(x-.76)/.24);}'+
 'float num(vec2 p){vec2 q=(p-b.xy)/b.zw;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return 0.;return texture2D(N,vec2(q.x,1.-q.y)).a;}'+
 'float ca(vec2 p,float w){p+=.55*vec2(ns(p*1.1+w),ns(p*1.1+9.-w));float a=1.-abs(ns(p*1.7+w*.6)*2.-1.),c=1.-abs(ns(p*1.7+21.-w*.5)*2.-1.);return pow(min(a,c)+.04,4.);}'+
 'void main(){vec2 f=gl_FragCoord.xy,q=f/s;'+
 'float w1=(sin(q.x*3.1+t*.8)*.013+sin(q.x*6.7-t*1.1)*.006+(ns(vec2(q.x*4.,t*.45))-.5)*.022)*s,w2=(sin(q.x*2.3-t*.6+2.)*.016+(ns(vec2(q.x*3.+5.,t*.35))-.5)*.03+.022)*s;'+
 'float d=L*r.y+w1-f.y,d2=L*r.y+w2-f.y;vec3 c=tc(k),ink=vec3(.075,.125,.19);'+
 'vec3 air=mix(vec3(.925,.948,.968),vec3(.985,.935,.90),k);vec3 col=mix(air,ink,num(f));'+
 'col=mix(col,mix(air,c,.42),smoothstep(-1.,1.,d2)*(1.-num(f)*.0));'+
 'float dp=clamp(d/(s*.9),0.,1.);vec2 o=vec2((ns(q*4.+vec2(t*.35,-t*.5))-.5)*.017+sin(q.y*19.+t*1.7)*.0025,(ns(q*4.+40.+t*.4)-.5)*.009)*s*smoothstep(0.,.05*s,d);'+
 'vec3 wa=c*(1.16-.42*dp)+(c*.7+.3)*ca(q*4.6,t*.32)*.62*(1.-dp*.95);'+
 'wa=mix(wa,vec3(1.),num(f+o));wa+=exp(-max(d,0.)/(.006*s))*.34*(1.-num(f+o));'+
 'col=mix(col,wa,smoothstep(-1.,1.,d));gl_FragColor=vec4(col,1.);}';
 var gl=gls(cv,fs);if(!gl){cv.remove();rg.classList.add('nogl')}
 else{['r','t','L','k','s','b'].forEach(function(n){u[n]=gl.u(n)});var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])});
  var nc=D.createElement('canvas'),nx=nc.getContext('2d')}
 function number(str){if(!gl)return;var W0=cv.width,Hh=cv.height,ph=!wide.matches,g=parseFloat(getComputedStyle($('.caps',rg)).paddingLeft)*dp,fz=Math.min(ph?W0*.46:W0*.285,Hh*.56,Math.max(Hh*.3,(Hh-342*dp)/.7)),w=Math.ceil(fz*2.35),h=Math.ceil(fz*1.04);
  if(nc.width!==w||nc.height!==h){nc.width=w;nc.height=h}else nx.clearRect(0,0,w,h);nx.font='200 '+fz+'px Outfit,sans-serif';nx.textBaseline='alphabetic';nx.fillStyle='#fff';nx.fillText(str,0,fz*.86);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,nc);box=[g-fz*.045,Math.min(Hh*(ph?.70:.625),Hh-(ph?130:142)*dp-fz*.36)-h*.5,w,h]}
 function meas(){var b=rg.getBoundingClientRect();top=b.top+scrollY;len=Math.max(1,b.height-pin.offsetHeight);if(gl){dp=Math.min(W.devicePixelRatio||1,wide.matches?1.6:2);var w=pin.offsetWidth,h=pin.offsetHeight,m=Math.sqrt(3000000/(w*h*dp*dp));if(m<1)dp*=m;w=Math.round(w*dp);h=Math.round(h*dp);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}}last='';pos();wake()}
 function pos(){want=cl((scrollY-top)/len,0,1);var x=cl((want-.05)/.87,0,1),s=deg(55+63*x);if(s!==last){last=s;if(gl)number(s);else alt.textContent=s}
  var k=x<.1?0:x<.46?1:x<.9?2:3;if(k!==cur){cur=k;ul.style.transform='translateY('+(-k*li[0].offsetHeight)+'px)'}}
 function wake(){if(gl&&seen&&!raf)raf=requestAnimationFrame(frame)}
 function frame(n){raf=0;var dt=Math.min(.05,(n-t0)/1000||.016);t0=n;T+=dt;pos();f+=(want-f)*(still?1:1-Math.exp(-dt*9));if(Math.abs(want-f)<.0004)f=want;var x=cl((f-.05)/.87,0,1);
  gl.uniform2f(u.r,cv.width,cv.height);gl.uniform1f(u.t,still?4:T);gl.uniform1f(u.L,.405+.70*x);gl.uniform1f(u.k,x);gl.uniform1f(u.s,Math.min(cv.height,cv.width*1.4));gl.uniform4f(u.b,box[0],box[1],box[2],box[3]);gl.drawArrays(gl.TRIANGLES,0,3);if(seen&&(!still||f!==want))raf=requestAnimationFrame(frame)}
 if(!gl||still)addEventListener('scroll',function(){if(!seen)return;if(gl)wake();else pos()},{passive:true});
 near(rg,function(o){seen=o;if(o)wake();else if(raf){cancelAnimationFrame(raf);raf=0}},'60px');new ResizeObserver(meas).observe(D.body);watch.push(function(){last='';pos();wake()});if(D.fonts&&D.fonts.load)D.fonts.load('200 100px Outfit','0123456789\u00b0').then(function(){last='';pos();wake()});meas();
})()}

/* money: his own USD and CAD prices, one switch for the whole page */
var G={"single":["Sleep pad, Single",600,850,"single.webp","/perfect-sleep-pad-single/"],"twin":["Sleep pad, Twin",660,950,"single.webp","/perfect-sleep-pad-twin/"],"xl":["Sleep pad, Twin XL",700,990,"single.webp","/perfect-sleep-pad-twin-xl/"],"dbl":["Sleep pad, Double",860,1150,"single.webp","/perfect-sleep-pad-double/"],"queen":["Sleep pad, Queen",1200,2000,"dual.webp","/perfect-sleep-pad-queen/"],"king":["Sleep pad, King",1500,2150,"dual.webp","/perfect-sleep-pad-king/"],"unit":["Control unit only",550,750,"unit.webp","/replacement-control-unit-2/"],"tube":["Extension tube",48,58,"x-tube.webp","/extension-tube/"],"split":["Splitter",100,120,"x-split.webp","/splitter/"],"multi":["Multi-use pad",100,140,"multi.webp","/multi-use-pad/"],"r-single":["Replacement pad, Single",300,330,"x-pad.webp","/replacement-pad-single/"],"r-twin":["Replacement pad, Twin",300,350,"x-pad.webp","/replacement-pad-twin/"],"r-xl":["Replacement pad, Twin XL",300,375,"x-pad.webp","/replacement-pad-twin-xl/"],"r-full":["Replacement pad, Full",350,450,"x-pad.webp","/full-replacement-pad/"],"r-queen":["Replacement pad, Queen",400,500,"x-pad.webp","/replacement-pad-queen/"],"r-king":["Replacement pad, King",465,580,"x-pad.webp","/replacement-pad-king/"],"lumbar":["Lumbar belt",180,210,"lumbar.webp","/lumbar-belt/"],"knee":["Knee pad",160,180,"knee.webp","/knee-pad/"],"foot":["Foot pad",120,175,"foot.webp","/foot-pad/"]},IM='perfectsleeppad-img/',cad=0,moneyw=[];
function mem(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function fmt(n){return '$'+n.toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})}
function cost(id){return G[id][1+cad]}
var curs=$$('.tabs.cur').map(lens);
function swap(e,t){if(e.textContent===t)return;clearTimeout(e._t);e.classList.add('x');e._t=setTimeout(function(){e.textContent=t;e.classList.remove('x')},160)}
function money(first){curs.forEach(function(c){c.set(c.all[cad])});var n=cad?'CAD':'USD';$$('.cc').forEach(function(e){e.textContent=n});$$('.mny').forEach(function(e){var t=fmt(+e.dataset[cad?'cad':'usd']);if(first)e.textContent=t;else swap(e,t)});moneyw.forEach(function(f){f()})}
curs.forEach(function(c){c.all.forEach(function(b){b.addEventListener('click',function(){cad=b.dataset.c==='cad'?1:0;mem('psp-cur',b.dataset.c);money()})})});

/* 5. sizes (his live prices and measurements) */
var P={twin:['Twin',75,38,1,'perfect-sleep-pad-twin'],xl:['Twin XL',80,38,1,'perfect-sleep-pad-twin-xl'],dbl:['Double',75,53,1,'perfect-sleep-pad-double'],queen:['Queen',80,60,2,'perfect-sleep-pad-queen'],king:['King',80,76,2,'perfect-sleep-pad-king']},now='queen',paint=function(){};
var pk=$('.pick');if(pk){(function(){var mat=$('.mat div',pk),z=$$('s',mat),sz=lens($('.sizes',pk)),pr=$('.price .roll',pk);
 paint=function(){z.forEach(function(e,i){e.style.backgroundColor='rgb('+rgb((tint()[i]-55)/63).map(Math.round)+')'});var two=P[now][3]>1;$('.plan>p',pk).textContent=two?'Two zones, colored by the dials you set above':'One zone, colored by the left dial you set above'};
 function price(){var v=cost(now),t=fmt(v);$('.pr',pk).textContent=t;roll(pr,t);swap($('.fp',pk),fmt(v/4))}moneyw.push(price);
 function pick(k){now=k;var o=P[k],two=o[3]>1;sz.set(sz.all.filter(function(b){return b.dataset.k===k})[0]);mat.style.width=o[2]/76*100+'%';mat.style.height=o[1]/80*100+'%';mat.classList.toggle('one1',!two);$('.dw',pk).textContent=o[2]+' in';$('.dh',pk).textContent=o[1]+' in';
  price();$('.nm',pk).textContent=o[0];$('.zn',pk).textContent=two?'Two zones, one for each side of the bed':'One zone, one temperature across the bed';
  $$('.qn',pk).forEach(function(e){roll(e,two?'2':'1')});$('.p1',pk).textContent=two?'Tubes':'Tube';$('.p2',pk).textContent=two?'Control units':'Control unit';$('.p3',pk).textContent=two?'Remotes':'Remote';
  var a=$('.go',pk);a.textContent='Add the '+o[0]+' to cart';a.dataset.id=k;var f=$('.full',pk);f.href='perfectsleeppad-'+o[4].replace('perfect-sleep-pad-','');paint()}
 sz.all.forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.k)})});$$('[data-go]').forEach(function(a){a.addEventListener('click',function(){pick(a.dataset.go)})});roll($('.q1',pk),'1');pick(now)})()}

/* 6. athletes */
var cards=$('.cards');if(cards){(function(){var A=$$('article',cards),hov=matchMedia('(hover:hover) and (pointer:fine)'),tm=0;
 function open(a){A.forEach(function(x){var o=x===a;x.classList.toggle('on',o);$('button',x).setAttribute('aria-expanded',o)});drop()}
 function drop(){A.forEach(function(x){$('.cap',x).style.setProperty('--dn',x.classList.contains('on')?'0px':($('blockquote',x).offsetHeight+14)+'px')})}
 A.forEach(function(a){var b=$('button',a);b.addEventListener('click',function(){open(a)});b.addEventListener('focus',function(){if(b.matches(':focus-visible'))open(a)});a.addEventListener('mouseenter',function(){if(!hov.matches)return;clearTimeout(tm);tm=setTimeout(function(){open(a)},90)});a.addEventListener('mouseleave',function(){clearTimeout(tm)})});
 new ResizeObserver(drop).observe(cards)})()}

/* 7. lights out */
var bye=$('.bye');if(bye){(function(){var bm=moment($('video',bye),9.75,12.6),sw=$('.sw',bye),used=false,vis=false,tm=0;
 function off(o){bye.classList.toggle('dark',o);sw.setAttribute('aria-checked',!o)}
 function place(){var a=sw.getBoundingClientRect(),b=bye.getBoundingClientRect();bye.style.setProperty('--sx',a.left-b.left+a.width/2+'px');bye.style.setProperty('--sy',a.top-b.top+a.height/2+'px')}
 sw.addEventListener('click',function(){used=true;clearTimeout(tm);off(!bye.classList.contains('dark'))});new ResizeObserver(place).observe(bye);place();
 near(bye,bm.show);new IntersectionObserver(function(e){var o=e[e.length-1].isIntersecting;clearTimeout(tm);if(o&&!used)tm=setTimeout(function(){used=true;off(true)},2200)},{threshold:.7}).observe(bye);
})()}

/* 8. parts: the replacement pad has its own size list */
$$('.xr').forEach(function(x){var s=$('select',x),m=$('.mny',x);s.addEventListener('change',function(){var g=G[s.value];$('.add',x).dataset.id=s.value;m.dataset.usd=g[1];m.dataset.cad=g[2];swap(m,fmt(cost(s.value)))})});

/* 9. the cart */
var dr=$('.drawer'),sc=$('.scrim'),inert=[],back=null,shut=function(){};
if(dr){(function(){var list=$('ul',dr),cart=[],pic={unit:1},co=$('.co',dr),dn=$('.dn',dr),sbt=$('.sbt',dr),cq=$$('.cq'),sr=D.createElement('span');sr.className='sr';sr.setAttribute('role','status');dr.appendChild(sr);inert=$$('.util,.bar,main,footer,.wa');
 try{cart=JSON.parse(mem('psp-cart')||'[]').filter(function(c){return Array.isArray(c)&&G[c[0]]&&c[1]>0&&c[1]<100})}catch(e){cart=[]}
 function show(o){dr.classList.toggle('on',o);sc.classList.toggle('on',o);inert.forEach(function(e){e.inert=o});if(o){menu(false);drop2(false);dr.focus({preventScroll:true})}else{dn.classList.remove('on');if(back)back.focus({preventScroll:true})}}
 shut=function(){if(dr.classList.contains('on'))show(false)};
 function row(c){var g=G[c[0]],li=D.createElement('li'),sv=function(p){return '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="'+p+'" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'};li.dataset.id=c[0];
  li.innerHTML='<div><img src="'+IM+g[3]+'" alt=""><div><strong></strong><div class="qt"><button type="button" data-q="-1">'+sv('M2 7h10')+'</button><span></span><button type="button" data-q="1">'+sv('M2 7h10M7 2v10')+'</button></div></div><span class="mny"></span></div>';
  $('strong',li).textContent=g[0];var B=$$('button',li);B[0].setAttribute('aria-label','One less: '+g[0]);B[1].setAttribute('aria-label','One more: '+g[0]);
  B.forEach(function(b){b.addEventListener('click',function(){var x=cart.filter(function(k){return k[0]===c[0]})[0];if(!x)return;x[1]=Math.min(99,x[1]+ +b.dataset.q);if(x[1]<1){cart.splice(cart.indexOf(x),1);li.classList.add('no');setTimeout(function(){li.remove()},still?0:360);dr.focus({preventScroll:true})}draw()})});
  return li}
 function draw(fresh){var n=0,sum=0;cart.forEach(function(c){n+=c[1];sum+=c[1]*cost(c[0]);var li=$$('li:not(.no)',list).filter(function(l){return l.dataset.id===c[0]})[0];if(!li){li=row(c);if(!fresh){li.classList.add('no');list.appendChild(li);void li.offsetWidth;li.classList.remove('no')}else list.appendChild(li)}
   $('.qt span',li).textContent=c[1];var m=$('.mny',li);m.dataset.usd=G[c[0]][1]*c[1];m.dataset.cad=G[c[0]][2]*c[1];if(m.textContent)swap(m,fmt(+m.dataset[cad?'cad':'usd']));else m.textContent=fmt(+m.dataset[cad?'cad':'usd'])});
  $('.de',dr).hidden=!!n;co.disabled=!n;$('.rm',dr).classList.toggle('no',!n);roll(sbt,fmt(sum));sbt.setAttribute('aria-label',fmt(sum));cq.forEach(function(q){if(n)q.textContent=n;q.classList.toggle('on',n>0)});$$('.bagb').forEach(function(b){b.setAttribute('aria-label','Open the cart, '+n+(n===1?' item':' items'))});if(!fresh)mem('psp-cart',JSON.stringify(cart))}
 $$('.add').forEach(function(b){b.addEventListener('click',function(){var id=b.dataset.id,x=cart.filter(function(c){return c[0]===id})[0];if(x)x[1]=Math.min(99,x[1]+qn(b));else cart.push([id,qn(b)]);back=b;draw();sr.textContent=G[id][0]+' added to the cart';show(true)})});
 $$('.bagb').forEach(function(b){b.addEventListener('click',function(){back=b;show(true)})});$('.dx',dr).addEventListener('click',shut);sc.addEventListener('click',shut);
 co.addEventListener('click',function(){dn.textContent='This is a preview, so nothing is charged. On the finished site this button opens your secure checkout.';dn.classList.add('on')});
 /* the reminder email a shopper would get for this very cart */
 var nt=$('.note'),rm=$('.rm',dr);if(nt){var ntm=0,nclose=function(back2){nt.classList.remove('on');clearTimeout(ntm);ntm=setTimeout(function(){if(nt.open)nt.close();if(back2&&!dr.classList.contains('on'))show(true)},still?0:300)};
  rm.addEventListener('click',function(){var ul=$('ul',nt),sum=0;ul.textContent='';cart.forEach(function(c){var g=G[c[0]],v=c[1]*cost(c[0]),li=D.createElement('li'),im=D.createElement('img'),t=D.createElement('span'),b=D.createElement('b'),m=D.createElement('span');sum+=v;im.src=IM+g[3];im.alt='';b.textContent=g[0];t.appendChild(b);t.appendChild(D.createTextNode('Quantity '+c[1]));m.textContent=fmt(v);li.appendChild(im);li.appendChild(t);li.appendChild(m);ul.appendChild(li)});$('.ntot strong',nt).textContent=fmt(sum)+(cad?' CAD':' USD');clearTimeout(ntm);if(!nt.open)nt.showModal();$('.nb',nt).scrollTop=0;void nt.offsetWidth;nt.classList.add('on')});
  $('.nx',nt).addEventListener('click',function(){nclose()});$('.btn',nt).addEventListener('click',function(){nclose(true)});nt.addEventListener('click',function(e){if(e.target===nt)nclose()});nt.addEventListener('cancel',function(e){e.preventDefault();nclose()})}
 moneyw.push(function(){draw(true)});draw(true)})()}

/* 10. videos: YouTube only loads once you press play */
var vr=$('.vr'),pl=$('.play');if(vr&&pl){(function(){var A=$$('.ar button'),box=$('div',pl),tm=0;
 function ends(){A[0].disabled=vr.scrollLeft<8;A[1].disabled=vr.scrollLeft>vr.scrollWidth-vr.clientWidth-8}
 A.forEach(function(b){b.addEventListener('click',function(){vr.scrollBy({left:b.dataset.n*vr.clientWidth*.7,behavior:still?'auto':'smooth'})})});vr.addEventListener('scroll',ends,{passive:true});new ResizeObserver(ends).observe(vr);ends();
 function close(){pl.classList.remove('on');clearTimeout(tm);tm=setTimeout(function(){box.textContent='';if(pl.open)pl.close()},still?0:300)}
 $$('.vr button,.vp').forEach(function(b){b.addEventListener('click',function(){clearTimeout(tm);var f=D.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.v+'?autoplay=1&rel=0&playsinline=1';f.title=b.dataset.t||$('strong',b).textContent;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';box.textContent='';box.appendChild(f);if(!pl.open)pl.showModal();void pl.offsetWidth;pl.classList.add('on')})});
 $('button',pl).addEventListener('click',close);pl.addEventListener('click',function(e){if(e.target===pl)close()});pl.addEventListener('cancel',function(e){e.preventDefault();close()})})()}

/* his two clips: play once as they arrive, rest on the last frame, play again on request */
$$('.cv').forEach(function(c){var v=$('video',c),done=false,see=false;function go(){if(!v.src){v.src=v.dataset.src;v.muted=true}try{v.currentTime=0}catch(e){}play(v,function(){v.classList.add('off')})}
 v.addEventListener('playing',function(){v.classList.remove('off')});$('button',c).addEventListener('click',go);
 new IntersectionObserver(function(e){var o=e[e.length-1].isIntersecting;if(o&&!done&&!still){done=true;go()}else if(!o&&!v.paused)v.pause()},{threshold:.6}).observe(c)});

/* 11. Chris's chart, all the reviews, the therapy pads, the newsletter */
var ch=$('.chart');if(ch)new IntersectionObserver(function(e,o){if(e[e.length-1].isIntersecting){ch.classList.add('in');o.disconnect()}},{threshold:.35}).observe(ch);
var wm=$('.wm button');if(wm)wm.addEventListener('click',function(){var o=wm.getAttribute('aria-expanded')!=='true';wm.setAttribute('aria-expanded',o);$('#rest').classList.toggle('on',o)});
var tl=$('.tl');if(tl){(function(){var B=$$('.q>button',tl),I=$$('.tv img');B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){if(x!==b)x.setAttribute('aria-expanded',false)});I.forEach(function(m,j){m.classList.toggle('off',j!==i)})})})})()}
var sf=$('.mail form');if(sf)sf.addEventListener('submit',function(e){e.preventDefault();var p=$('p',sf),bad=null;$$('input',sf).forEach(function(i){var no=!i.value.trim()||!i.checkValidity();i.classList.toggle('bad',no);i.setAttribute('aria-invalid',no);if(no&&!bad)bad=i});p.textContent=bad?(bad.type==='email'?'Please check the email address.':'Please add your name.'):'This is a preview, so nothing was sent. On the finished site this joins your newsletter list.';p.classList.add('on');if(bad)bad.focus()});
$$('.mail input').forEach(function(i){i.addEventListener('input',function(){i.classList.remove('bad')})});

/* questions, and one button for WhatsApp, chat and the phone */
$$('.q>button').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')})});
function hub(o){if(!hw)return;hw.classList.toggle('on',o);$('.wo',hw).setAttribute('aria-expanded',o);if(!o)$('.hub p',hw).classList.remove('on')}
if(hw){var tog=function(e){e.stopPropagation();menu(false);drop2(false);hub(!hw.classList.contains('on'))},say=function(t){return function(){var p=$('.hub p',hw);p.textContent=t;p.classList.add('on')}};$('.wo',hw).addEventListener('click',tog);$$('.wab').forEach(function(b){b.addEventListener('click',tog)});
 $('.wh',hw).addEventListener('click',say('This opens a WhatsApp chat as soon as your number is added.'));$('.ch',hw).addEventListener('click',say('On the finished site your live chat opens here.'));D.addEventListener('click',function(e){if(!hw.contains(e.target))hub(false)})}
cad=mem('psp-cur')==='cad'?1:0;money(true);
/* product page: pictures, amounts, and the buy bar that follows once the button is off screen */
var pd=$('.pd');if(pd){(function(){var big=$('.pgal .big img',pd),th=$$('.pgal .th button',pd);
 th.forEach(function(b){b.addEventListener('click',function(){if(!big)return;th.forEach(function(x){x.setAttribute('aria-current',x===b)});big.classList.add('x');setTimeout(function(){big.removeAttribute('srcset');big.src=b.dataset.src;big.alt=$('img',b).alt;big.classList.remove('x')},200)})});
 var stick=$('.buybar'),btn=$('form.cart .single_add_to_cart_button',pd);if(stick&&btn){new IntersectionObserver(function(e){var x=e[e.length-1];stick.classList.toggle('on',!x.isIntersecting&&x.boundingClientRect.top<0)}).observe(btn);$('button',stick).addEventListener('click',function(){btn.click()})}
})()}
$$('.quantity').forEach(function(w){var i=$('input.qty',w);if(!i||i.type==='hidden'||$('button',w))return;[[-1,'M2 8h14v2H2z','One less'],[1,'M8 2h2v6h6v2h-6v6H8v-6H2V8h6z','One more']].forEach(function(a){var b=D.createElement('button');b.type='button';b.setAttribute('aria-label',a[2]);b.innerHTML='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="'+a[1]+'" fill="currentColor"/></svg>';b.addEventListener('click',function(){var v=(+i.value||0)+a[0],mn=i.min===''?0:+i.min,mx=i.max===''?999:+i.max;i.value=cl(v,mn,mx);i.dispatchEvent(new Event('change',{bubbles:true}))});a[0]<0?w.insertBefore(b,i):w.appendChild(b)})});

/* things that arrive, and lines that draw as you scroll */
var rv=$$('.rv');if(rv.length){var ro=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');ro.unobserve(x.target)}})},{rootMargin:'0px 0px -12% 0px'});rv.forEach(function(e){ro.observe(e)})}
var tr=$('.trace');if(tr){(function(){var p=$$('.go',tr),st=$$('.steps li',tr),raf=0;p.forEach(function(x){x.style.strokeDasharray='1';x.setAttribute('pathLength','1')});function draw(){raf=0;var b=$('.steps',tr).getBoundingClientRect(),k=still?1:cl((innerHeight*.62-b.top)/b.height,0,1);p.forEach(function(x){x.style.strokeDashoffset=1-k});tr.style.setProperty('--k',k.toFixed(4));st.forEach(function(l,i){l.classList.toggle('on',k>=i/st.length+.02||still)})}
 addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(draw)},{passive:true});addEventListener('resize',draw);draw()})()}
/* contents rail on long pages */
var rail=$('.rail');if(rail){(function(){var A=$$('a',rail),T=A.map(function(a){return D.getElementById(a.hash.slice(1))}),raf=0;function mark(){raf=0;var k=0;T.forEach(function(t,i){if(t&&t.getBoundingClientRect().top<innerHeight*.36)k=i});A.forEach(function(a,i){if(i===k)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(mark)},{passive:true});mark()})()}
/* reviews: pick what you want to read about */
var rf=$('.rfil');if(rf){(function(){var t=lens(rf),F=$$('.rgrid figure');t.all.forEach(function(b){b.addEventListener('click',function(){t.set(b);var w=b.dataset.w;F.forEach(function(f){var o=!w||new RegExp(w,'i').test(f.textContent);f.classList.toggle('gone',!o)});$('.rcount').textContent=F.filter(function(f){return !f.classList.contains('gone')}).length+' reviews'})})})()}
/* a dropdown that jumps to a size */
$$('select[data-jump]').forEach(function(s){s.addEventListener('change',function(){if(s.value)location.href=s.value})});

/* preview only: nothing is really sent or sold, and the tabs work without the store */
$$('main form').forEach(function(f){if(f.classList.contains('mail')||f.closest('.mail'))return;f.addEventListener('submit',function(e){e.preventDefault();if(f.classList.contains('cart'))return;var p=$('.pvn',f);if(!p){p=D.createElement('p');p.className='pvn';p.setAttribute('role','status');f.appendChild(p)}p.textContent='This is a preview, so nothing was sent. On the finished site this goes to you.'})});
$$('.wc-tabs-wrapper').forEach(function(w){var L=$$('.wc-tabs li',w),P=$$('.wc-tab',w);function go(n){L.forEach(function(l,i){l.classList.toggle('active',i===n);$('a',l).setAttribute('aria-selected',i===n);P[i].hidden=i!==n;P[i].style.display=i===n?'block':'none'})}L.forEach(function(l,i){$('a',l).addEventListener('click',function(e){e.preventDefault();go(i)})});go(0)});
})();
