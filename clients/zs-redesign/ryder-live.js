
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* 3. flip the card */
  var f=document.getElementById('flip'),b=document.getElementById('flip-btn');
  function flip(){var on=!f.classList.contains('on');f.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'Show photo':'Flip card';
    f.querySelector('.rzf-back').setAttribute('aria-hidden',!on);f.querySelectorAll('.rzf-back a').forEach(function(a){a.tabIndex=on?0:-1})}
  b.addEventListener('click',flip);f.querySelector('.rzf-front').addEventListener('click',flip);
  /* 2. the signature writes itself the first time it comes into view */
  var sg=document.querySelector('.rz-sign');
  if(sg){if(reduce)sg.classList.add('done');else new IntersectionObserver(function(e,o){if(e[0].isIntersecting){sg.classList.add('go');o.disconnect()}},{threshold:.6}).observe(sg)}
  /* 1. the timeline line fills as you scroll and each step lights up as the line reaches it */
  var tl=document.getElementById('timeline'),its=[].slice.call(tl.querySelectorAll('.tl-item'));
  function fill(){var r=tl.getBoundingClientRect(),mid=innerHeight*.62,p=Math.max(0,Math.min(1,(mid-r.top)/r.height));tl.style.setProperty('--tl',p.toFixed(4));
    its.forEach(function(it){var d=it.querySelector('.tl-dot').getBoundingClientRect();it.classList.toggle('lit',d.top<mid)})}
  if(reduce){tl.style.setProperty('--tl',1);its.forEach(function(i){i.classList.add('lit')})}else{addEventListener('scroll',function(){requestAnimationFrame(fill)},{passive:true});addEventListener('resize',fill);fill()}
})();
