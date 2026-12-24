/* money: prices come from the store, in the currency it is showing */
var G=PSP.goods||{},moneyw=[];
function fmt(n){return '$'+n.toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})}
function cost(id){return G[id]?G[id].p:0}
$$('.tabs.cur').map(lens).forEach(function(c){c.all.forEach(function(b){b.addEventListener('click',function(){if(b.getAttribute('aria-pressed')==='true')return;c.set(b);var u=new URL(location.href);u.searchParams.set('wmc-currency',b.dataset.cur);location.href=u})})});
function swap(e,t){if(!e||e.textContent===t)return;clearTimeout(e._t);e.classList.add('x');e._t=setTimeout(function(){e.textContent=t;e.classList.remove('x')},160)}
