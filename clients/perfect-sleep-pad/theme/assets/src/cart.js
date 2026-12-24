/* 8. a product with its own size list */
$$('.xr').forEach(function(x){var s=$('select',x),m=$('.mny',x),a=$('.add',x);s.addEventListener('change',function(){var g=G[s.value];if(!g)return;if(a){a.dataset.id=s.value;a.dataset.pid=g.id}swap(m,fmt(g.p))})});

/* 9. the cart drawer: the store keeps the cart, this only shows it */
var dr=$('.drawer'),sc=$('.scrim'),inert=[],back=null,shut=function(){};
if(dr&&PSP.ajax){(function(){var sr=$('.sr[role=status]',dr),busy=false;inert=$$('.util,.bar,main,footer,.wa');
 function show(o){dr.classList.toggle('on',o);sc.classList.toggle('on',o);inert.forEach(function(e){e.inert=o});if(o){menu(false);drop2(false);dr.focus({preventScroll:true})}else if(back)back.focus({preventScroll:true})}
 shut=function(){if(dr.classList.contains('on'))show(false)};
 function post(a,d){return fetch(PSP.ajax.replace('%%endpoint%%',a),{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(d||{})}).then(function(r){return r.json()})}
 function put(r){if(!r||!r.fragments)return;var h=r.fragments['div.dl'];if(h){var t=D.createElement('div');t.innerHTML=h;$('.dl',dr).replaceWith(t.firstElementChild)}count()}
 function count(){var l=$('.dl',dr),n=+l.dataset.n||0;$$('.cq').forEach(function(q){if(n)q.textContent=n;q.classList.toggle('on',n>0)});$$('.cart').forEach(function(b){b.setAttribute('aria-label','Open the cart, '+n+(n===1?' item':' items'))});$('.sbt',dr).textContent=l.dataset.sum;$('.db',dr).classList.toggle('no',!n)}
 function add(b){if(busy)return;busy=true;b.classList.add('busy');back=b;post('add_to_cart',{product_id:b.dataset.pid,quantity:1}).then(function(r){if(r.error&&r.product_url){location.href=r.product_url;return}put(r);sr.textContent='Added to your cart';show(true);if(W.jQuery)W.jQuery(D.body).trigger('added_to_cart',[r.fragments,r.cart_hash,W.jQuery(b)])}).catch(function(){location.href=G[b.dataset.id]?G[b.dataset.id].u:'/cart/'}).then(function(){busy=false;b.classList.remove('busy')})}
 D.addEventListener('click',function(e){var b=e.target.closest('.add');if(b&&b.dataset.pid){e.preventDefault();add(b);return}
  var q=e.target.closest('.drawer [data-q]');if(q&&!busy){busy=true;var li=q.closest('li'),n=Math.max(0,+$('.qt span',li).textContent+ +q.dataset.q);if(!n)li.classList.add('no');post('psp_qty',{key:li.dataset.key,qty:n}).then(put).then(function(){busy=false;dr.focus({preventScroll:true})},function(){busy=false;location.reload()})}});
 $$('.cart').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();back=b;show(true)})});$('.dx',dr).addEventListener('click',shut);sc.addEventListener('click',shut);
 count();if(/woocommerce_items_in_cart=1/.test(D.cookie)&&!+$('.dl',dr).dataset.n)post('get_refreshed_fragments').then(put)})()}
