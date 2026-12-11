// Joule demo: the cart, shared by every page (kept in this browser only; nothing is ever bought or sent).
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ASSETS = (document.querySelector('script[src*="joule-site.js"]') || {}).src?.replace(/joule-site\.js.*$/, '') || '/assets/';
  const F = [
    ['Dragon Fruit', 'dragon-fruit', '#ff2e8a'], ['Blood Orange', 'blood-orange', '#ff4a1f'], ['Pineapple Ginger', 'pineapple-ginger', '#ffae12'],
    ['Yuzu Basil', 'yuzu-basil', '#b6ec1f'], ['Honeydew Mint', 'honeydew-mint', '#2fe3a8'], ['Blueberry Lavender', 'blueberry-lavender', '#6b6dff'],
  ];
  const PACK = 34, MIX = 36, FREE = 2;
  const money = n => '$' + n.toFixed(2).replace(/\.00$/, '');
  let cart = [], sub = false;
  try { const s = JSON.parse(localStorage.getItem('joule-cart') || '{}'); cart = s.items || []; sub = !!s.sub; } catch (e) {}
  const save = () => { try { localStorage.setItem('joule-cart', JSON.stringify({ items: cart, sub })); } catch (e) {} };
  const toast = msg => { let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600); };

  // the drawer
  const el = document.createElement('div'); el.className = 'jl-cart'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="jl-cart-in" role="dialog" aria-modal="true" aria-label="Your cart">
    <div class="jl-cart-hd"><h2>Your cart</h2><button class="jl-x" aria-label="Close cart"><svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M2 2l10 10M12 2L2 12"/></svg></button></div>
    <div class="jl-cart-list"></div>
    <div class="jl-cart-ft">
      <div class="jl-sub"><span><b>Subscribe &amp; save 15%</b><small>Delivered every 4 weeks. Skip or cancel any time.</small></span><button class="jl-tg" role="switch" aria-checked="false" aria-label="Subscribe and save"></button></div>
      <div class="jl-total"><span>Total</span><span class="jl-sum">$0</span></div>
      <button class="btn jl-btn jl-checkout">Checkout</button>
    </div></div>`;
  document.body.append(el);
  const list = $('.jl-cart-list', el), tg = $('.jl-tg', el);
  const open = () => { render(); el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; setTimeout(() => $('.jl-x', el).focus(), 50); };
  const close = () => { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
  el.addEventListener('click', e => { if (e.target === el) close(); });
  $('.jl-x', el).addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape' && el.classList.contains('open')) close(); });
  tg.addEventListener('click', () => { sub = !sub; save(); render(); });
  $('.jl-checkout', el).addEventListener('click', () => { if (!cart.length) return toast('Your cart is empty.'); toast('This is a sample site, so nothing was bought.'); });

  const packs = () => cart.reduce((a, i) => a + i.qty, 0);
  const total = () => cart.reduce((a, i) => a + i.price * i.qty, 0) * (sub ? .85 : 1);
  const render = () => {
    const n = packs();
    $$('.jl-cart-n').forEach(b => { b.textContent = n; b.classList.toggle('on', n > 0); });
    tg.setAttribute('aria-checked', String(sub));
    $('.jl-sum', el).textContent = money(total());
    const left = Math.max(0, FREE - n);
    list.innerHTML = `<p class="jl-ship" style="--sp:${Math.min(1, n / FREE)}">${left ? `Add <b>${left} more pack${left > 1 ? 's' : ''}</b> for free shipping.` : '<b>Free shipping</b> is on.'}<i></i></p>` +
      (cart.length ? cart.map((it, k) => `<div class="jl-line" style="--c:${it.c}"><span class="th"><img src="${ASSETS}joule/${it.img}-front.webp" alt=""></span>
        <span><b>${it.name}</b><small>${it.sub}</small><br><span class="jl-step"><button data-k="${k}" data-d="-1" aria-label="One fewer">−</button><output>${it.qty}</output><button data-k="${k}" data-d="1" aria-label="One more">+</button></span></span>
        <span class="pr">${money(it.price * it.qty * (sub ? .85 : 1))}</span></div>`).join('') : '<p class="jl-empty">Nothing here yet. Pick a flavor.</p>');
    $$('.jl-step button', list).forEach(b => b.addEventListener('click', () => { const it = cart[+b.dataset.k]; it.qty += +b.dataset.d; if (it.qty < 1) cart.splice(+b.dataset.k, 1); save(); render(); }));
  };
  // add: a flavor's 12-pack (f = 0..5), the variety pack ('variety') or a mixed 12 (mix = counts per flavor)
  const add = (f, qty = 1, mix) => {
    let it;
    if (f === 'variety') it = { id: 'variety', name: 'Variety 12-pack', sub: 'Two of every flavor', price: MIX, img: 'dragon-fruit', c: '#ff2e8a' };
    else if (f === 'mix') it = { id: 'mix-' + mix.join(''), name: 'Your mixed 12', sub: mix.map((n, i) => n ? n + ' ' + F[i][0] : '').filter(Boolean).join(', '), price: MIX, img: F[mix.indexOf(Math.max(...mix))][1], c: F[mix.indexOf(Math.max(...mix))][2] };
    else it = { id: 'f' + f, name: F[f][0] + ' 12-pack', sub: '12 cans · 355 mL', price: PACK, img: F[f][1], c: F[f][2] };
    const ex = cart.find(i => i.id === it.id); if (ex) ex.qty += qty; else cart.push({ ...it, qty });
    save(); render();
    $$('.jl-cart-n').forEach(b => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
    toast(it.name + ' added to your cart.');
  };
  window.jlCart = { add, open, F, money };
  $$('[data-cart-open]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(); }));
  $$('[data-add]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); const v = b.dataset.add, q = b.closest('[data-qty-box]'); const qty = q ? +$('output', q).textContent || 1 : 1; add(v === 'variety' ? v : +v, qty); }));
  // quantity steppers on product cards
  $$('[data-qty-box]').forEach(q => $$('button[data-d]', q).forEach(b => b.addEventListener('click', () => { const o = $('output', q); o.textContent = Math.max(1, Math.min(20, +o.textContent + (+b.dataset.d))); })));
  render();
})();

// titles split into letters that fly in once on screen ([data-split]), and numbers that count up ([data-count])
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-split]').forEach(el => {
    let n = 0; const walk = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { f.append(' '); return; }
        const s = document.createElement('span'); s.className = 'sp-l'; s.setAttribute('aria-hidden', 'true');
        [...w].forEach(ch => { const i = document.createElement('i'); i.textContent = ch; i.style.setProperty('--n', n++); s.append(i); }); f.append(s); }); c.replaceWith(f); }
      else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c); });
    el.setAttribute('aria-label', el.textContent.trim()); walk(el);
  });
  const count = el => { const to = +el.dataset.count, dec = (el.dataset.count.split('.')[1] || '').length, t0 = performance.now(), d = 1400;
    const step = now => { const k = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = (to * e).toFixed(dec); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  const items = [...document.querySelectorAll('[data-split],[data-count]')];
  if (reduce || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('split-in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target);
    if (e.target.dataset.count) count(e.target); else e.target.classList.add('split-in'); }), { threshold: .3 });
  items.forEach(el => io.observe(el));
})();
