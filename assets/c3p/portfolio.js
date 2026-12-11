/* Ziman Sites, /concept-portfolio. Our own code, written from the "Portfolio" spec in clients/zs-redesign/c3pages/backgrounds.json:
   frosted glass panes on navy (a Voronoi mosaic), one of them lit from behind.
   - the light finds the project you hover (desktop), otherwise the project nearest the middle of the screen; it glides
     there (time constant .15 s) and the pane under it catches a pale highlight on its seams;
   - scrolling: a faint tide of light runs down the mosaic (phase = scrollY * .004), the panes drift faster while you
     scroll (1x to 3x, settling over about a second) and, on a desktop, the mosaic moves a little slower than the page;
   - each client that comes into view brightens the panes behind it for a moment;
   - text blocks on screen are passed to the shader, which dims the light under them, so words always read;
   - phones: bigger panes (about 6 on screen), a cheaper seam, no parallax, DPR 1.5, 30 fps; reduced motion: one still
     frame with a soft light top left; no WebGL: the CSS fallback.
   Plus the page itself: the hero comes in when the loader lifts, the pinned demo reel (desktop), the package filter and
   the small pointer effects on the cards. */
(() => {
  'use strict';
  const FRAG = `
#include <c3p-noise>
uniform vec2 u_L;         // the light, CSS px from the bottom left
uniform float u_lint;     // its strength (0 under the loader, 1, a little more on hover)
uniform float u_kL;       // its falloff, per pane^2 (softer for big projects)
uniform float u_phase;    // the panes' drift (integrated in JS, so a speed change never jumps)
uniform float u_cell;     // pane size, CSS px
uniform float u_par;      // parallax, CSS px
uniform float u_tide;     // the scroll tide
uniform vec3 u_pulse;     // a client coming in: x, y (CSS px), amount
uniform vec4 u_guard[6];  // text blocks on screen (CSS px: x0, y0, x1, y1): the light dims under them

const vec3 PANE0 = vec3(.039, .078, .200);   // #0a1433
const vec3 PANE1 = vec3(.067, .110, .271);   // #111c45
const vec3 COBALT = vec3(.165, .310, .769);  // #2a4fc4
const vec3 DEEP = vec3(.114, .227, .561);    // #1d3a8f
const vec3 ICE = vec3(.875, .902, .961);     // #dfe6f5
const vec3 VIG = vec3(.020, .039, .110);     // #050a1c

vec2 seedAt(vec2 id) { return .5 + .32 * sin(u_phase + 6.2831 * c3_hash2(id)); }

float guardAt(vec2 q) {
  float g = 0.;
  for (int i = 0; i < 6; i++) {
    vec4 r = u_guard[i];
    vec2 d = max(r.xy - q, q - r.zw);
    g = max(g, 1. - smoothstep(-6., 72., max(d.x, d.y)));
  }
  return g;
}

void main() {
  vec2 css = gl_FragCoord.xy / u_dpr;
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = (css - vec2(0., u_par)) / u_cell;
  vec2 n = floor(p), f = fract(p);

  // nearest seed (F1), second nearest (F2)
  vec2 mr = vec2(0.), mg = vec2(0.);
  float md = 8., md2 = 8.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j));
    vec2 r = g + seedAt(n + g) - f;
    float d = dot(r, r);
    if (d < md) { md2 = md; md = d; mr = r; mg = g; } else if (d < md2) md2 = d;
  }
  float f1 = sqrt(md);
#ifdef PF_PHONE
  float ed = (sqrt(md2) - f1) * .5;          // phones: the cheap seam (F2 - F1)
#else
  // desktop: the true distance to the pane's edge, for crisp even seams. (F2 - F1) / 2 is never more than it, so where
  // that cheap value is .2 or more the exact pass is skipped (seam and bevel are both 0 there): pane interiors branch together
  float ed = (sqrt(md2) - f1) * .5;
  if (ed < .2) {
    ed = 8.;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 r = g + seedAt(n + g) - f;
      vec2 dr = r - mr;
      float l2 = dot(dr, dr);
      if (l2 > 1e-5) ed = min(ed, dot(.5 * (mr + r), dr) * inversesqrt(l2));
    }
  }
#endif
  vec2 id = n + mg;
  vec2 s = p + mr;                           // this pane's seed

  // the pane: graphite navy, a touch lighter toward its upper left, a soft bevel inside its edges
  vec3 col = mix(PANE0, PANE1, c3_hash(id + 11.7));
  col *= 1. + .06 * clamp(dot(-mr, vec2(-.6, .8)), -1., 1.);
  col += DEEP * .09 * max(exp(-ed * 14.) - .061, 0.);   // reaches 0 at ed = .2, so the desktop shortcut below .2 leaves no step

  float k = 1. - .82 * guardAt(css);         // under words the light steps back
  vec2 Lc = (u_L - vec2(0., u_par)) / u_cell;
  vec2 dS = s - Lc, dP = p - Lc;
  float lc = exp(-dot(dS, dS) * u_kL) * u_lint;                          // the lit pane, flat like glass
  float lp = exp(-dot(dP, dP) * u_kL * 1.6) * (1. - f1 * .8) * u_lint;   // the soft core inside it
  float w = .5 + .5 * sin(dot(id, vec2(.25, 1.)) * 1.1 + u_tide);        // the tide: a narrow band of brighter panes
  w *= w; w *= w; w *= w;
  vec2 dQ = s - (u_pulse.xy - vec2(0., u_par)) / u_cell;
  float pl = exp(-dot(dQ, dQ) * 1.2) * u_pulse.z;                       // a client coming in
  col += COBALT * ((lc * .55 + pl * .3) * k + w * .12) + vec3(lp * .2 * k);

  // seams: navy lines, pale where the light catches them
  float lw = .55 / u_cell, aa = 1. / (u_cell * u_dpr);
  float seam = 1. - smoothstep(lw, lw + aa, ed);
  float hl = smoothstep(.3, .85, exp(-dot(dP, dP) * u_kL) * min(u_lint, 1.)) * k;
  col = mix(col, mix(DEEP, ICE, hl), seam * mix(.6, .72, hl));

  col = mix(col, VIG, smoothstep(.35, 1.15, length(uv - .5) * 1.4));     // vignette
  col += c3_grain(gl_FragCoord.xy, u_time) * .02;
  gl_FragColor = vec4(col, 1.);
}
`;

  const D = document, W = window, html = D.documentElement, body = D.body;
  const $ = (s, r) => (r || D).querySelector(s), $$ = (s, r) => [...(r || D).querySelectorAll(s)];
  const mm = q => !!(W.matchMedia && W.matchMedia(q).matches);
  const RM = mm('(prefers-reduced-motion: reduce)');
  const FINE = mm('(hover: hover) and (pointer: fine)');
  const go = () => requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('pf-shown')));
  let shown = !html.classList.contains('loading');
  let hovered = null, pulseAt = -1, pulseP = [0, 0];   // the hovered project, a client coming in (read by the background)

  // ---------- the hero comes in when the loader lifts ----------
  if (shown) go(); else { addEventListener('zs:shown', () => { shown = true; go(); }, { once: true }); setTimeout(() => { shown = true; go(); }, 11000); }

  // ---------- layout numbers (measured on resize / load / remeasure; the frame only does arithmetic) ----------
  const reel = $('#pf-reel'), pin = reel && $('.pf-reel-pin', reel), track = reel && $('.pf-reel-track', reel);
  const slides = reel ? $$('.pf-slide', reel) : [];
  const ticks = reel ? $$('.pf-reel-bar i', reel) : [], groups = reel ? $$('.pf-reel-bar li', reel) : [];
  let lit = [], guards = [], vw = innerWidth, vh = innerHeight, maxScroll = 1, footH = 400;
  const R = { on: false, top: 0, run: 1, step: 1, cy: 0, w: 0, h: 0 };
  const docRect = (el, sy) => { const r = el.getBoundingClientRect(); return { el, x: r.left, y: r.top + sy, w: r.width, h: r.height }; };
  function measure() {
    const sy = scrollY; vw = innerWidth; vh = innerHeight;
    maxScroll = Math.max(1, (D.scrollingElement || html).scrollHeight - innerHeight);
    const ft = $('footer.zf'); footH = ft ? ft.offsetHeight + 200 : 400;   // + the fade into it
    lit = $$('[data-lit]').map(el => docRect(el, sy)).filter(o => o.w > 0 && o.h > 0);
    guards = $$('[data-guard]').map(el => docRect(el, sy)).filter(o => o.w > 0 && o.h > 0);
    R.on = !!(reel && pin && getComputedStyle(pin).position === 'sticky');
    if (reel && !R.on) lit.push(docRect(track, sy));   // phones: the swipe row is one target
    if (R.on) {
      const r = reel.getBoundingClientRect();
      R.top = r.top + sy; R.run = Math.max(1, reel.offsetHeight - innerHeight);
      const s0 = slides[0], s1 = slides[1], shot = $('.pf-slide-shot', s0);
      R.step = s1 ? s1.offsetLeft - s0.offsetLeft : 1;
      R.w = s0.offsetWidth; R.h = shot.offsetHeight;
      R.cy = track.offsetTop + s0.offsetTop + shot.offsetTop + shot.offsetHeight / 2;   // the image's middle, in the pinned screen
    }
    if (hovered) { const i = lit.findIndex(o => o.el === hovered.el); if (i >= 0) hovered = lit[i]; }
    reelFrame(true);
    snapRings();
  }

  // ---------- the arrow circles in the client rows sit on whole pixels (the 5fr / 7fr columns put them on fractions,
  // which smears the circle and its arrow by a pixel). Their own and their row's transforms are left out ----------
  const rings = $$('.pf-cmade i');
  function snapRings() {
    const d = W.devicePixelRatio || 1, k = Number.isInteger(d) ? 1 : d;   // whole CSS px on 1x / 2x / 3x screens, whole device px on 1.25x, 1.5x
    rings.forEach(e => { e.style.left = e.style.top = ''; });   // a relative offset, not a transform: the browser snaps that like layout
    rings.forEach(e => {
      const r = e.getBoundingClientRect(); let x = r.left + scrollX, y = r.top + scrollY;
      for (const el of [e, e.closest('.pf-crow')]) { const t = el && getComputedStyle(el).transform;
        if (t && t !== 'none' && W.DOMMatrixReadOnly) { const m = new DOMMatrixReadOnly(t); x -= m.m41; y -= m.m42; } }
      const dx = Math.round(x * k) / k - x, dy = Math.round(y * k) / k - y;
      if (Math.abs(dx) > .001 || Math.abs(dy) > .001) { e.style.left = dx.toFixed(3) + 'px'; e.style.top = dy.toFixed(3) + 'px'; }
    });
  }

  // ---------- the reel (desktop): the track slides sideways while the section is pinned ----------
  let lastQ = -1, active = -1;
  const stopsAt = () => slides.map((_, i) => Math.round(R.top + R.run * i / Math.max(1, slides.length - 1)));
  function reelFrame(force) {
    if (!reel) return;
    if (!R.on) {
      if (lastQ !== -2) { slides.forEach(s => { s.style.transform = ''; s.style.opacity = ''; s.classList.add('on'); }); track.style.transform = ''; lastQ = -2; active = -1; }
      return;
    }
    const n = slides.length, q = Math.min(1, Math.max(0, (scrollY - R.top) / R.run)) * (n - 1);
    if (!force && Math.abs(q - lastQ) < 1e-4) return;
    lastQ = q;
    track.style.transform = `translate3d(${(-q * R.step).toFixed(2)}px,0,0)`;
    slides.forEach((s, i) => {
      const d = Math.min(1, Math.abs(i - q));
      s.style.transform = `scale(${(1 - .1 * d).toFixed(4)})`;
      s.style.opacity = (1 - .35 * d).toFixed(3);
    });
    const a = Math.round(q);
    if (a !== active) {
      active = a;
      slides.forEach((s, i) => s.classList.toggle('on', i === a));
      ticks.forEach((t, i) => t.classList.toggle('on', i <= a));
      groups.forEach((g, i) => g.classList.toggle('on', i === Math.floor(a / 2)));
    }
  }
  if (reel) {
    // smooth.js stops at every slide on a mouse wheel or trackpad (the live portfolio's stepped slider did the same)
    reel.__refreshStop = () => { if (R.on && !RM) reel.dataset.stops = stopsAt().join(','); else delete reel.dataset.stops; };
    // keyboard: tabbing to a slide's link brings that slide into the middle
    slides.forEach((s, i) => s.addEventListener('focusin', () => {
      if (!R.on || !s.querySelector(':focus-visible')) return;   // keyboard only (a click opens the demo)
      pin.scrollLeft = 0;
      const y = stopsAt()[i]; if (Math.abs(scrollY - y) > 2) scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' });
    }));
  }
  let rq = 0;
  const kickReel = () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; reelFrame(false); }); };
  addEventListener('scroll', kickReel, { passive: true });

  let mq = 0;
  const remeasure = () => { if (!mq) mq = requestAnimationFrame(() => { mq = 0; measure(); }); };
  addEventListener('resize', remeasure); addEventListener('load', remeasure); addEventListener('zs:remeasure', remeasure); addEventListener('zs:shown', remeasure);
  if (W.ResizeObserver) new ResizeObserver(remeasure).observe($('.c3p-main') || body);
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(remeasure);
  measure();

  // ---------- pictures fade in as they arrive (never pop in) ----------
  $$('.pf-shot img, .pf-cshot img, .pf-slide-shot img, .pf-clogo').forEach(img => {
    const on = () => img.classList.add('pf-ld');
    if (img.complete && img.naturalWidth) on(); else { img.addEventListener('load', on, { once: true }); img.addEventListener('error', on, { once: true }); }
  });

  // ---------- every demo: the package tabs filter one grid (arrow keys move between them) ----------
  const tabsEl = $('.pf-tabs'), tabs = $$('.pf-tab'), grid = $('#pf-grid'), pill = $('.pf-pill'), cards = $$('.pf-dc', grid || D);
  let cur = tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0], swapT = 0;
  const placePill = () => { if (!pill || !cur) return;
    pill.style.setProperty('--px', cur.offsetLeft + 'px'); pill.style.setProperty('--py', cur.offsetTop + 'px');
    pill.style.setProperty('--pw', cur.offsetWidth + 'px'); pill.style.setProperty('--ph', cur.offsetHeight + 'px'); };
  // a package's lead demo goes full width: its picture then asks for a bigger file (the browser picks again from srcset)
  const sizeImg = (c, wide) => { const img = $('.pf-shot img', c); if (!img || !img.dataset.wideSizes) return;
    if (!img.dataset.sizes) img.dataset.sizes = img.sizes;
    const want = wide ? img.dataset.wideSizes : img.dataset.sizes; if (img.sizes !== want) img.sizes = want; };
  const apply = pk => { let k = 0;
    cards.forEach(c => { const on = pk === 'all' || c.dataset.pk === pk, wide = on && pk !== 'all' && k === 0; c.hidden = !on; c.classList.toggle('pf-wide', wide); sizeImg(c, wide);
      if (on) c.style.setProperty('--k', Math.min(k++, 9)); }); };
  const pick = (t, focus) => {
    if (focus) t.focus();
    if (t === cur) return;
    cur = t;
    tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
    grid.setAttribute('aria-labelledby', t.id); placePill();
    clearTimeout(swapT);
    if (RM) { apply(t.dataset.pk); dispatchEvent(new Event('zs:remeasure')); return; }
    grid.classList.add('pf-out');
    swapT = setTimeout(() => {
      apply(t.dataset.pk);
      grid.classList.remove('pf-anim'); void grid.offsetWidth; grid.classList.add('pf-anim');
      grid.classList.remove('pf-out');
      dispatchEvent(new Event('zs:remeasure'));
    }, 260);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); }
      else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); pick(tabs[e.key === 'Home' ? 0 : tabs.length - 1], true); } });
  });
  if (tabsEl) {
    placePill(); requestAnimationFrame(() => tabsEl.classList.add('pf-ready'));
    addEventListener('resize', placePill); if (D.fonts && D.fonts.ready) D.fonts.ready.then(placePill);
  }

  // ---------- small pointer effects (desktop only): cards lean toward the pointer, the "what we made" box is lit under it ----------
  if (FINE && !RM) {
    cards.forEach(c => {
      let q = 0, ex = 0, ey = 0;
      c.addEventListener('pointermove', e => { ex = e.clientX; ey = e.clientY; if (!q) q = requestAnimationFrame(() => { q = 0;
        const r = c.getBoundingClientRect(), x = (ex - r.left) / r.width, y = (ey - r.top) / r.height;
        c.style.setProperty('--ry', ((x - .5) * 5).toFixed(2) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 4).toFixed(2) + 'deg'); }); });
      c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });
  }
  if (FINE) $$('.pf-cmade').forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); }));

  // ---------- the "In progress" pulse rests while its row is off screen ----------
  const prog = $$('.pf-cprog').map(e => e.closest('.pf-crow')).filter(Boolean);
  if (W.IntersectionObserver) { const vo = new IntersectionObserver(es => es.forEach(en => en.target.classList.toggle('pf-vis', en.isIntersecting)));
    prog.forEach(r => vo.observe(r)); }
  else prog.forEach(r => r.classList.add('pf-vis'));

  // ---------- the background ----------
  if (!W.C3BG) return;
  const PHONE = C3BG.phone;
  const guardBuf = new Float32Array(24), pulseBuf = new Float32Array(3), Lbuf = new Float32Array(2);
  let L = null, lint = 0, kL = 2, spd = 1, phase = 0, curT = null, last = null, prevBest = null, hop = 0, hopK = 1;
  const cellOf = s => PHONE ? Math.sqrt(s.w * s.h / 5.5) : Math.min(420, Math.max(240, Math.sqrt(s.w * s.h / 12)));
  const kOf = (w, h, cell) => 2 / Math.max(1, Math.pow(Math.sqrt(w * h) / cell * .7, 2));

  const bg = C3BG.start({
    frag: (PHONE ? '#define PF_PHONE 1\n' : '') + FRAG,
    uniforms: { u_L: Lbuf, u_lint: 0, u_kL: 2, u_phase: 0, u_cell: 300, u_par: 0, u_tide: 0, u_pulse: pulseBuf, u_guard: guardBuf },
    dprCap: 2, phoneDprCap: 1.5, fps: 60, phoneFps: 30, fadeMs: 600, pointerEase: .25, scrollEase: .3,
    onFrame(s) {
      const U = bg.uniforms, cell = cellOf(s), sy = s.scroll, dt = s.dt;
      U.u_cell = cell;
      U.u_par = PHONE ? 0 : sy * .12;
      U.u_tide = sy * .004;
      if (RM) {   // one still frame: still panes, a soft light top left
        Lbuf[0] = s.w * .2; Lbuf[1] = s.h * .8; U.u_lint = .4; U.u_kL = 1.4; U.u_phase = 0; pulseBuf.fill(0); guardBuf.fill(-1e4);
        return false;
      }
      // where the light goes: the hovered project, else the reel while it is pinned, else the project nearest the middle
      const cx = s.w / 2, cy = s.h / 2;
      let tx = s.w * .72, ty = s.h * .45, tw = cell, th = cell, best = null, bd = 1e9;
      if (hovered) best = hovered;
      else {
        if (R.on) {
          const pinTop = R.top - sy + Math.min(Math.max(sy - R.top, 0), R.run), y = pinTop + R.cy;
          if (y > -R.h / 2 && y < s.h + R.h / 2) { best = { x: cx - R.w / 2, y: y - R.h / 2 + sy, w: R.w, h: R.h }; bd = Math.abs(y - cy) - 1; }
        }
        for (const o of lit) {
          const top = o.y - sy, mid = top + o.h / 2; if (mid > s.h * .92 || mid < s.h * .08) continue;   // its middle must be on screen
          const d = Math.abs(top + o.h / 2 - cy) + Math.abs(o.x + o.w / 2 - cx) * .35 + (o === curT ? -40 : 0);
          if (d < bd) { bd = d; best = o; }
        }
      }
      if (best) { curT = best; tx = best.x + best.w / 2; ty = best.y - sy + best.h / 2; tw = best.w; th = best.h; last = [tx, ty, tw, th]; }
      else if (last) [tx, ty, tw, th] = last;   // nothing on screen: the light stays where it was, dimmer
      ty = s.h - ty;   // y up
      if (!L) { L = Lbuf; L[0] = tx; L[1] = ty; }
      // the light moving to a far-off project: it no longer streaks across the screen (that read as a flash, Dec 11,
      // "when you scroll down around here a random tiny flash happens"); it fades out where it is and back in at the new one
      const bKey = best && (best.el || (best === hovered ? best : 'reel'));   // the reel's rect is new each frame: key it
      if (bKey && prevBest && bKey !== prevBest && Math.hypot(tx - L[0], ty - L[1]) > 220) hop = 1;
      if (bKey) prevBest = bKey;
      if (hop) {
        hopK += (0 - hopK) * (1 - Math.exp(-dt / .1));
        if (hopK < .03) { hop = 0; L[0] = tx; L[1] = ty; kL = kOf(tw, th, cell); }
      } else {
        hopK += (1 - hopK) * (1 - Math.exp(-dt / .3));
        const e = 1 - Math.exp(-dt / .15);
        L[0] += (tx - L[0]) * e; L[1] += (ty - L[1]) * e;
        kL += (kOf(tw, th, cell) - kL) * (1 - Math.exp(-dt / .3));
      }
      // the light steps back as the grey footer comes up (no bright pane in the fade)
      const rem = maxScroll - sy, foot = Math.max(0, Math.min(1, (rem - footH * .25) / (footH + s.h * .25)));
      const lt = shown ? (hovered ? 1.12 : 1) * (best ? 1 : .55) * foot * foot * (3 - 2 * foot) : 0;
      lint += (lt - lint) * (1 - Math.exp(-dt / (shown && lint < .9 ? .45 : .2)));
      // the panes drift faster while scrolling (1x to 3x), then settle over about a second
      const want = 1 + Math.min(2, Math.abs(s.scrollV) / 900);
      spd += (want - spd) * (1 - Math.exp(-dt / (want > spd ? .15 : .35)));
      phase += dt * .18 * spd;
      // a client coming in: its panes brighten over .5 s, then fade
      let pz = 0;
      if (pulseAt >= 0) { const a = (s.now - pulseAt) / 1000; pz = a < .5 ? a / .5 : Math.exp(-(a - .5) / .9); if (a > 5) pulseAt = -1; }
      pulseBuf[0] = pulseP[0]; pulseBuf[1] = s.h - (pulseP[1] - sy); pulseBuf[2] = pz;
      // the text blocks on screen (up to six), as rects in shader px
      let g = 0;
      for (const o of guards) { const top = o.y - sy; if (top > s.h || top + o.h < 0 || g > 5) continue;
        guardBuf[g * 4] = o.x; guardBuf[g * 4 + 1] = s.h - (top + o.h); guardBuf[g * 4 + 2] = o.x + o.w; guardBuf[g * 4 + 3] = s.h - top; g++; }
      for (; g < 6; g++) { guardBuf[g * 4] = guardBuf[g * 4 + 1] = -1e4; guardBuf[g * 4 + 2] = guardBuf[g * 4 + 3] = -1e4 + 1; }
      U.u_lint = lint * hopK; U.u_kL = kL; U.u_phase = phase;   // u_L, u_pulse and u_guard are the buffers above, written in place
      return false;
    }
  });
  if (!bg.ok || RM) return;

  // hover (desktop): the light goes to the project under the pointer
  if (FINE) $$('[data-lit]').forEach(el => {
    el.addEventListener('pointerenter', () => { const sy = scrollY; hovered = lit.find(o => o.el === el) || docRect(el, sy); });
    el.addEventListener('pointerleave', () => { if (hovered && hovered.el === el) hovered = null; });
  });
  // a client coming into view: its panes brighten
  if (W.IntersectionObserver) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return;
      const shot = $('.pf-cshot', en.target) || en.target, r = shot.getBoundingClientRect();
      pulseP = [r.left + r.width / 2, r.top + scrollY + r.height / 2]; pulseAt = performance.now(); io.unobserve(en.target); }), { threshold: .35 });
    $$('.pf-crow').forEach(r => io.observe(r));
  }
})();
