(function(){
'use strict';
var D=document,W=window,R=D.documentElement,$=function(s,r){return (r||D).querySelector(s)},$$=function(s,r){return [].slice.call((r||D).querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=matchMedia('(min-width:821px)');
var VIDEO='https://www.perfectsleeppad.com/wp-content/uploads/2024/03/Perfectsleeppad-Banner-Video.mp4';
var cl=function(v,a,b){return v<a?a:v>b?b:v};
/* bar */
var bar=$('.bar'),burger=$('.burger');
addEventListener('scroll',function(){R.classList.toggle('small',scrollY>60)},{passive:true});R.classList.toggle('small',scrollY>60);
function menu(o){R.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)}
burger&&burger.addEventListener('click',function(){menu(!R.classList.contains('open'))});
$$('.sheet a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape'){menu(false);$('.wa')&&$('.wa').classList.remove('on')}});
/* runs f(true/false) as an element comes near / leaves the screen */
function near(el,f,m){if(!el)return;new IntersectionObserver(function(e){f(e[e.length-1].isIntersecting)},{rootMargin:m||'0px'}).observe(el)}
function film(v){v.muted=true;v.playsInline=true;if(!v.src)v.src=VIDEO;return v}
function play(v,no){var p=v.play();if(p&&p.catch)p.catch(no||function(){})}

/* 1. the film, with its four moments as chapters */
var hero=$('.hero');if(hero){(function(){
 var v=film($('video',hero)),C=$$('.reel [data-at]',hero),at=C.map(function(b){return +b.dataset.at}),bars=C.map(function(b){return $('b',b)}),pp=$('.pp',hero),held=still,seen=true,raf=0;
 function end(i){return i<at.length-1?at[i+1]:(v.duration||13)}
 function draw(){raf=0;var t=v.currentTime;bars.forEach(function(b,i){b.style.transform='scaleX('+cl((t-at[i])/(end(i)-at[i]),0,1).toFixed(3)+')'});if(!v.paused)raf=requestAnimationFrame(draw)}
 function kick(){if(!raf)raf=requestAnimationFrame(draw)}
 function state(){hero.classList.toggle('stopped',v.paused);pp.setAttribute('aria-label',v.paused?'Play the video':'Pause the video');kick()}
 function sync(){if(seen&&!held&&!D.hidden)play(v,state);else v.pause()}
 v.loop=true;['play','pause','seeked'].forEach(function(e){v.addEventListener(e,state)});
 C.forEach(function(b,i){b.addEventListener('click',function(){v.currentTime=at[i]+.05;held=false;sync()})});
 pp.addEventListener('click',function(){held=!v.paused;sync()});
 near(hero,function(o){seen=o;sync()});D.addEventListener('visibilitychange',sync);state();
})()}

/* plays one moment of the film, rests on its last frame, then goes back to the start of it behind a still */
function moment(v,a,b){var tm=0,on=false,A=a,B=b,job=0;
 function start(){var j=++job;clearTimeout(tm);v.pause();v.classList.add('off');if(still)return;
  tm=setTimeout(function(){if(j!==job||!on)return;
   var jump=function(){v.removeEventListener('loadedmetadata',jump);if(j!==job)return;var go=function(){v.removeEventListener('seeked',go);if(j!==job||!on)return;v.classList.remove('off');play(v,function(){v.classList.add('off')})};v.addEventListener('seeked',go);v.currentTime=A};
   if(v.readyState>0)jump();else v.addEventListener('loadedmetadata',jump)},450)}
 v.addEventListener('timeupdate',function(){if(v.currentTime>=B&&!v.paused){v.pause();clearTimeout(tm);tm=setTimeout(function(){if(on)start()},1800)}});
 return{show:function(o){if(o===on)return;on=o;if(o){if(!v.src){v.preload='auto';film(v);v.load()}start()}else{job++;clearTimeout(tm);v.pause()}},set:function(a2,b2){if(a2===A)return;A=a2;B=b2;if(on)start()}}}

/* 2. how it works */
var how=$('.how .cols');if(how){(function(){var L=$$('.steps li',how),I=$$('.frame img',how),m=moment($('video',how),+L[0].dataset.a,+L[0].dataset.b),cur=0;
 near(how,m.show,'0px');
 L.forEach(function(li,i){new IntersectionObserver(function(e){if(e[e.length-1].isIntersecting&&cur!==i){cur=i;I.forEach(function(x,j){x.classList.toggle('off',j!==i)});m.set(+li.dataset.a,+li.dataset.b)}},{rootMargin:wide.matches?'-50% 0px -49% 0px':'-66% 0px -33% 0px'}).observe(li)});
})()}
var bye=$('.bye');if(bye){var bm=moment($('video',bye),9.75,12.85);near(bye,bm.show)}

/* temperatures: one unit setting for the whole page */
var celsius=false,watch=[];
function deg(f){return (celsius?Math.round((f-32)*5/9):Math.round(f))+'\u00b0'}
function units(){$$('[data-f]').forEach(function(e){e.textContent=deg(+e.dataset.f)});watch.forEach(function(f){f()})}
var S=[[0,20,112,200],[.3,91,185,234],[.5,226,230,233],[.74,243,154,74],[1,217,61,32]];
function rgb(x){for(var i=1;i<S.length;i++)if(x<=S[i][0]){var a=S[i-1],b=S[i],k=(x-a[0])/(b[0]-a[0]);return[1,2,3].map(function(j){return a[j]+(b[j]-a[j])*k})}return S[4].slice(1)}
var set=[62,96];
var F=[[55,'As cold as it goes'],[60,'As cool as a wine cellar'],[69,'Cool sheets'],[80,'About room temperature'],[92,'Gently warm'],[104,'Warm as a bath'],[117,'Hot, for the coldest nights'],[119,'As hot as it goes']];
function feel(t){for(var i=0;i<F.length;i++)if(t<=F[i][0])return F[i][1]}

/* 3. set your side of the bed */
var bed=$('.bed');if(bed){(function(){
 var U=$('.unit',bed);$$('button',U).forEach(function(b){b.addEventListener('click',function(){celsius=b.dataset.u==='c';U.classList.toggle('c',celsius);$$('button',U).forEach(function(x){x.setAttribute('aria-pressed',x===b)});units()})});
 var sides=$$('.side',bed).map(function(el,i){var o={n:$('.num',el),r:$('input',el),w:$('.feel',el),last:feel(set[i]),tm:0};o.r.value=set[i];
  o.r.addEventListener('input',function(){put(i,+o.r.value)});$$('.dial button',el).forEach(function(b){b.addEventListener('click',function(){put(i,cl(set[i]+ +b.dataset.d,55,118))})});return o});
 function put(i,t){set[i]=t;show(i);wake();paint()}
 function show(i){var o=sides[i],t=set[i],w=feel(t);o.r.value=t;o.n.textContent=deg(t);o.r.setAttribute('aria-valuetext',deg(t)+(celsius?'C, ':'F, ')+w);
  if(w!==o.last){o.last=w;clearTimeout(o.tm);o.w.classList.add('x');o.tm=setTimeout(function(){o.w.textContent=o.last;o.w.classList.remove('x')},160)}}
 watch.push(function(){show(0);show(1)});
 /* the pad: a white quilt with water running through its tubes, colored by each side's temperature */
 var cv=$('canvas',bed),gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'}),cur=[.5,.5],raf=0,seen=false,t0=0,T=0,u={};
 function wake(){if(gl&&seen&&!raf)raf=requestAnimationFrame(frame)}
 if(!gl){cv.remove();return}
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
 function sh(ty,src){var s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return s}
 var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){cv.remove();return}
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);
 ['r','t','a','b','ph'].forEach(function(n){u[n]=gl.getUniformLocation(pr,n)});
 function size(){var d=Math.min(W.devicePixelRatio||1,wide.matches?1.5:1.6),w=Math.round(bed.clientWidth*d),h=Math.round(bed.clientHeight*d),m=Math.sqrt(2600000/(w*h));if(m<1){w=Math.round(w*m);h=Math.round(h*m)}if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}wake()}
 function frame(n){raf=0;var dt=Math.min(.05,(n-t0)/1000||.016);t0=n;T+=dt;var moving=false;[0,1].forEach(function(i){var g=(set[i]-55)/63,e=g-cur[i];if(Math.abs(e)>.0015){cur[i]+=e*(1-Math.exp(-dt*4.5));moving=true}else cur[i]=g});
  gl.uniform2f(u.r,cv.width,cv.height);gl.uniform1f(u.t,still?8:T);gl.uniform1f(u.a,cur[0]);gl.uniform1f(u.b,cur[1]);gl.uniform1f(u.ph,wide.matches?0:1);gl.drawArrays(gl.TRIANGLES,0,3);if(seen&&(!still||moving))raf=requestAnimationFrame(frame)}
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();cv.style.display='none'});
 new ResizeObserver(size).observe(bed);near(bed,function(o){seen=o;if(o)wake();else if(raf){cancelAnimationFrame(raf);raf=0}},'80px');size();
})()}

/* 4. 55 to 118 as you scroll */
var rg=$('.range');if(rg){(function(){var n=$('.big .num',rg),c=$('.cold',rg),h=$('.hot',rg),top=0,len=1,q=0,seen=false,last='';
 function m(){var b=rg.getBoundingClientRect();top=b.top+scrollY;len=Math.max(1,b.height-innerHeight);draw()}
 function draw(){q=0;var p=cl((scrollY-top)/len,0,1),t=cl((p-.04)/.9,0,1);var s=deg(55+63*t);if(s!==last){last=s;n.textContent=s}c.style.opacity=cl(1-t*2.1,0,1).toFixed(3);h.style.opacity=cl((t-.5)*2.1,0,1).toFixed(3)}
 addEventListener('scroll',function(){if(seen&&!q)q=requestAnimationFrame(draw)},{passive:true});near(rg,function(o){seen=o;draw()},'200px');new ResizeObserver(m).observe(D.body);watch.push(function(){last='';draw()});m()})()}

/* 5. sizes (his live prices and measurements) */
var P={twin:['Twin','75 \u00d7 38 in',75,38,1,660,'perfect-sleep-pad-twin'],xl:['Twin XL','80 \u00d7 38 in',80,38,1,700,'perfect-sleep-pad-twin-xl'],dbl:['Double','75 \u00d7 53 in',75,53,1,860,'perfect-sleep-pad-double'],queen:['Queen','80 \u00d7 60 in',80,60,2,1200,'perfect-sleep-pad-queen'],king:['King','80 \u00d7 76 in',80,76,2,1500,'perfect-sleep-pad-king']},now='queen',paint=function(){};
var pk=$('.pick');if(pk){(function(){var mat=$('.mat div',pk),z=$$('s',mat);
 paint=function(){z.forEach(function(e,i){e.style.backgroundColor='rgb('+rgb((set[i]-55)/63).map(Math.round)+')'});var o=P[now];$('.plan p',pk).textContent=o[4]>1?'Two zones, colored by the temperatures you set above.':'One zone, colored by the left side you set above.'};
 function pick(k){now=k;var o=P[k];$$('.sizes button',pk).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});mat.style.width=o[3]/76*100+'%';mat.style.height=o[2]/80*100+'%';mat.classList.toggle('one',o[4]<2);
  $('.shots .d',pk).classList.toggle('off',o[4]<2);$('.shots .s',pk).classList.toggle('off',o[4]>1);$('.pr',pk).textContent='$'+o[5].toLocaleString('en-US');$('.dm',pk).textContent=o[1];
  $('.zn',pk).textContent=o[4]>1?'Two zones, one for each side of the bed':'One zone, one temperature across the bed';$('.bx',pk).textContent=o[4]>1?'Pad with two controls, so each of you sets your own side':'Pad, control unit, extension tube and remote';var a=$('.go',pk);a.textContent='Shop the '+o[0];a.href='https://www.perfectsleeppad.com/'+o[6]+'/';paint()}
 $$('.sizes button',pk).forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.k)})});pick(now)})()}

/* questions, WhatsApp */
$$('.q button').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')})});
var wa=$('.wa');if(wa){$('button',wa).addEventListener('click',function(e){e.stopPropagation();wa.classList.toggle('on')});D.addEventListener('click',function(){wa.classList.remove('on')})}
})();
