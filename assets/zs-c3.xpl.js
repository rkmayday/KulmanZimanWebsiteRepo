/* Ziman Sites, concept 3: "Built in layers." (the look is assets/zs-c3.xpl.css). GRAIN's four real layers, pulled apart,
   fly together into the finished demo card as you scroll. The same technique as concept 2's Professional scene:
   - each layer carries its own whole 3D pose (no preserve-3d sorting), the plates fade in four steps (one repaint each),
     the labels never overlap, and once flat the layers drop their 3D transform (sharp, like a picture);
   - one requestAnimationFrame loop, fed by passive scroll events; layout is read only in measure() (load, resize, fonts),
     the frame writes transforms and opacity only, and it sleeps when nothing moves or the scene is off screen.
   Computers only (1101px+, fine pointer, motion allowed). Tablets, touch screens and reduced motion get one still beside the
   legend (no script work at all); phones get nothing (the phone layout is the phone team's, assets/zs-c3.phone.*). */
(() => {
  'use strict';
  const d = document, root = d.documentElement, body = d.body;
  if (!body || !body.classList.contains('c3') || !window.matchMedia) return;
  const el = d.querySelector('.c3x'); if (!el) return;
  const $ = (s, c = el) => c.querySelector(s), $$ = (s, c = el) => [...c.querySelectorAll(s)];
  const FXQ = matchMedia('(min-width:1101px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  const WQ = matchMedia('(min-width:768px)');
  let fx = FXQ.matches;
  root.classList.add('c3x-js');

  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const seg = (u, a, b) => clamp((u - a) / (b - a));
  const out3 = t => 1 - (1 - t) * (1 - t) * (1 - t);
  const io3 = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const lerp = (a, b, t) => a + (b - a) * t;
  const r2 = v => Math.round(v * 100) / 100;
  const tf = (e, s) => { if (e && e.__t !== s) { e.__t = s; e.style.transform = s; } };
  const op = (e, v) => { const s = v.toFixed(3); if (e && e.__o !== s) { e.__o = s; e.style.opacity = s; } };

  const pin = $('.c3x-pin'), rig = $('.c3x-rig'), ly = $$('.c3x-ly'), pl = $$('.c3x-plate'), pt = $$('.c3x-pt');
  const lead = $$('.c3x-lead'), leg = $$('.c3x-legend li'), frame = $('.c3x-frame'), cap = $('.c3x-cap');

  /* ---------- pictures: filled in once the loader has lifted (the loader waits for every <img> in the page) ---------- */
  let shown = false;
  const wanted = img => (img.dataset.fx === '1' ? fx : !fx && WQ.matches);
  const hydrate = () => {
    if (!shown) return;
    for (const img of $$('img[data-src]')) {
      if (!wanted(img)) continue;
      img.loading = 'lazy'; img.src = img.dataset.src; img.removeAttribute('data-src');
    }
  };
  // the layers are fetched and decoded a screen before the scene arrives, so it never shows an empty plate
  const ready = () => { for (const img of $$('.c3x-ly img')) { if (img.dataset.src) continue; img.loading = 'eager'; if (img.decode) img.decode().catch(() => {}); } };

  /* ---------- the design box: 1440 x 900, scaled to fit the screen, never drawn wider than 1920 css px ---------- */
  let VH = innerHeight, K = 1, OX = 0, top = 0, cur = 0, tgt = 0, drawn = NaN, live = false, going = false, to = 0, ysA = null, ysB = null;
  const kx = v => v * K;
  const vars = () => {
    const VW = root.clientWidth; VH = innerHeight;
    K = Math.min(VW / 1440, VH / 900, 1920 / 1440); OX = (VW - 1440 * K) / 2;
    const st = el.style;
    if (fx) { st.setProperty('--k', K.toFixed(5) + 'px'); st.setProperty('--ox', r2(OX) + 'px'); st.setProperty('--oy', r2((VH - 900 * K) / 2) + 'px'); }
    else for (const v of ['--k', '--ox', '--oy']) st.removeProperty(v);
  };

  // e = 1 pulled apart, 0 in place. Flat, the layers carry no transform at all, so they are drawn as sharp as a picture.
  const pose = e => {
    if (e <= 0) { for (const l of ly) tf(l, 'none'); return; }
    const base = `translate3d(0,${r2(kx(110) * e)}px,0) rotateX(${(56 * e).toFixed(3)}deg) rotateZ(${(-30 * e).toFixed(3)}deg) scale(${(1 - 0.24 * e).toFixed(4)})`;
    ly.forEach((l, i) => tf(l, `${base} translate3d(0,0,${r2(kx(118) * i * e)}px)`));
  };

  const measure = () => {
    vars();
    if (!fx || !rig) return;
    const r = el.getBoundingClientRect(); top = r.top + scrollY;
    pose(1);
    const pr = pin.getBoundingClientRect(), legX = OX + kx(1214);
    const pts = pt.map(p => { const q = p.getBoundingClientRect(); return { x: q.left - pr.left, y: q.top - pr.top }; });
    // pulled apart: each label level with its layer's corner, never closer than 62px to the one above
    const order = pts.map((p, i) => i).sort((a, b) => pts[a].y - pts[b].y); let last = -1e9;
    const ys = []; for (const i of order) { ys[i] = Math.max(pts[i].y, last + 62); last = ys[i]; }
    ysA = ys.map(y => y - 9);
    // in place: the same order, spread evenly down the side of the finished card
    pose(0);
    const rr = rig.getBoundingClientRect(), t0 = rr.top - pr.top, hs = leg.map(li => li.offsetHeight);
    const b0 = rr.bottom - pr.top - Math.max(...hs), n = order.length;
    ysB = []; order.forEach((i, k) => { ysB[i] = t0 + (b0 - t0) * k / Math.max(1, n - 1); });
    pose(1);
    lead.forEach((ld, i) => {
      const x0 = pts[i].x + 6, x1 = legX - 18;
      ld.style.left = r2(x0) + 'px'; ld.style.top = r2(ys[i]) + 'px'; ld.style.width = r2(Math.max(0, x1 - x0)) + 'px';
    });
    drawn = NaN;
  };

  const render = u => {
    // the leader lines draw back into the legend as the layers start to move
    const lr = 1 - out3(seg(u, 0, 0.25));
    for (const ld of lead) tf(ld, `scaleX(${lr.toFixed(4)})`);
    // the last sliver of the ease is snapped to flat, so the finished card carries no 3D transform and no plates
    let e = 1 - io3(seg(u, 0.15, 1.1)); if (e < 0.002) e = 0;
    pose(e);
    // the plates fade out in four steps over the last part of the assembly: each step repaints the layers once. The last
    // step ends while the layers are still settling (e 0.02), so a card that looks finished never carries a faint navy glass.
    const pv = Math.ceil(clamp((e - 0.02) / 0.28) * 4) / 4;
    for (const p of pl) op(p, pv);
    op(frame, seg(u, 1.08, 1.2));
    const c = seg(u, 1.02, 1.2);
    op(cap, c); tf(cap, `translate3d(0,${r2(10 * (1 - out3(c)))}px,0)`);
    if (ysA) { const g = io3(seg(u, 0.8, 1.15)); leg.forEach((li, i) => tf(li, `translate3d(0,${r2(lerp(ysA[i], ysB[i], g))}px,0)`)); }
  };

  /* ---------- the loop ---------- */
  const LO = -1, HI = 1.2;
  let raf = 0;
  // from the moment the scene comes on screen until it has been built (u -1 to 1.2), it is drawn on the page grey and the menu
  // bar's glass is plain grey instead of a live blur. The look is the same (the helix draws nothing here, and the scene is on
  // plain grey), but the compositor no longer blends the full-screen helix canvas or
  // re-blurs the bar on every frame, which halves its work while the four 3D layers move. Two class changes per pass.
  // (The bar's glass is a touch more opaque meanwhile, so the last demo cards passing under it stay as faint as when blurred.)
  let near = false;
  const setTarget = () => {
    const u = (scrollY - top) / VH; tgt = clamp(u, LO, HI);
    const on = fx && u > LO && u <= HI;
    if (on !== near) { near = on; root.classList.toggle('c3x-near', on); }
  };
  const draw = () => { if (drawn !== cur) { drawn = cur; render(cur); } };
  const tick = () => {
    raf = 0; if (!live) return;
    const dl = tgt - cur;
    if (Math.abs(dl) > 0.0004) {
      cur += dl * 0.14;
      if (!going) { going = true; clearTimeout(to); el.classList.add('c3x-mv'); }
      draw(); kick();
    } else {
      cur = tgt; draw();
      // at rest the layers leave their own compositor layers, so Chrome draws them again at full sharpness
      if (going) { going = false; to = setTimeout(() => el.classList.remove('c3x-mv'), 250); }
    }
  };
  const kick = () => { if (!raf && fx && live && !d.hidden) raf = requestAnimationFrame(tick); };
  const onScroll = () => { setTarget(); kick(); };
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
    for (const en of es) {
      live = en.isIntersecting;
      // left while still moving (a fast flick past it): tick() no longer runs, so let the layers go here
      if (!live && going) { going = false; clearTimeout(to); el.classList.remove('c3x-mv'); }
      if (live && fx) { setTarget(); cur = tgt; drawn = NaN; draw(); kick(); }
    }
  }, { rootMargin: '25% 0px' }) : null;
  const soon = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
    for (const en of es) if (en.isIntersecting && fx) { ready(); soon.disconnect(); }
  }, { rootMargin: '100% 0px' }) : null;

  const clearAll = () => {
    for (const e of [el, ...el.querySelectorAll('[style]')]) {
      if (e.__t !== undefined) { e.__t = undefined; e.style.transform = ''; }
      if (e.__o !== undefined) { e.__o = undefined; e.style.opacity = ''; }
    }
    for (const ld of lead) ld.style.left = ld.style.top = ld.style.width = '';
    el.classList.remove('c3x-mv'); drawn = NaN; ysA = null;
  };
  const start = () => {
    if (fx) {
      addEventListener('scroll', onScroll, { passive: true });
      if (io) io.observe(el); else live = true;
      if (soon) soon.observe(el);
      measure(); setTarget(); cur = tgt; drawn = NaN; draw();
    } else {
      removeEventListener('scroll', onScroll);
      if (io) io.disconnect(); if (soon) soon.disconnect();
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      live = false; vars(); if (near) { near = false; root.classList.remove('c3x-near'); }
    }
  };

  let mq = 0;
  const remeasure = () => {
    if (!mq) mq = requestAnimationFrame(() => { mq = 0; hydrate(); if (!fx) return; measure(); setTarget(); cur = tgt; drawn = NaN; draw(); });
  };
  const onShown = () => { if (shown) return; shown = true; hydrate(); start(); };
  addEventListener('zs:shown', onShown);
  if (!root.classList.contains('loading')) setTimeout(onShown, 60);
  addEventListener('load', () => { setTimeout(onShown, 4000); remeasure(); });   // a safety net if the loader's event never comes
  vars();
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(remeasure);
  addEventListener('zs:remeasure', remeasure);
  addEventListener('resize', remeasure);
  if ('ResizeObserver' in window) { let lastH = 0; new ResizeObserver(() => { const h = body.scrollHeight; if (h !== lastH) { lastH = h; remeasure(); } }).observe(body); }
  d.addEventListener('visibilitychange', () => { if (!d.hidden && fx) { setTarget(); kick(); } });
  const onFx = () => {
    const was = fx; fx = FXQ.matches; if (was === fx) return;
    clearAll(); hydrate(); start();
  };
  if (FXQ.addEventListener) FXQ.addEventListener('change', onFx); else if (FXQ.addListener) FXQ.addListener(onFx);
  const onW = () => hydrate();
  if (WQ.addEventListener) WQ.addEventListener('change', onW); else if (WQ.addListener) WQ.addListener(onW);
})();
