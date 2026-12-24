if(hw){$('.wo',hw).addEventListener('click',function(e){e.stopPropagation();menu(false);drop2(false);hub(!hw.classList.contains('on'))});D.addEventListener('click',function(e){if(!hw.contains(e.target))hub(false)})}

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
