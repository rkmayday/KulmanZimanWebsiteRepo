/* Ziman Sites, concept 2 "First Light", PHONE VERSION motion (under 768px only; it does nothing on 768px and up).
   Native scrolling only: nothing here moves the page. One passive scroll listener schedules one requestAnimationFrame that
   reads scrollY (positions are measured once, on load and resize) and writes transforms or a data attribute. Time-based moves
   (the opening, the build steps, the wallet, the finale) are CSS transitions, so they run on the compositor.
   Parts: the build scene's steps and press-and-hold, the page stepper and the wallet of passes (prices read from the live
   price cards on the page), the lineup's scroll index, the stacking rounds, the review mirror, the finale and the dock. */
(() => {
  'use strict';
  const d = document, root = d.documentElement, body = d.body;
  const M = d.getElementById('c2m');
  if (!body || !M || !body.classList.contains('c2')) return;
  const PHONE = matchMedia('(max-width:767px)');
  const RM = matchMedia('(prefers-reduced-motion:reduce)');
  const $ = (s, c = M) => c.querySelector(s), $$ = (s, c = M) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const tf = (el, s) => { if (el && el.__t !== s) { el.__t = s; el.style.transform = s; } };
  // a progress bar is only rewritten once it has moved by more than 0.002 (or reached an end), so a scroll frame usually writes nothing
  const bar1 = (el, v, fn) => { if (!el) return; const l = el.__v; if (l === undefined || Math.abs(v - l) > 0.002 || ((v === 0 || v === 1) && v !== l)) { el.__v = v; tf(el, `${fn}(${v.toFixed(4)})`); } };
  const cls = (el, c, on) => { if (el && el.__c !== on) { el.__c = on; el.classList.toggle(c, on); } };
  const buzz = () => { try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {} };
  let on = false, started = false;

  /* ---------- pictures: the build scene's strips load lazily once the page is shown ---------- */
  const hydrate = () => {
    for (const img of $$('img[data-src]')) {
      img.loading = 'lazy';
      if (img.dataset.srcset) { img.srcset = img.dataset.srcset; img.removeAttribute('data-srcset'); }
      img.src = img.dataset.src; img.removeAttribute('data-src');
    }
  };

  /* ---------- prices: always the ones on the live price cards ---------- */
  const syncPrices = () => {
    for (const card of d.querySelectorAll('.c2-pks .zh-pk')) {
      const h = card.querySelector('h3'), a = card.querySelector('.amt');
      if (!h || !a) continue;
      const num = (a.textContent.match(/[\d,]+/) || [])[0]; if (!num) continue;
      const name = h.textContent.trim(), price = '$' + num;
      for (const el of $$(`[data-c2m-price="${name}"]`)) el.textContent = price;
      if (name === 'Starter') for (const el of $$('[data-c2m-from]')) el.textContent = price;
    }
  };

  /* ---------- measured once per layout ---------- */
  let VH = innerHeight, NAV = 72, docH = 1, openEl = $('.c2m-open'), openB = 0;
  const build = $('.c2m-build'), bpin = build && $('.c2m-bpin', build), steps = build ? $$('.c2m-steps li', build) : [];
  const sbar = build && $('.c2m-sbar i', build), phone = build && $('.c2m-phone', build), wpar = $('.c2m-wpar');
  let bTop = 0, bRun = 1, bStep = -1, bIn = false, pkTop = 0, pkBot = 0;
  const stack = $$('.c2m-card'), cins = stack.map(c => $('.c2m-cin', c)), dims = stack.map(c => $('.c2m-dim', c));
  let sTop = 0, sBot = 0;
  const bar = $('.c2m-bar i'), dock = $('.c2m-dock'), dockA = dock && $('a', dock);
  let finIn = false, finTop = 1e9;
  const measure = () => {
    if (!on) return;
    VH = innerHeight;
    NAV = parseFloat(getComputedStyle(M).getPropertyValue('--nav')) || 72;
    docH = root.scrollHeight;
    const y = scrollY, top = el => el.getBoundingClientRect().top + y;
    openB = openEl ? top(openEl) + openEl.offsetHeight : 0;
    if (build) { bTop = top(build); bRun = Math.max(1, build.offsetHeight - bpin.offsetHeight); }
    const pk = $('.c2m-pk'); if (pk) { pkTop = top(pk); pkBot = pkTop + pk.offsetHeight; }
    const fe = $('.c2m-fin'); finTop = fe ? top(fe) : 1e9;
    if (stack.length) { const ol = stack[0].parentElement; sTop = top(ol); sBot = sTop + ol.offsetHeight; }
    wallet.layout();
    frame();
  };

  /* ---------- the scroll frame ---------- */
  let raf = 0;
  const frame = () => {
    raf = 0; if (!on) return;
    const y = scrollY;
    // stacking rounds: read first (two rects), write after
    let st = null;
    if (stack.length > 1 && !RM.matches && y + VH > sTop && y < sBot) {
      st = [];
      for (let i = 0; i < stack.length - 1; i++) {
        const nx = stack[i + 1].getBoundingClientRect().top, stick = NAV + 18 + (i + 1) * 14;
        st.push(clamp(1 - (nx - stick) / (VH * 0.55)));
      }
    }
    bar1(bar, clamp(y / Math.max(1, docH - VH)), 'scaleX');
    if (wpar && y < openB) tf(wpar, `translate3d(0,${(y * 0.14).toFixed(1)}px,0)`);
    if (build) {
      const p = clamp((y - bTop) / bRun), inR = y + VH > bTop && y < bTop + bRun + VH;
      if (inR || bIn) {
        bIn = inR;
        bar1(sbar, p, 'scaleY');
        const s = Math.min(4, Math.floor(p * 5.0001));
        if (s !== bStep) {
          bStep = s; build.dataset.step = s;
          steps.forEach((li, i) => li.classList.toggle('on', i === s));
          if (s < 2) build.classList.remove('c2m-apart');
        }
      }
    }
    if (st) st.forEach((t, i) => {
      tf(cins[i], t > 0 ? `scale(${(1 - 0.06 * t).toFixed(4)})` : 'none');
      if (dims[i]) { const o = (0.55 * t).toFixed(3); if (dims[i].__o !== o) { dims[i].__o = o; dims[i].style.opacity = o; } }
    });
    if (dock) {
      const show = y > openB - VH * 0.25 && !finIn && y + VH * 0.8 < finTop && !(build && y > bTop - VH * 0.4 && y < bTop + bRun + VH * 0.15) && !(y + VH * 0.7 > pkTop && y + VH * 0.3 < pkBot);
      if (dock.__on !== show) { dock.__on = show; dock.classList.toggle('on', show); dockA.tabIndex = show ? 0 : -1; dock.setAttribute('aria-hidden', show ? 'false' : 'true'); }
    }
  };
  const onScroll = () => { if (!raf && on) raf = requestAnimationFrame(frame); };

  /* ---------- build scene: press and hold the phone to pull its layers apart ---------- */
  if (phone) {
    let hold = 0;
    const end = () => { clearTimeout(hold); hold = 0; build.classList.remove('c2m-apart'); };
    phone.addEventListener('pointerdown', e => {
      if (!on || bStep < 2 || (e.pointerType === 'mouse' && e.button !== 0)) return;
      clearTimeout(hold); hold = setTimeout(() => { build.classList.add('c2m-apart'); buzz(); }, 170);
    });
    for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) phone.addEventListener(ev, end);
    phone.addEventListener('contextmenu', e => e.preventDefault());
  }

  /* ---------- packages: the page stepper and the wallet ---------- */
  const wallet = (() => {
    const W = $('.c2m-wallet'); if (!W) return { layout() {} };
    const passes = $$('.c2m-pass', W), order = ['premium', 'professional', 'starter'];
    const RANGE = { premium: [4, 7], professional: [2, 3], starter: [1, 1] };
    const odc = $('.c2m-odc'), sr = $('[data-c2m-sr]'), pbs = $$('.c2m-pb');
    let open = W.dataset.open || 'premium', n = 4, passH = 0;
    const kOf = v => (v === 1 ? 'starter' : v <= 3 ? 'professional' : 'premium');
    const nameOf = k => (k === 'premium' ? 'Premium' : k === 'professional' ? 'Professional' : 'Starter');
    const place = () => {
      const closed = order.filter(k => k !== open);
      passes.forEach(p => {
        const k = p.dataset.k, isOpen = k === open, j = closed.indexOf(k);
        const yy = isOpen ? 0 : passH + 12 + j * 70;
        p.style.setProperty('--y', yy + 'px');
        p.style.zIndex = isOpen ? 3 : 1 + j;
        p.classList.toggle('on', isOpen);
        p.style.clipPath = isOpen ? 'inset(0 0 0 0 round 22px)' : 'inset(0 0 calc(100% - 78px) 0 round 22px)';
        const b = $('.c2m-ph', p); b.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        const pd = $('.c2m-pd', p); if (isOpen) pd.removeAttribute('inert'); else pd.setAttribute('inert', '');
      });
    };
    const showN = () => {
      if (odc) odc.style.setProperty('--n', n - 1);
      const k = kOf(n);
      if (sr) sr.textContent = `${n} ${n === 1 ? 'page' : 'pages'}, ${nameOf(k)}`;
      pbs.forEach(b => { b.disabled = (+b.dataset.d < 0 && n <= 1) || (+b.dataset.d > 0 && n >= 7); });
      const dd = $(`.c2m-pass[data-k="${k}"] [data-c2m-n]`, W); if (dd) dd.textContent = String(n);
      for (const kk of order) if (kk !== k) { const o = $(`.c2m-pass[data-k="${kk}"] [data-c2m-n]`, W); if (o) { const [a, b] = RANGE[kk]; o.textContent = a === b ? String(a) : `${a}–${b}`; } }
    };
    const choose = (k, fromStepper) => {
      if (!fromStepper) { const [a, b] = RANGE[k]; if (n < a || n > b) n = a; showN(); }
      if (k === open) return;
      open = k; W.dataset.open = k;
      // the ticket prints again: snap it back up without a transition, then let it slide out
      const rc = $(`.c2m-pass[data-k="${k}"] .c2m-rc`, W);
      if (rc) { rc.style.transition = 'none'; rc.style.transform = 'translate3d(0,-102%,0)'; void rc.offsetHeight; rc.style.transition = ''; rc.style.transform = ''; }
      place();
    };
    passes.forEach(p => $('.c2m-ph', p).addEventListener('click', () => { if (p.dataset.k !== open) buzz(); choose(p.dataset.k, false); }));
    pbs.forEach(b => b.addEventListener('click', () => {
      const v = clamp(n + +b.dataset.d, 1, 7); if (v === n) return;
      n = v; buzz(); showN(); choose(kOf(n), true);
    }));
    showN();
    return {
      layout() {
        let h = 0; for (const p of passes) h = Math.max(h, p.offsetHeight);
        if (!h) return;
        passH = h; W.style.setProperty('--wall', (h + 12 + 70 + 78) + 'px');
        place();
      }
    };
  })();

  /* ---------- the lineup: the row at mid-screen lights up, its demo shows in the slot ----------
     When the index comes within a screen, all 21 thumbnails go in the slot at once (stacked, each decoded ahead), so
     scrolling the list only ever changes which one is opaque: no src swap, no decode while the finger moves. The slot follows
     a row only once it has held the middle for 90 ms, so a fast fling does not flicker through every picture. */
  const lineup = () => {
    const rows = $$('.c2m-ixa'), slot = $('.c2m-slot'), cap = $('.c2m-sn');
    if (!rows.length || !slot || !('IntersectionObserver' in window)) return;
    let cur = null, shownA = null, tm = 0, pics = null;
    const build = () => {
      if (pics) return;
      for (const im of $$('.c2m-si', slot)) slot.removeChild(im);
      const frag = d.createDocumentFragment();
      pics = rows.map(a => {
        const im = d.createElement('img'); im.className = 'c2m-si'; im.alt = ''; im.decoding = 'async'; im.width = 360; im.height = 613; im.src = a.dataset.th;
        if (im.decode) im.decode().catch(() => {});
        frag.appendChild(im); return im;
      });
      slot.insertBefore(frag, slot.firstChild);
    };
    const show = a => {
      if (a === shownA) return;
      build();
      const k = rows.indexOf(a), was = shownA ? rows.indexOf(shownA) : -1;
      shownA = a;
      if (was >= 0) pics[was].classList.toggle('on', false);
      pics[k].classList.toggle('on', true);
      if (cap) { const t = a.querySelector('b').textContent; if (cap.firstChild) cap.firstChild.data = t; else cap.textContent = t; }
    };
    const set = (a, now) => {
      if (a === cur) return;
      if (cur) cur.classList.toggle('on', false);
      cur = a; a.classList.toggle('on', true);
      clearTimeout(tm);
      if (now) show(a); else tm = setTimeout(() => show(cur), 90);
    };
    const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) set(e.target); }, { rootMargin: '-46% 0px -46% 0px' });
    rows.forEach(r => io.observe(r));
    // a screen before the index arrives every thumbnail is fetched and decoded and the first demo is in the slot, so it is never empty
    const ix = $('.c2m-ix');
    if (ix) { const io2 = new IntersectionObserver(es => { if (es[0].isIntersecting) { build(); if (!cur) set(rows[0], true); io2.disconnect(); } }, { rootMargin: '0px 0px 100% 0px' }); io2.observe(ix); }
  };

  /* ---------- review: mirror the live reviews (the shared script fills the first list on the page) ---------- */
  const reviews = () => {
    const src = d.querySelector('.c2-rev .c2-rvw'), dst = $('[data-c2m-rv]');
    if (!src || !dst) return;
    const copy = () => {
      const a = src.querySelector('.rv-score'), b = src.querySelector('[data-reviews]');
      const a2 = dst.querySelector('.rv-score'), b2 = dst.querySelector('[data-reviews]');
      if (a && a2) a2.innerHTML = a.innerHTML; if (b && b2) b2.innerHTML = b.innerHTML;
    };
    const L = src.querySelector('[data-reviews]');
    if (L && 'MutationObserver' in window) new MutationObserver(copy).observe(L, { childList: true });
  };

  /* ---------- one-shot arrivals: review stars, the finale's aperture; the dock hides at the finale ---------- */
  const arrivals = () => {
    if (!('IntersectionObserver' in window)) { $$('.c2m-fin').forEach(f => f.classList.add('c2m-in')); return; }
    const rev = $('.c2m-rev'), fin = $('.c2m-fin');
    if (rev && !RM.matches) {
      if (rev.getBoundingClientRect().top > innerHeight) {
        rev.classList.add('c2m-wait');
        const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { rev.classList.remove('c2m-wait'); io.disconnect(); } }, { threshold: 0.3 });
        io.observe(rev);
      }
    }
    if (fin) {
      const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { fin.classList.add('c2m-in'); io.disconnect(); } }, { threshold: 0.35 });
      io.observe(fin);
      const io3 = new IntersectionObserver(es => { finIn = es[0].isIntersecting; onScroll(); }, { rootMargin: '0px 0px -20% 0px' });
      io3.observe(fin);
    }
  };

  /* ---------- wiring ---------- */
  let mq = 0;
  const remeasure = () => { if (on && !mq) mq = requestAnimationFrame(() => { mq = 0; measure(); }); };
  const start = () => {
    if (started) { on = PHONE.matches; if (on) remeasure(); return; }
    on = PHONE.matches; if (!on) return;
    started = true;
    hydrate(); syncPrices(); lineup(); reviews(); arrivals();
    if (build) { build.dataset.step = '0'; bStep = 0; steps[0] && steps[0].classList.add('on'); }
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', remeasure);
    addEventListener('load', remeasure);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(remeasure);
    if ('ResizeObserver' in window) { let lastH = 0; new ResizeObserver(() => { const h = body.scrollHeight; if (h !== lastH) { lastH = h; remeasure(); } }).observe(body); }
    measure();
  };
  const onShown = () => start();
  addEventListener('zs:shown', onShown);
  if (!root.classList.contains('loading')) setTimeout(onShown, 0);
  const onMq = () => { if (PHONE.matches) start(); else on = false; };
  if (PHONE.addEventListener) PHONE.addEventListener('change', onMq); else if (PHONE.addListener) PHONE.addListener(onMq);
})();
