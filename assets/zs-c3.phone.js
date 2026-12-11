/* Ziman Sites, concept 3 "DNA": the PHONE layer (Dec 10, Ryder: "unless there is dna on the background on mobile view it
   looks extremely basic"). On phones the live helix only shows in the hero, the "unique" interlude and the ending, so
   every other section gets its own motion and things to touch, in the same porcelain white + navy world:
   - a thin porcelain strand (2D canvas drawn once into an image, never WebGL) opens each section, growing in as it arrives;
   - the two statements light up word by word; headings rise out of a mask; small labels decode;
   - Our work is a dealt deck: the next demos fan out behind the front one, swipe through, a strand shows how far;
   - How it works runs down one sticky strand that zips together, one rung at a time, lighting each step;
   - the packages stack as you scroll (each one slides over the last), prices roll in, a porcelain sheen crosses each;
   - the Care Plan is a ticket with a stamp; the guarantees check in one by one;
   - reviews: the 5.0 rolls in, the stars pop, the (real) review card deals in;
   - footer: a strand you can spin with a finger, the links rise, a porcelain ZS rises at the very bottom.
   Phones only (max-width 767px): nothing here runs or shows on a computer. Reduced motion: only still strands, no motion.
   Performance: one rAF loop fed by passive scroll events; layout is measured only on load and resize (ResizeObserver),
   never in the frame; the frame writes transforms and opacity only. Separate file so the helix team's zs-c3.js stays theirs. */
(() => {
  'use strict';
  const D = document, html = D.documentElement, body = D.body;
  if (!body || !body.classList.contains('c3') || !window.matchMedia) return;
  const PH = matchMedia('(max-width: 767px)');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
  const ease = t => 1 - Math.pow(1 - t, 3);
  const offTop = e => { let t = 0; while (e) { t += e.offsetTop; e = e.offsetParent; } return t; };
  const mk = (tag, cls, htmlStr) => { const e = D.createElement(tag); if (cls) e.className = cls; if (htmlStr) e.innerHTML = htmlStr; return e; };
  const TAU = Math.PI * 2;

  /* ---------------- the porcelain strand: a small 2D double helix (sprite beads, two-tone tubes, navy rungs) ---------------- */
  const sprite = (c0, c1, c2, c3) => {
    const c = D.createElement('canvas'), s = 64; c.width = c.height = s;
    const g = c.getContext('2d'), r = g.createRadialGradient(s * .36, s * .3, s * .03, s * .5, s * .5, s * .5);
    r.addColorStop(0, c0); r.addColorStop(.38, c1); r.addColorStop(.8, c2); r.addColorStop(1, c3);
    g.fillStyle = r; g.beginPath(); g.arc(s / 2, s / 2, s / 2 - .5, 0, TAU); g.fill(); return c;
  };
  let BEAD, NODE;
  function Strand(el, o) {
    // el is a <canvas> (a strand redrawn as you swipe) or an <img> (a strand drawn once per size): an <img> is painted
    // with the page, while every live canvas becomes its own GPU layer and makes whatever is painted over it one too
    const IMG = el.tagName === 'IMG', cv = IMG ? D.createElement('canvas') : el;
    const g = cv.getContext('2d', IMG ? { willReadFrequently: true } : undefined) || cv.getContext('2d');
    let W = 0, H = 0, dpr = 1, last = '', url = '';
    if (IMG) { el.alt = ''; el.decoding = 'async'; el.draggable = false; }
    this.size = () => {
      const w = el.clientWidth, h = el.clientHeight, d = Math.min(2, devicePixelRatio || 1);
      if (w === W && h === H && d === dpr) return; W = w; H = h; dpr = d;
      cv.width = Math.max(1, Math.round(W * dpr)); cv.height = Math.max(1, Math.round(H * dpr)); last = '';
    };
    const pub = () => { if (IMG && cv.toBlob) cv.toBlob(b => { if (!b) return; const old = url; url = URL.createObjectURL(b); el.src = url; if (old) setTimeout(() => URL.revokeObjectURL(old), 2000); }); };
    this.L = () => o.axis === 'h' ? W : H;
    // u0: where this canvas starts along the strand (px); ph: extra twist (radians); zip(u) 0..1; marks [{u, on}]
    this.draw = (u0, ph, zip, marks) => {
      if (!W || !H) return;
      const key = (u0 | 0) + ':' + ph.toFixed(3) + ':' + (o.key ? o.key() : '');
      if (key === last) return; last = key;
      const V = o.axis !== 'h', L = V ? H : W, C = (V ? W : H) / 2, A = o.amp, P = o.pitch, step = 4, SP = o.spread == null ? .7 : o.spread;
      const X = (u, v) => V ? C + v : u, Y = (u, v) => V ? u : C + v;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      g.lineCap = 'round'; g.lineJoin = 'round';
      const pb = new Path2D(), pf = new Path2D();    // back and front tube segments
      const beadsB = [], beadsF = [];
      for (let s = 0; s < 2; s++) {
        const sg = s ? -1 : 1;
        let pu = -1, pv = 0, pz = 0;
        for (let u = -step; u <= L + step; u += step) {
          const U = u0 + u, a = ph + U / P * TAU, z = zip ? zip(U) : 1, amp = A * (1 + SP * (1 - z));
          const v = sg * amp * Math.sin(a), zz = sg * Math.cos(a);
          if (pu > -1e8 && u > -step) { const p = (zz + pz) < 0 ? pb : pf; p.moveTo(X(pu, pv), Y(pu, pv)); p.lineTo(X(u, v), Y(u, v)); }
          pu = u; pv = v; pz = zz;
        }
      }
      // rungs: fixed to the strand (so they travel with the page), drawn half from each side as the zip closes
      const R = o.rung, rr = new Path2D();
      for (let U = Math.ceil(u0 / R) * R; U <= u0 + L; U += R) {
        const u = U - u0, a = ph + U / P * TAU, z = zip ? zip(U) : 1, amp = A * (1 + SP * (1 - z));
        const v = amp * Math.sin(a), zz = Math.cos(a);
        (zz < 0 ? beadsB : beadsF).push(X(u, v), Y(u, v), zz);
        (-zz < 0 ? beadsB : beadsF).push(X(u, -v), Y(u, -v), -zz);
        if (z > .02 && Math.abs(v) > 1.2) {
          const k = z * .5;   // each half reaches the middle at z = 1
          rr.moveTo(X(u, v), Y(u, v)); rr.lineTo(X(u, v - 2 * v * k), Y(u, v - 2 * v * k));
          rr.moveTo(X(u, -v), Y(u, -v)); rr.lineTo(X(u, -v + 2 * v * k), Y(u, -v + 2 * v * k));
        }
      }
      const T = o.tube, B = o.bead;
      const beads = (arr, sh) => { for (let i = 0; i < arr.length; i += 3) { const r = B * (.86 + .14 * arr[i + 2]); g.drawImage(BEAD, arr[i] - r, arr[i + 1] - r, r * 2, r * 2); } };
      g.strokeStyle = '#a3a9ba'; g.lineWidth = T * .86; g.stroke(pb);
      g.strokeStyle = '#e6e8ee'; g.lineWidth = T * .5; g.stroke(pb);
      beads(beadsB);
      g.strokeStyle = 'rgba(10, 20, 51, .62)'; g.lineWidth = o.rw || 1.4; g.stroke(rr);
      g.strokeStyle = '#7d869f'; g.lineWidth = T; g.stroke(pf);
      g.strokeStyle = '#ffffff'; g.lineWidth = T * .6; g.stroke(pf);
      beads(beadsF);
      if (marks) for (const m of marks) {
        const u = m.u - u0; if (u < -20 || u > L + 20) continue;
        const x = X(u, 0), y = Y(u, 0), r = 7.5;
        g.beginPath(); g.arc(x, y, r + 3, 0, TAU); g.fillStyle = 'rgba(221, 221, 222, .9)'; g.fill();
        if (m.on) { g.drawImage(NODE, x - r, y - r, r * 2, r * 2); g.beginPath(); g.arc(x, y, 2.2, 0, TAU); g.fillStyle = '#fff'; g.fill(); }
        else { g.beginPath(); g.arc(x, y, r - .75, 0, TAU); g.fillStyle = '#f4f5f8'; g.fill(); g.lineWidth = 1.5; g.strokeStyle = 'rgba(10, 20, 51, .35)'; g.stroke(); }
      }
      // soft ends: the strand fades in and out at the canvas's ends
      if (o.fade) {
        const f = o.fade, gr = V ? g.createLinearGradient(0, 0, 0, H) : g.createLinearGradient(0, 0, W, 0);
        gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(cl(f / L, 0, .5), '#000'); gr.addColorStop(1 - cl(f / L, 0, .5), '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.globalCompositeOperation = 'destination-in'; g.fillStyle = gr; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
      }
      pub();
    };
  }

  /* ---------------- helpers: word splitting, masked headings, decoding labels, rolling numbers ---------------- */
  const splitWords = (el, cls) => {
    const out = [];
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = D.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) f.appendChild(D.createTextNode(p));
          else { const s = mk('span', cls); s.textContent = p; f.appendChild(s); out.push(s); }
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && c.tagName !== 'A') walk(c);
      else if (c.nodeType === 1) { c.classList.add(cls); out.push(c); }
    });
    walk(el); return out;
  };
  const maskWords = h => {
    let i = 0;
    [...h.childNodes].forEach(c => {
      const wrap = node => { const m = mk('span', 'c3m-m'), mi = mk('span', 'c3m-mi'); mi.style.setProperty('--i', i++); mi.appendChild(node); m.appendChild(mi); return m; };
      if (c.nodeType === 3) {
        const f = D.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; f.appendChild(/^\s+$/.test(p) ? D.createTextNode(p) : wrap(D.createTextNode(p))); });
        c.replaceWith(f);
      } else if (c.nodeType === 1) { const ph = D.createTextNode(''); c.replaceWith(ph); ph.replaceWith(wrap(c)); }
    });
  };
  const GLY = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789';
  const decode = el => {
    if (el.__dec) return; el.__dec = 1;
    const txt = el.textContent, n = txt.length, t0 = performance.now(), dur = 520 + n * 14;
    if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', txt);
    let lt = 0;
    const tick = now => {
      if (now - lt < 45 && now - t0 < dur) { requestAnimationFrame(tick); return; }
      lt = now;
      const k = cl((now - t0) / dur), rev = Math.floor(ease(k) * n);
      let s = '';
      for (let i = 0; i < n; i++) { const ch = txt[i]; s += (i < rev || /[\s·/.,]/.test(ch)) ? ch : GLY[(Math.random() * GLY.length) | 0]; }
      el.textContent = k < 1 ? s : txt;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  // a number that rolls into place, every digit counting up from 0 (one moving strip per number, transforms only).
  // The real number stays for screen readers.
  const odometer = (host, textNode, delay) => {
    const val = textNode.textContent.trim(); if (!val) return null;
    const box = mk('span', 'c3m-od'), sr = mk('span', 'c3m-sr'); sr.textContent = val;
    const vis = mk('span', 'c3m-odv'), dg = mk('span', 'c3m-dg'), sz = mk('span', 'c3m-sz'), st = mk('span', 'c3m-st');
    vis.setAttribute('aria-hidden', 'true'); sz.textContent = val;
    const N = 10; let s = '';
    for (let k = 0; k <= N; k++) s += '<i>' + val.replace(/\d/g, d => Math.round(k * d / N)) + '</i>';
    st.innerHTML = s; st.style.setProperty('--to', (-100 * N / (N + 1)).toFixed(4) + '%'); st.style.setProperty('--d', delay + 's');
    dg.append(sz, st); vis.appendChild(dg); box.append(vis, sr); textNode.replaceWith(box); return box;
  };

  // the finger tilt's transform, written only when it changes (the price cards' stack pose uses scale/rotate, which compose with it)
  const setTf = el => { const v = el.__tl || ''; if (v !== el.__tf) { el.__tf = v; el.style.transform = v; } };
  let tiltBind = null;
  // the porcelain sheen plays once; when it ends the class goes, so its light layer is dropped again
  const shine = el => {
    if (!el.__shn) { el.__shn = 1; el.addEventListener('animationend', e => { if (e.animationName === 'c3m-sheen' && e.target.classList.contains('c3m-glare')) el.classList.remove('c3m-shine'); }); }
    el.classList.add('c3m-shine');
  };

  /* ---------------- the loop ---------------- */
  let Y = scrollY, VH = innerHeight, raf = 0, on = false;
  const PROF = /[?&]c3mprof/.test(location.search) ? (window.__c3mProf = Object.assign([], { skip: ((location.search.match(/c3mprof=([\d,]+)/) || [])[1] || '').split(',').filter(Boolean).map(Number) })) : null;   // ?c3mprof: time spent per part (testing only)
  const mods = [];
  const frame = () => {
    raf = 0; if (!on) return; Y = scrollY;
    let more = false;
    if (PROF) { for (let i = 0; i < mods.length; i++) { const m = mods[i]; if (!m.f || PROF.skip.includes(i)) continue; const t0 = performance.now(); if (m.f(Y, VH)) more = true; PROF[i] = (PROF[i] || 0) + performance.now() - t0; } }
    else for (const m of mods) if (m.f && m.f(Y, VH)) more = true;
    if (more) queue();
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(frame); };
  let mraf = 0;
  const measure = () => { mraf = 0; if (!on) return; if (PROF) PROF.measures = (PROF.measures || 0) + 1; VH = innerHeight; for (const m of mods) m.m && m.m(); Y = scrollY; frame(); };
  const remeasure = () => { if (!mraf) mraf = requestAnimationFrame(measure); };

  // one IntersectionObserver for everything that plays once when it comes into view
  const ioCbs = new Map();
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const cb = ioCbs.get(e.target); io.unobserve(e.target); ioCbs.delete(e.target);
    e.target.classList.add('c3m-in'); if (cb) cb(e.target);
  }), { rootMargin: '0px 0px -14% 0px' }) : null;
  const whenIn = (el, cb) => { if (!el) return; if (!io || RM) { el.classList.add('c3m-in'); cb && cb(el); return; } ioCbs.set(el, cb); io.observe(el); };

  /* ---------------- build (once, on the first phone-sized view) ---------------- */
  let built = false;
  function build() {
    built = true;
    BEAD = sprite('#ffffff', '#f3f4f8', '#c4c9d6', '#7f88a2');
    NODE = sprite('#5d6fa8', '#1d2d63', '#0a1433', '#050a1c');
    const main = $('.c3-main'); if (!main) return;
    const strands = [];   // every canvas strand, for sizing

    // ---- connectors: a short porcelain strand that opens a section, zipping itself together as it scrolls up ----
    // drawn once (into an image); when it comes into view it grows down from its top and fades in, one short CSS
    // transition on the compositor: no work at all while the page scrolls, and a part-grown strand is always the same
    // helix, never another shape
    const conn = (parent, before, cls) => {
      const w = mk('div', 'c3m-x c3m-con' + (cls ? ' ' + cls : '')); w.setAttribute('aria-hidden', 'true');
      const inner = mk('i'), cv = mk('img'); inner.appendChild(cv); w.appendChild(inner); parent.insertBefore(w, before || null);
      const st = new Strand(cv, { axis: 'v', amp: 11, pitch: 78, rung: 10, tube: 4.4, bead: 2.9, fade: 16 });
      strands.push(st);
      mods.push({ m() { st.size(); st.draw(0, .6, null); } });
      whenIn(w);
    };
    const state = $('.c3-state'); if (state) conn(state, state.firstChild, 'c3m-con-top');
    ['.c3-work', '.c3-price', '.c3-rvw'].forEach(s => { const hd = $(s + ' > .c3-head'); if (hd) conn(hd, hd.firstChild); });

    if (RM) { footer(true); return strands; }

    // ---- headings rise out of a mask, labels decode, sub-lines fade up ----
    $$('.c3-work .c3-h2, .c3-how .c3-h2, .c3-price .c3-h2, .c3-rvw .c3-h2').forEach(h => { maskWords(h); whenIn(h); });
    $$('.c3-head .c3-lab').forEach(l => whenIn(l, decode));
    $$('.c3-head .c3-sub, .c3-more').forEach(p => whenIn(p));

    // ---- statements: words light up as you scroll past ----
    $$('.c3-state .c3-say').forEach(p => {
      const ws = splitWords(p, 'c3m-wd'); let top = 0, h = 0; const n = ws.length, last = new Array(n).fill(-1);
      mods.push({
        m() { top = offTop(p); h = p.offsetHeight; },
        f(y, vh) {
          const t = top - y; if (t > vh + 20 || t + h < -20) return;
          const k = cl((vh * .88 - t) / (vh * .5 + h * .4));
          for (let i = 0; i < n; i++) {
            // the ink's alpha, not opacity: a text colour is plain paint, while opacity makes every word its own
            // compositing effect that has to be re-layered on each frame
            const o = Math.round((.14 + .86 * cl(k * (n + 4) - i, 0, 4) / 4) * 6) / 6;   // 6 steps of ink: half the restyles of 12
            // full ink is written out (not cleared), or the faint phone rule on .c3m-wd would win again
            if (o !== last[i]) { last[i] = o; ws[i].style.color = o >= 1 ? 'var(--c3-ink)' : 'rgba(10, 20, 51, ' + o.toFixed(3) + ')'; }
          }
        },
        r() { ws.forEach(w => { w.style.color = ''; }); last.fill(-1); }
      });
    });

    deck(strands);
    how(strands);
    pricing();
    reviews();
    footer(false, strands);
    tilt();
    return strands;
  }

  /* ---------------- Our work: a dealt deck ---------------- */
  function deck(strands) {
    const grid = $('.c3-grid'); if (!grid) return;
    const cards = $$('.c3-card', grid), n = cards.length; if (n < 2) return;
    html.classList.add('c3m-deck');
    const caps = cards.map(c => $('.c3-cap', c));
    // the <a> itself never moves (it is what scroll-snap aims at); everything inside it moves as one inner wrapper
    const cws = cards.map(c => { const w = mk('span', 'c3m-cw'); w.append(...c.childNodes); c.appendChild(w); return w; });
    const shades = cards.map((c, i) => { const s = mk('span', 'c3m-x c3m-shade'); s.setAttribute('aria-hidden', 'true'); cws[i].appendChild(s); c.style.zIndex = 40 - i; return s; });
    const bar = mk('div', 'c3m-x c3m-deckbar',
      '<span class="c3m-count" aria-live="polite"><b>01</b> / ' + String(n).padStart(2, '0') + '</span><canvas aria-hidden="true"></canvas>' +
      '<button type="button" class="c3m-arw" data-d="-1" aria-label="Previous demo"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<button type="button" class="c3m-arw" data-d="1" aria-label="Next demo"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>');
    grid.after(bar);
    const cnt = $('.c3m-count b', bar), pv = $('[data-d="-1"]', bar), nx = $('[data-d="1"]', bar);
    const st = new Strand($('canvas', bar), { axis: 'h', amp: 8.5, pitch: 62, rung: 8, tube: 3.6, bead: 2.4, fade: 14, key: () => sl | 0 });
    cws.forEach((w, i) => w.style.setProperty('--i', i));
    strands.push(st);
    let pad = 20, step = 300, top = 0, h = 0, sl = 0, idx = -1, max = 1, dealt = false, live = false;
    // Dec 10 (iOS shake): the deck no longer scrolls natively. Mixing the browser's sideways scroll with JS
    // counter-transforms made the cards shake on a real iPhone (JS always ran a frame behind the compositor).
    // Now one value, sl, drives everything and only a finger (or the arrows) changes it.
    let tgt = 0, drag = null, dragged = false;
    const maxS = () => (n - 1) * step;
    const go = i => { tgt = cl(i, 0, n - 1) * step; queue(); };
    const pd = e => { if (e.isPrimary === false) return; drag = { x: e.clientX, y: e.clientY, s: sl, h: null, vx: 0, lx: e.clientX, lt: performance.now() }; dragged = false; };
    const pm = e => {
      if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (drag.h === null) { if (Math.abs(dx) + Math.abs(dy) < 7) return; drag.h = Math.abs(dx) > Math.abs(dy); }
      if (!drag.h) { drag = null; return; }
      dragged = true;
      const now = performance.now(), dt = Math.max(8, now - drag.lt); drag.vx = (e.clientX - drag.lx) / dt * 16; drag.lx = e.clientX; drag.lt = now;
      let v = drag.s - dx; const M = maxS();
      if (v < 0) v *= .35; else if (v > M) v = M + (v - M) * .35;   // a little give at both ends
      sl = tgt = v; queue();
    };
    const pu = () => { if (!drag) return; const d = drag; drag = null; if (!d.h) return; go(Math.round((sl - d.vx * 9) / step)); };
    const setLive = v => { if (v !== live) { live = v; grid.classList.toggle('c3m-live', v);
      const f = v ? 'addEventListener' : 'removeEventListener', o = { passive: true };
      grid[f]('pointerdown', pd, o); grid[f]('pointermove', pm, o); grid[f]('pointerup', pu, o); grid[f]('pointercancel', pu, o); if (!v) drag = null; } };
    const last = cards.map(() => ({ t: '', o: -1, c: -1, s: -1 }));
    const RIM = 21;
    // keyboard focus can still scroll an overflow:hidden box: turn that into a deck move instead
    grid.addEventListener('scroll', () => { if (grid.scrollLeft) { const k = Math.round(grid.scrollLeft / step); grid.scrollLeft = 0; sl = tgt = cl(k, 0, n - 1) * step; queue(); } }, { passive: true });
    bar.addEventListener('click', e => {
      const b = e.target.closest('.c3m-arw'); if (!b) return;
      go(Math.round(tgt / step) + +b.dataset.d);
    });
    // tapping a card that is still tucked behind the front one brings it forward instead of opening it
    grid.addEventListener('click', e => {
      const c = e.target.closest('.c3-card'); if (!c) return;
      if (dragged) { e.preventDefault(); dragged = false; return; }   // the end of a swipe is not a tap
      const i = cards.indexOf(c), d = (i * step - sl) / step;
      if (d > .5) { e.preventDefault(); go(i); }
    });
    mods.push({
      m() { if (grid.scrollTop) grid.scrollTop = 0; pad = cards[0].offsetLeft; step = cards[1].offsetLeft - pad || 300; top = offTop(grid); h = grid.offsetHeight; max = Math.max(1, grid.scrollWidth - grid.clientWidth); if (grid.scrollLeft) grid.scrollLeft = 0; sl = tgt = cl(Math.round(tgt / step), 0, n - 1) * step; st.size(); },
      f(y, vh) {
        const t = top - y;
        setLive(!(t > vh * 2 || t + h < -vh));   // GPU layers for the cards only while the deck is about a screen away
        if (t > vh + 60 || t + h < -60) return;
        let more = false;
        if (!drag) { const g = tgt - sl; if (Math.abs(g) > .4) { sl += g * .2; more = true; } else sl = tgt; }   // glide to the card
        // the deal: once the deck is well up the screen the cards rise into the fan one after another (a CSS transition
        // on translate/rotate, so it runs on the compositor); after that only a sideways swipe moves anything here
        if (!dealt && t < vh * .8) { dealt = true; grid.classList.add('c3m-dealt'); }
        for (let i = 0; i < n; i++) {
          const d = (i * step - sl) / step, L = last[i];
          let tx = 0, ty = 0, r = 0, s = 1, o = 1, sh = 0, co = 1;
          if (d >= 0) {
            const k = Math.min(d, 3.6);
            tx = k * RIM - d * step;
            s = 1 - .05 * k; r = k * 1.3;
            o = cl((4.3 - d) / .7); sh = Math.min(.36, k * .13);
            co = cl(1 - d * 3);
          } else {
            s = 1 + d * .1; o = cl(1 + d * 1.25); r = d * 2.5; co = cl(1 + d * 2.5);
          }
          o = Math.round(o * 100) / 100;
          if (o === 0 && L.o === 0) continue;   // out of the stack and already hidden: nothing to move
          const tf = 'translate(' + (tx - sl).toFixed(1) + 'px,' + ty.toFixed(1) + 'px) rotate(' + r.toFixed(2) + 'deg) scale(' + s.toFixed(4) + ')';
          if (tf !== L.t) { L.t = tf; cws[i].style.transform = tf; }
          if (o !== L.o) { L.o = o; cws[i].style.opacity = o; }
          sh = Math.round(sh * 100) / 100; if (sh !== L.s) { L.s = sh; shades[i].style.opacity = sh; }
          co = Math.round(co * 100) / 100; if (co !== L.c) { L.c = co; if (caps[i]) caps[i].style.opacity = co; }
        }
        const k = cl(Math.round(sl / step), 0, n - 1); if (k !== idx) { idx = k; cnt.textContent = String(k + 1).padStart(2, '0'); pv.disabled = k <= 0; nx.disabled = k >= n - 1; }
        const p = cl(sl / ((n - 1) * step));
        const L = st.L();
        st.draw(0, sl * .018, U => cl(((p * .92 + .08) * (L + 30) - U) / 30));
        return more;
      },
      r() { cws.forEach((c, i) => { c.style.transform = ''; c.style.opacity = ''; if (caps[i]) caps[i].style.opacity = ''; }); last.forEach(L => { L.t = ''; L.o = L.c = L.s = -1; }); setLive(false); }
    });
  }

  /* ---------------- How it works: one strand runs down the steps and zips itself together as you scroll ----------------
     Drawn once (on measure) as two layers, a faint open strand and the finished one; scrolling only moves the edge
     between them (two transforms) and a navy zip head, so nothing is redrawn while the page moves. */
  function how(strands) {
    const ol = $('.c3-steps'); if (!ol) return;
    const lis = $$('li', ol); if (!lis.length) return;
    html.classList.add('c3m-how');
    // the zipped strand closes one step at a time (a short compositor transition each time a step lights up, so nothing
    // is written while the page scrolls); the navy bead rides the reading line on its own, as a sticky element the
    // browser moves during the scroll itself
    const sp = mk('div', 'c3m-x c3m-spine', '<img class="c3m-sp0"><div class="c3m-zip"><div class="c3m-zipi"><img class="c3m-sp1"></div></div><div class="c3m-rail"><i class="c3m-head"></i></div>');
    sp.setAttribute('aria-hidden', 'true'); ol.prepend(sp);
    const o = { axis: 'v', amp: 14, pitch: 132, rung: 13, tube: 5.2, bead: 3.3, fade: 34, rw: 1.6 };
    const s0 = new Strand($('.c3m-sp0', sp), Object.assign({}, o, { spread: 0 })), s1 = new Strand($('.c3m-sp1', sp), o);
    strands.push(s0, s1);
    const zip = $('.c3m-zip', sp), zipi = $('.c3m-zipi', sp), head = $('.c3m-head', sp);
    const dots = lis.map(() => { const d = mk('i', 'c3m-dot'); sp.appendChild(d); return d; });
    let wTop = 0, wH = 1, lt = [], stops = [], onS = lis.map(() => null), lz = -1, hv = null, live = false;
    const setZip = z => { lz = z; zip.style.transform = 'translateY(' + (z - wH) + 'px)'; zipi.style.transform = 'translateY(' + (wH - z) + 'px)'; };
    mods.push({
      m() {
        s0.size(); s1.size(); wTop = offTop(sp); wH = sp.offsetHeight || 1;
        lt = lis.map(li => offTop(li) - wTop + 9);
        stops = lt.concat(wH);   // the zip closes to each step's dot, then to the end of the strand
        dots.forEach((d, i) => { d.style.top = lt[i] + 'px'; });
        sp.style.setProperty('--c3m-rl', Math.round(VH * .6) + 'px');   // the reading line the bead sticks to
        s0.draw(0, .5, () => 0); s1.draw(0, .5, null); lz = -1;
      },
      f(y, vh) {
        const lv = !(y + vh * 2 < wTop || y > wTop + wH + vh); if (lv !== live) { live = lv; sp.classList.toggle('c3m-live', lv); }   // GPU layers only near the screen
        if (y + vh < wTop - 40 || y > wTop + wH + 40) return;
        const zl = cl(y + vh * .6 - wTop, 0, wH);
        let z = 0; for (const s of stops) if (zl > s - 10) z = s;
        if (z !== lz) setZip(z);
        const h = zl > 0 && zl < wH; if (h !== hv) { hv = h; head.classList.toggle('c3m-hv', h); }
        lis.forEach((li, i) => {
          const v = zl > lt[i] - 10;
          if (v !== onS[i]) { onS[i] = v; li.classList.toggle('c3m-on', v); dots[i].classList.toggle('c3m-on', v); }
        });
      },
      r() { lis.forEach((li, i) => { li.classList.remove('c3m-on'); dots[i].classList.remove('c3m-on'); }); head.classList.remove('c3m-hv'); onS = lis.map(() => null); hv = null; }
    });
  }

  /* ---------------- Pricing: cards stack as you scroll, prices roll, a porcelain sheen; the Care Plan ticket; guarantees ---------------- */
  function pricing() {
    const box = $('.c3-pks'); if (!box) return;
    const pks = $$('.zh-pk', box); if (!pks.length) return;
    html.classList.add('c3m-stack');
    const settle = p => { if (p.__shq) { p.__shq = false; shine(p); } };   // a landed card's sheen, once its rotate settle is over
    pks.forEach((p, i) => {
      p.style.setProperty('--k', i);
      const sh = mk('span', 'c3m-x c3m-pshade'); sh.setAttribute('aria-hidden', 'true'); p.appendChild(sh); p.__sh = sh;
      const gl = mk('span', 'c3m-x c3m-glare'); gl.setAttribute('aria-hidden', 'true'); p.appendChild(gl);
      p.classList.add('c3m-tilt');
      const done = e => { if (e.target === p && e.propertyName === 'rotate') settle(p); };
      p.addEventListener('transitionend', done); p.addEventListener('transitioncancel', done);
      const amt = $('.amt', p);
      const tn = amt && [...amt.childNodes].find(c => c.nodeType === 3 && /\d/.test(c.textContent));
      const od = tn && odometer(amt, tn, .15);
      if (od) whenIn(p, () => od.classList.add('c3m-go'));
    });
    const TOP = 74, STEP = 12;
    // the stack is driven by classes, not by a value per frame: a card settles flat as it comes up the screen, and shrinks
    // and dims a step each time another card slides over it, as short CSS transitions on the compositor. The frame only
    // flips a class when a card crosses a line, so scrolling through the packages costs almost nothing on the main thread.
    pks.forEach((p, i) => { if (i % 2) p.classList.add('c3m-l'); });
    let N = [], H = [], last = pks.map(() => ({ u: -1, f: null })), landed = pks.map(() => false), gap = 22, live = false;
    const setLive = v => { if (v !== live) { live = v; box.classList.toggle('c3m-live', v); } };
    mods.push({
      m() {
        box.classList.add('c3m-meas');   // un-stick just the cards to read where they sit (a class on the box, not the page)
        N = pks.map(p => offTop(p)); H = pks.map(p => p.offsetHeight);
        gap = pks.length > 1 ? N[1] - N[0] - H[0] : 22;
        box.classList.remove('c3m-meas');
      },
      f(y, vh) {
        setLive(!(y + vh * 2 < N[0] || y > N[N.length - 1] + H[H.length - 1] + vh * 2));
        if (y + vh < N[0] - 40 || y > N[N.length - 1] + H[H.length - 1] + vh) return;
        const c = pks.map((p, i) => {
          if (i === pks.length - 1) return 0;
          const Ti = TOP + i * STEP, Tn = TOP + (i + 1) * STEP, nt = N[i + 1] - y, from = Ti + H[i] + gap;
          return cl((from - nt) / Math.max(1, from - Tn));
        });
        pks.forEach((p, i) => {
          const L = last[i], t = N[i] - y;
          let cover = 0; for (let k = i; k < c.length; k++) cover += c[k] * (k === i ? 1 : .6);
          const u = cover >= 1.25 ? 2 : cover >= .5 ? 1 : 0, f = t < vh * .78;
          if (u !== L.u) { L.u = u; p.classList.toggle('c3m-u1', u === 1); p.classList.toggle('c3m-u2', u === 2); }
          if (f !== L.f) { L.f = f; if (p.classList.contains('c3m-flat') !== f) { p.classList.toggle('c3m-flat', f); p.__rotT = performance.now(); } }
          // the sheen waits for the card's .6s rotate settle to end (transitionend, or a timer as a backstop), so the
          // two never tick on the same frames
          if (!landed[i] && t <= TOP + i * STEP + 2) {
            landed[i] = true;
            const left = 620 - (performance.now() - (p.__rotT || -1e9));
            if (left > 0) { p.__shq = true; setTimeout(() => settle(p), left + 60); } else shine(p);
          }
        });
      },
      r() { pks.forEach(p => p.classList.remove('c3m-u1', 'c3m-u2', 'c3m-flat')); last.forEach(L => { L.u = -1; L.f = null; }); setLive(false); }
    });

    // the Care Plan: a ticket, torn along a perforation, with a stamp
    const care = $('.c3-care');
    if (care) {
      const pr = $('.c3-care-p', care);
      if (pr) {
        const perf = mk('span', 'c3m-x c3m-perf'); perf.setAttribute('aria-hidden', 'true'); care.insertBefore(perf, pr);
        const stamp = mk('span', 'c3m-x c3m-stamp');
        stamp.setAttribute('aria-hidden', 'true');
        stamp.innerHTML = '<svg viewBox="0 0 100 100"><defs><path id="c3m-ring" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0"/></defs>' +
          '<circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" stroke-width="1"/>' +
          '<text font-size="9.6" letter-spacing="1.4"><textPath href="#c3m-ring">WEBSITE CARE PLAN · $48 / MONTH ·</textPath></text>' +
          '<path d="M39 50.5l7.5 7.5 15-16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        pr.appendChild(stamp);
        care.classList.add('c3m-tilt');
        const gl = mk('span', 'c3m-x c3m-glare'); gl.setAttribute('aria-hidden', 'true'); care.appendChild(gl);
        mods.push({ m() { care.style.setProperty('--py', (perf.offsetTop + .75) + 'px'); } });
        whenIn(care, () => setTimeout(() => shine(care), 500));
      }
    }
    whenIn($('.c3-guar'));
  }

  /* ---------------- Reviews: the score rolls in, stars pop, the real review card deals in ---------------- */
  function reviews() {
    const rv = $('.c3-rv'); if (!rv) return;
    const b = $('.rv-score b', rv);
    const tn = b && [...b.childNodes].find(c => c.nodeType === 3 && /\d/.test(c.textContent));
    const od = tn && odometer(b, tn, .05);
    const prep = () => $$('.rcard', rv).forEach(c => {
      c.classList.add('c3m-tilt'); if (tiltBind) tiltBind(c);
      if (!$('.c3m-glare', c)) { const gl = mk('span', 'c3m-x c3m-glare'); gl.setAttribute('aria-hidden', 'true'); c.appendChild(gl); }
    });
    prep();
    whenIn(rv, () => {
      prep();   // the live Whop widget may have redrawn the card since
      if (od && od.isConnected) od.classList.add('c3m-go');
      setTimeout(() => $$('.rcard', rv).forEach(shine), 900);
    });
  }

  /* ---------------- Footer: a strand you can spin, links rise, a porcelain ZS rises at the bottom ---------------- */
  function footer(still, strands) {
    const f = $('footer.zf'), wrap = f && $('.wrap', f); if (!wrap) return;
    const w = mk('div', 'c3m-x c3m-fstrand'); w.setAttribute('aria-hidden', 'true');
    const cv = mk('img'); w.appendChild(cv); wrap.prepend(w);
    // drawn once, a little wider than the screen; scrolling (and a finger) slides it sideways by exactly one turn at most,
    // so it seems to flow endlessly without ever being redrawn
    const PITCH = 120;
    const st = new Strand(cv, { axis: 'h', amp: 12, pitch: PITCH, rung: 12, tube: 5, bead: 3.1, fade: 0 });
    (strands || []).push(st);
    if (still) { mods.push({ m() { st.size(); st.draw(0, .4, null); } }); return; }
    const mark = mk('div', 'c3m-x c3m-bleed'); mark.setAttribute('aria-hidden', 'true'); f.appendChild(mark);
    whenIn(f);
    // Dec 10 (iOS shake): the mark used to be moved from scrollY every frame, which lagged the real scroll on an
    // iPhone. Now it rises once, by itself, when it comes into view (a CSS transition on the compositor).
    if ('IntersectionObserver' in window) { const mio = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { mark.classList.add('c3m-up'); mio.disconnect(); } }); mio.observe(mark); }
    else mark.classList.add('c3m-up');
    let top = 0, spin = 0, vel = 0, drag = null, lastX = '', live = false;
    const ts = e => { const t = e.touches[0]; drag = { x: t.clientX, y: t.clientY, t: performance.now(), h: null }; vel = 0; };
    const tm = e => {
      if (!drag) return; const t = e.touches[0], dx = t.clientX - drag.x, dy = t.clientY - drag.y;
      if (drag.h === null) { if (Math.abs(dx) + Math.abs(dy) < 6) return; drag.h = Math.abs(dx) > Math.abs(dy); }
      if (!drag.h) return;
      const now = performance.now(), dt = Math.max(8, now - drag.t);
      spin += dx; vel = dx / dt * 16; drag.x = t.clientX; drag.y = t.clientY; drag.t = now; queue();
    };
    const up = () => { drag = null; queue(); };
    // the finger listeners exist only while the footer is near (see the tilt note: any touch listener costs every touch)
    let lon = false;
    const lis = v => { if (v === lon) return; lon = v; const f = v ? 'addEventListener' : 'removeEventListener', o = { passive: true };
      w[f]('touchstart', ts, o); w[f]('touchmove', tm, o); w[f]('touchend', up, o); w[f]('touchcancel', up, o); if (!v) drag = null; };
    mods.push({
      m() { st.size(); st.draw(0, .4, null); top = offTop(f); lastX = ''; },
      f(y, vh) {
        const lv = top - y < vh * 2; if (lv !== live) { live = lv; f.classList.toggle('c3m-live', lv); lis(lv); }   // GPU layers and finger listeners only near the screen
        if (top - y > vh + 40) return;
        let more = false;
        if (!drag && Math.abs(vel) > .05) { spin += vel; vel *= .94; more = true; }
        const off = ((y * .35 + spin) % PITCH + PITCH) % PITCH, tx = 'translateX(' + (off - PITCH).toFixed(1) + 'px)';
        if (tx !== lastX) { lastX = tx; cv.style.transform = tx; }
        return more;
      },
      r() { cv.style.transform = ''; lis(false); }
    });
  }

  /* ---------------- touch: cards lean toward the finger and catch the light (it never stops the page scrolling) ---------------- */
  function tilt() {
    let cur = null;
    const st = new Map();   // el -> { rx, ry, trx, try, hx, hy, rect, sy }
    const holo = el => { let h = $(':scope > .c3m-holo', el); if (!h) { h = mk('span', 'c3m-x c3m-holo', '<i></i>'); h.setAttribute('aria-hidden', 'true'); el.appendChild(h); } return h.firstChild; };
    // listeners sit on each card (never on the whole document), and only while that card is within about a screen of
    // view: any touch listener on the page makes the browser send every touch to the main thread to be hit-tested, so
    // with none attached elsewhere a swipe through the rest of the page stays entirely on the compositor
    const cards = [];   // { el, top, h, on }
    const onOff = (c, v) => {
      if (v === c.on) return; c.on = v; const f = v ? 'addEventListener' : 'removeEventListener', o = { passive: true };
      c.el[f]('touchstart', down, o); c.el[f]('touchmove', drag, o); c.el[f]('touchend', end, o); c.el[f]('touchcancel', end, o);
      if (!v && (cur === c.el || (pend && pend.el === c.el))) end();
    };
    tiltBind = el => {
      if (cards.some(c => c.el === el)) return;
      const c = { el, top: -1e9, h: 0, on: false }; cards.push(c);
      requestAnimationFrame(() => { c.top = offTop(el); c.h = el.offsetHeight; queue(); });   // just this card (a review card the live widget redrew)
    };
    // a touch only becomes a press after the finger has rested on the card for a moment: a swipe that merely starts on a
    // card (to scroll the page) never measures it, never changes a class and never moves it
    let pend = null, pt = null;
    const cancel = () => { if (pend) { clearTimeout(pend.tm); pend = null; } };
    const down = e => {
      const t = e.touches[0]; if (!t || e.touches.length > 1) { cancel(); return; }
      cancel(); const el = e.currentTarget; pt = { x: t.clientX, y: t.clientY };
      pend = { el, x0: t.clientX, y0: t.clientY, tm: setTimeout(() => { const p = pend; pend = null; if (p) press(p.el, p.x0, p.y0); }, 110) };
    };
    const press = (el, x0, y0) => {
      const r = el.getBoundingClientRect();
      const s = st.get(el) || { rx: 0, ry: 0, trx: 0, try: 0, glow: holo(el), w: 0, h: 0 };
      s.rect = r; s.sy = scrollY; s.w = r.width; s.h = r.height; s.x0 = x0; s.y0 = y0; st.set(el, s); cur = el; el.classList.add('c3m-touch');
      move(s, { clientX: pt.x, clientY: pt.y }); queue();
    };
    const move = (s, t) => {
      const fx = cl((t.clientX - s.rect.left) / s.w), fy = cl((t.clientY - (s.rect.top - (scrollY - s.sy))) / s.h);
      s.try = (fx - .5) * 9; s.trx = (.5 - fy) * 7;
      s.glow.style.transform = 'translate3d(' + (fx * s.w).toFixed(0) + 'px,' + (fy * s.h).toFixed(0) + 'px,0)';
    };
    // a press leans the card; as soon as the finger starts scrolling the page, the card lets go and settles back, so a
    // swipe that happens to start on a card never makes it wobble (or costs a frame) all the way down the page
    const drag = e => {
      const t = e.touches[0]; if (!t) return;
      if (pend) { pt = { x: t.clientX, y: t.clientY }; if (Math.abs(t.clientX - pend.x0) + Math.abs(t.clientY - pend.y0) > 8) cancel(); return; }
      if (!cur) return; const s = st.get(cur);
      const dy = Math.abs(t.clientY - s.y0); if (dy > 10 && dy > Math.abs(t.clientX - s.x0)) { end(); return; }
      move(s, t); queue();
    };
    const end = () => { cancel(); if (!cur) return; const s = st.get(cur); s.trx = s.try = 0; cur.classList.remove('c3m-touch'); cur = null; queue(); };
    $$('.c3m-tilt').forEach(tiltBind);
    mods.push({
      m() { for (let i = cards.length - 1; i >= 0; i--) { const c = cards[i]; if (!c.el.isConnected) { onOff(c, false); cards.splice(i, 1); continue; } c.top = offTop(c.el); c.h = c.el.offsetHeight; } },
      f(y, vh) {
        for (const c of cards) onOff(c, c.top < y + vh * 2 && c.top + c.h > y - vh);
        let more = false;
        st.forEach((s, el) => {
          const k = .2; s.rx += (s.trx - s.rx) * k; s.ry += (s.try - s.ry) * k;
          if (Math.abs(s.rx - s.trx) < .01 && Math.abs(s.ry - s.try) < .01) { s.rx = s.trx; s.ry = s.try; } else more = true;
          el.__tl = (s.rx || s.ry) ? 'perspective(900px) rotateX(' + s.rx.toFixed(2) + 'deg) rotateY(' + s.ry.toFixed(2) + 'deg)' : '';
          setTf(el);
          if (!more && !s.rx && !s.ry && el !== cur) st.delete(el);
        });
        return more;
      },
      r() { cards.forEach(c => onOff(c, false)); st.forEach((s, el) => { el.__tl = ''; setTf(el); }); st.clear(); }
    });
  }

  /* ---------------- switch on / off with the phone width ---------------- */
  let strands = [];
  const start = () => {
    if (on) return;
    if (!built) strands = build() || [];
    on = true; html.classList.add('c3m-x-on'); if (!RM) html.classList.add('c3m');
    addEventListener('scroll', queue, { passive: true });
    remeasure();
  };
  const stop = () => {
    if (!on) return; on = false;
    html.classList.remove('c3m', 'c3m-x-on');
    removeEventListener('scroll', queue);
    mods.forEach(m => m.r && m.r());
  };
  const check = () => PH.matches ? start() : stop();
  const go = () => {
    check();
    if (PH.addEventListener) PH.addEventListener('change', check); else if (PH.addListener) PH.addListener(check);
    addEventListener('resize', remeasure);
    addEventListener('load', remeasure);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(remeasure);
    if (window.ResizeObserver) { const ro = new ResizeObserver(remeasure); const mn = $('.c3-main'); if (mn) ro.observe(mn); const ft = $('footer.zf'); if (ft) ro.observe(ft); }
    addEventListener('zs:shown', remeasure);
  };
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', go, { once: true }); else go();
})();
