/* Ziman Sites, /concept-help (the Help page in the /concept design). All our own code.
   - THE BACKGROUND: a field of IBM Plex Mono glyphs on grey paper (spec "Help" in clients/zs-redesign/c3pages/backgrounds.json).
     The glyph ramp ' . : - = + o % #' is drawn at runtime from the site's own font into a strip (one cell per glyph, at the
     exact pixel size of a screen cell, so the letters stay crisp), uploaded as a luminance/alpha texture. The screen is cut
     into square cells; each cell reads a slowly flowing, domain-warped noise once (cheap) and shows the glyph for that level.
     Between two levels the glyphs cross-fade over a narrow band, so nothing ever pops. Ink: navy #0a1433 at low alpha,
     cobalt #2a4fc4 in the rare hot spots. The field drifts up a little as you scroll.
   - CALM WHERE YOU READ: the headline, the most-asked links, the list and the closing card are passed in (page px) and the
     field thins out behind them; it fades out completely before the grey footer.
   - THE SEARCH DRIVES IT: each search sends a clearing wave out of the search box (cells drop to nothing as the ring
     passes, then refill in cobalt), the matching questions (up to 6) get a cobalt glyph glow that fades in, and an open
     answer clears the paper behind it (.3s). Computers: the pointer wipes a soft 110px circle of glyphs away.
   - Drawn on demand: 60fps while anything moves (pointer, scroll, a wave, a glow, an open), 20fps otherwise (the field drifts
     about half a cell a second, so that looks the same). Phones: smaller cells, no pointer circle, 30fps / 15fps idle.
     Reduced motion: one still frame (the glow still fades in once).
     No WebGL: the glyphs are drawn once into a 2D canvas.
   - THE LIST: search + topics (with live counts that fade, never pop), answers that glide open and closed, questions that
     collapse and expand as they are filtered, "/" focuses the search, deep links (#q-...) open their answer. */
(() => {
  'use strict';
  const D = document, html = D.documentElement;
  const $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const mm = q => !!(window.matchMedia && matchMedia(q).matches);
  const RM = mm('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.2,.8,.2,1)';
  const RAMP = [' ', '.', ':', '-', '=', '+', 'o', '%', '#'];
  const FONT = '"IBM Plex Mono", ui-monospace, Menlo, monospace';

  // the per-cell part (everything that depends only on the cell: the flowing field, the calm areas, the waves, the glows):
  // worked out once per cell in a small pre-pass (bg.js "pre"), not once for each of the ~676 screen pixels of a cell.
  // Its texture holds two texels per cell (x = 2 * cell column, + 1): dv | ht, then fade | -, each 16 bits over two bytes.
  // Same maths as before, so the same look (the 16-bit values differ from the exact ones by < 1/65535).
  const PRE = `
#include <c3p-noise>
uniform float u_cell;        // one cell, drawing-buffer px (a whole number, the same as a strip cell)
uniform vec4 u_mask[4];      // calm areas, page px (x0, y0, x1, y1; y down from the top of the page)
uniform float u_maskK[4];    // how much of the field is left inside each
uniform vec4 u_glow[6];      // matching questions, page px
uniform float u_glowA[6];
uniform vec4 u_open[4];      // open answers, page px
uniform float u_openA[4];
uniform vec4 u_wave[2];      // search waves: origin (viewport CSS px, y down), radius (px), strength
uniform float u_wipe;        // the pointer circle's radius, CSS px (0 = off)
uniform float u_end;         // page px where the paper ends (the top of the footer)
float box(vec2 p, vec4 r){ vec2 c = (r.xy + r.zw) * .5, h = max((r.zw - r.xy) * .5, 0.); vec2 d = abs(p - c) - h;
  return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
vec2 pack16(float x){ float k = floor(clamp(x, 0., 1.) * 65535. + .5); float hi = floor(k / 256.); return vec2(hi, k - hi * 256.) / 255.; }
void main(){
  vec2 px = floor(gl_FragCoord.xy);
  float col = floor(px.x * .5), half2 = px.x - col * 2.;   // which cell, and which of its two texels
  vec2 id = vec2(col, px.y);
  float W = u_res.x / u_dpr, H = u_res.y / u_dpr;
  vec2 cc = (id + .5) * u_cell / u_dpr;     // this cell's centre, CSS px, y up (everything below is per cell)
  vec2 vp = vec2(cc.x, H - cc.y);           // viewport px, y down
  vec2 pg = vec2(vp.x, vp.y + u_scroll);    // page px
  float t = u_time;

  // the field: one unit per 13 CSS px, so it looks the same on any screen; it drifts up a little with the scroll
  vec2 q = cc / 13.;
  q.y -= u_scroll * .25 / 13.;
  vec2 w = .8 * vec2(c3_fbm3(q * .04 + vec2(t * .02, 0.)), c3_fbm3(q * .04 + vec2(5.2, 1.3 - t * .016)));
  float v = smoothstep(.2, .8, c3_fbm3(q * .06 + w + vec2(0., t * .03)));
  float hot = smoothstep(.70, .84, c3_noise(q * .022 + vec2(t * .018, 3.1 - t * .011))) * smoothstep(.4, .8, v);

  // calm where you read, nothing before the footer
  float m = 1.;
  for (int i = 0; i < 4; i++) m *= mix(u_maskK[i], 1., smoothstep(0., 90., box(pg, u_mask[i])));
  float fade = 1. - smoothstep(u_end - 320., u_end - 40., pg.y);
  m *= fade;
  m *= mix(.22, 1., smoothstep(70., 150., vp.y));   // calm under the menu bar (its words sit on the field at the top of the page)
  // an open answer clears the paper behind it
  for (int i = 0; i < 4; i++) m *= 1. - u_openA[i] * (1. - smoothstep(0., 32., box(pg, u_open[i])));
  // the pointer wipes a soft circle away (computers)
  if (u_wipe > 0.) m *= 1. - .94 * u_hover * (1. - smoothstep(u_wipe * .4, u_wipe, length(cc - vec2(u_pointer.x * W, u_pointer.y * H))));
  // search waves: the cells drop to nothing as the ring passes, then refill in cobalt
  float tint = 0.;
  for (int i = 0; i < 2; i++) {
    vec4 wv = u_wave[i];
    float e = wv.z - length(vp - wv.xy);    // + behind the front
    m *= 1. - wv.w * smoothstep(-26., 0., e) * (1. - smoothstep(10., 190., e));
    tint = max(tint, wv.w * smoothstep(0., 40., e) * (1. - smoothstep(90., 320., e)));
  }
  // the matching questions glow
  float g = 0.;
  for (int i = 0; i < 6; i++) { float d = box(pg, u_glow[i]); g = max(g, u_glowA[i] * exp(-max(d, 0.) / 46.) * mix(.3, 1., smoothstep(0., 16., d))); }
  g *= fade;

  float dv = max(v * m, g * .7);
  float ht = max(max(hot * m, tint * .9), g);
  gl_FragColor = half2 < .5 ? vec4(pack16(dv), pack16(ht)) : vec4(pack16(fade), 0., 0.);
}`;

  // the per-pixel part: the glyph for the cell's level, the ink colour and the paper
  const FRAG = `
#include <c3p-noise>
uniform sampler2D u_atlas;   // the glyph strip: 9 cells, white on transparent (alpha = coverage)
uniform sampler2D u_pre;     // the per-cell values (the pre-pass above)
uniform vec2 u_preRes;
uniform float u_cell;        // one cell, drawing-buffer px (a whole number, the same as a strip cell)
uniform float u_ink;         // 0 until the strip is drawn with the real font, then eases to 1
const vec3 PAPER = vec3(.867, .867, .871);   // #ddddde
const vec3 EDGE = vec3(.831, .835, .847);    // #d4d5d8
const vec3 INK = vec3(.039, .078, .200);     // #0a1433
const vec3 ACC = vec3(.165, .310, .769);     // #2a4fc4
float glyph(float g, vec2 lc){ return texture2D(u_atlas, vec2((g + lc.x) / 9., 1. - lc.y)).a; }
float unpack16(vec2 b){ return (floor(b.x * 255. + .5) * 256. + floor(b.y * 255. + .5)) / 65535.; }
void main(){
  vec2 fc = gl_FragCoord.xy;
  vec2 id = floor(fc / u_cell), lc = fract(fc / u_cell);
  float W = u_res.x / u_dpr, H = u_res.y / u_dpr;
  vec4 c0 = texture2D(u_pre, vec2(id.x * 2. + .5, id.y + .5) / u_preRes);
  vec4 c1 = texture2D(u_pre, vec2(id.x * 2. + 1.5, id.y + .5) / u_preRes);
  float dv = unpack16(c0.xy), ht = unpack16(c0.zw), fade = unpack16(c1.xy);

  float lv = clamp(dv, 0., .999) * 9.;
  float g0 = floor(lv);
  float cov = mix(glyph(g0, lc), glyph(min(g0 + 1., 8.), lc), smoothstep(.74, 1., fract(lv)));   // a narrow cross-fade, no glyph pops
  float a = mix(.11 + .21 * dv, .38, ht) * u_ink;
  vec2 o = (fc / u_res - .5) * vec2(W / H, 1.);
  vec3 paper = mix(PAPER, EDGE, smoothstep(.3, 1.05, length(o)) * fade);
  paper += (c3_hash(fc) - .5) * .006;      // a still grain: the vignette never bands
  gl_FragColor = vec4(mix(paper, mix(INK, ACC, ht), a * cov), 1.);
}`;

  // the glyph strip: 9 cells of `px` (drawing-buffer px), each glyph centred on its own ink box
  const strip = px => {
    const c = D.createElement('canvas'); c.width = px * 9; c.height = px;
    const x = c.getContext('2d');
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.font = '500 ' + Math.max(6, Math.round(px * .78)) + 'px ' + FONT;
    RAMP.forEach((ch, i) => {
      if (ch === ' ') return;
      const mt = x.measureText(ch), up = mt.actualBoundingBoxAscent || px * .5, dn = mt.actualBoundingBoxDescent || 0;
      x.fillText(ch, i * px + px / 2, Math.round(px / 2 + (up - dn) / 2));
    });
    return c;
  };
  const fontReady = () => new Promise(res => {
    if (!D.fonts || !D.fonts.load) return res();
    let done = false; const go = () => { if (!done) { done = true; res(); } };
    D.fonts.load('500 24px "IBM Plex Mono"').then(go, go); setTimeout(go, 2500);
  });
  // a short fade-up for a number or label that changes (never a pop)
  const swapIn = el => { if (!RM && el.animate) el.animate([{ opacity: 0, transform: 'translateY(3px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' }); };
  const setNum = (el, n) => { if (!el || el.textContent === String(n)) return; el.textContent = n; swapIn(el); };

  addEventListener('DOMContentLoaded', () => {
    const body = D.body;
    // ---------- the hero comes in when the loader lifts ----------
    let went = false;
    const go = () => { if (went) return; went = true; requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('hp-go'))); };
    if (html.classList.contains('loading')) { addEventListener('zs:shown', go, { once: true }); setTimeout(go, 11000); } else go();

    const faq = $('.faq'), q = $('#faq-search');
    if (!faq || !q) return;
    const items = $$('.hp-q', faq), groups = $$('.hp-grp', faq), empty = $('.hp-empty'), nEl = $('#hp-n'), cats = $$('.hp-cat');
    const field = q.closest('.hp-field'), clearB = $('.hp-x'), desk = $('#questions');
    const navH = () => innerWidth <= 767 ? 64 : 72;
    let fx = { open() {}, match() {}, wave() {}, measure() {} };   // the background's hooks (set below once it runs)

    // ---------- answers glide open and closed ----------
    const toggle = (d, open, instant) => {
      if (open === undefined) open = !d.classList.contains('is-open');
      const a = $('.a', d);
      const h0 = a && d.open ? a.getBoundingClientRect().height : 0;   // read before a running glide is cancelled
      if (d._acc) { d._acc.cancel(); d._acc = null; }
      d.classList.toggle('is-open', open);
      fx.open(d, open);
      if (RM || instant || !a || !a.animate) { d.open = open; return; }
      if (open) {
        d.open = true;
        const h = a.scrollHeight;
        d._acc = a.animate(h0 ? [{ height: h0 + 'px' }, { height: h + 'px' }]
          : [{ height: '0px', opacity: 0, transform: 'translateY(-6px)' }, { height: h + 'px', opacity: 1, transform: 'none' }], { duration: 420, easing: EASE });
        d._acc.onfinish = () => { d._acc = null; };
      } else {
        d._acc = a.animate([{ height: h0 + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 320, easing: EASE });
        d._acc.onfinish = () => { d.open = false; d._acc = null; };
      }
    };
    items.forEach(d => {
      const sm = $('summary', d);
      sm.addEventListener('click', e => { e.preventDefault(); toggle(d); });
    });

    // ---------- filtering: questions collapse and expand into place ----------
    const show = (el, on) => {
      if (el._show === undefined) el._show = !el.hidden;
      if (el._show === on) return;
      el._show = on;
      const h0 = el.hidden ? 0 : el.getBoundingClientRect().height;
      if (el._fx) { el._fx.cancel(); el._fx = null; }
      if (RM || !el.animate) { el.hidden = !on; return; }
      if (on) {
        el.hidden = false;
        const h = el.getBoundingClientRect().height;
        el._fx = el.animate([{ height: h0 + 'px', opacity: h0 ? 1 : 0 }, { height: h + 'px', opacity: 1 }], { duration: 340, easing: EASE });
        el._fx.onfinish = () => { el._fx = null; };
      } else {
        el._fx = el.animate([{ height: h0 + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 280, easing: EASE });
        el._fx.onfinish = () => { el.hidden = true; el._fx = null; };
      }
    };
    const text = items.map(d => (d.dataset.cat + ' ' + d.textContent).toLowerCase());
    const total = items.length;
    let cat = 'All';
    const run = () => {
      const term = q.value.trim().toLowerCase();
      const per = {}, matches = [];
      let shown = 0;
      items.forEach((d, i) => {
        const hit = !term || text[i].includes(term);
        if (hit) per[d.dataset.cat] = (per[d.dataset.cat] || 0) + 1;
        const ok = hit && (cat === 'All' || d.dataset.cat === cat);
        show(d, ok);
        if (ok) { shown++; if (term && matches.length < 6) matches.push(d); }
      });
      groups.forEach(g => {
        const n = items.filter(d => d.parentNode === g && d._show !== false).length;
        show(g, n > 0); if (n) setNum($('.hp-gn', g), n);
      });
      show(empty, shown === 0);
      setNum(nEl, shown);
      cats.forEach(b => { const n = b.dataset.cat === 'All' ? (term ? Object.values(per).reduce((a, b2) => a + b2, 0) : total) : (per[b.dataset.cat] || 0);
        setNum($('.hp-cc', b), n); b.classList.toggle('is-zero', !n); });
      field.classList.toggle('has-v', !!q.value);
      fx.match(matches);
    };
    q.addEventListener('input', () => { run(); fx.wave(); });
    q.addEventListener('keydown', e => { if (e.key === 'Escape' && q.value) { e.preventDefault(); q.value = ''; run(); fx.wave(); } });
    if (clearB) clearB.addEventListener('click', () => { q.value = ''; run(); fx.wave(); q.focus({ preventScroll: true }); });
    const toTop = () => {   // after a topic change, bring the top of the list back into view if it is above the screen
      const r = desk.getBoundingClientRect();
      if (r.top < navH()) scrollTo({ top: Math.max(0, scrollY + r.top - navH() - 12), behavior: RM ? 'auto' : 'smooth' });
    };
    cats.forEach(b => b.addEventListener('click', () => {
      cat = b.dataset.cat;
      cats.forEach(o => o.setAttribute('aria-pressed', String(o === b)));
      run(); toTop();
    }));
    // "/" focuses the search (computers), like a docs site
    D.addEventListener('keydown', e => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target; if (t && (t.closest('input, textarea, select, [contenteditable]'))) return;
      if (body.classList.contains('menu-open') || $('.stp.open, .setp.open')) return;
      e.preventDefault(); q.focus();
    });

    // ---------- the most-asked links and deep links open their answer ----------
    const openTo = (d, instant) => {
      if (!d) return;
      let wait = 0;
      if (d._show === false || d.hidden) {   // filtered away: show everything again first (then scroll once the list has settled)
        q.value = ''; cat = 'All'; cats.forEach(o => o.setAttribute('aria-pressed', String(o.dataset.cat === 'All'))); run();
        wait = 1;
      }
      if (!d.classList.contains('is-open')) toggle(d, true, instant);
      const glide = () => {
        const y = scrollY + d.getBoundingClientRect().top - navH() - 24;
        scrollTo({ top: Math.max(0, y), behavior: RM || instant ? 'auto' : 'smooth' });
      };
      if (!wait) return glide();
      const moving = [...groups, ...items, empty].map(el => el._fx && el._fx.finished.catch(() => {})).filter(Boolean);
      Promise.all(moving).then(glide);
    };
    $$('[data-open]').forEach(a => a.addEventListener('click', e => {
      const d = D.getElementById(a.getAttribute('href').slice(1));
      if (!d) return; e.preventDefault(); openTo(d);
      if (history.replaceState) history.replaceState(null, '', '#' + d.id);
    }));
    const fromHash = instant => { const id = decodeURIComponent(location.hash.slice(1)); if (!/^q-/.test(id)) return; openTo(D.getElementById(id), instant); };
    // a deep link: open the answer straight away (so the page below is laid out as it will be), but scroll to it only once the
    // loader has lifted (the loader's finish() puts the page back at the top), then re-measure the snap and the background
    if (location.hash) {
      const land = () => { fromHash(true); snapSoon(); fx.measure(); };
      if (html.classList.contains('loading')) {
        setTimeout(() => { const id = decodeURIComponent(location.hash.slice(1)), d = /^q-/.test(id) && D.getElementById(id);
          if (d && !d.classList.contains('is-open') && d._show !== false && !d.hidden) toggle(d, true, true); }, 60);
        addEventListener('zs:shown', () => setTimeout(land, 0), { once: true });
      } else setTimeout(land, 60);
    }
    addEventListener('hashchange', () => fromHash(false));

    // ---------- the list's top lands on a whole pixel (the hero above it is sized in vh), so the rings and symbols in it are
    // painted on whole pixels too ----------
    let snapQ = 0;
    const snap = () => {
      snapQ = 0;
      const cur = parseFloat(desk.style.marginTop) || 0;
      const y = desk.getBoundingClientRect().top + scrollY - cur, f = y - Math.floor(y);
      const want = f > .01 && f < .99 ? +(1 - f).toFixed(3) : 0;
      if (Math.abs(want - cur) > .005) desk.style.marginTop = want + 'px';
    };
    const snapSoon = () => { if (!snapQ) snapQ = requestAnimationFrame(snap); };
    snap(); addEventListener('resize', snapSoon); addEventListener('load', snapSoon); addEventListener('zs:remeasure', snapSoon);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(snapSoon);

    // ---------- the background ----------
    if (!window.C3BG) return;
    const PHONE = C3BG.phone, FINE = C3BG.fine;
    const CELL = PHONE ? 11 : 13;   // CSS px (the spec's 12 / 10, one px larger so each glyph reads as a letter)
    const U = {
      u_atlas: null, u_cell: 26, u_ink: 0,
      u_mask: new Float32Array(16), u_maskK: new Float32Array([1, 1, 1, 1]),
      u_glow: new Float32Array(24), u_glowA: new Float32Array(6),
      u_open: new Float32Array(16), u_openA: new Float32Array(4),
      u_wave: new Float32Array(8), u_wipe: FINE && !RM ? 110 : 0, u_end: 1e6
    };
    // eased slots: glows (matching questions) and opens (open answers); each slot keeps its element until it has faded out
    const mkSlots = n => Array.from({ length: n }, () => ({ el: null, a: 0, to: 0 }));
    const glowS = mkSlots(6), openS = mkSlots(4);
    const waves = [{ k: 1, x: 0, y: 0 }, { k: 1, x: 0, y: 0 }];
    let ink = 0, inkT = 0, cellPx = 0, fontOk = false, maxR = 1600;

    const bg = C3BG.start({
      frag: FRAG, uniforms: U,
      // one pre-pass texel pair per cell (the cells cover the canvas; the last row and column may run past its edge)
      pre: { frag: PRE, size: (s, b) => [2 * Math.ceil(b.canvas.width / U.u_cell), Math.ceil(b.canvas.height / U.u_cell)] },
      dprCap: 2, phoneDprCap: 2, fps: 60, phoneFps: 30, onDemand: true, idleFps: 20, phoneIdleFps: 15, fadeMs: 600, stillTime: 37,
      onFrame(s, b) {
        // the glyph strip follows the drawing buffer's pixel size (a new screen can change it)
        const px = Math.max(8, Math.round(CELL * s.dpr));
        if (px !== cellPx && fontOk) { cellPx = px; U.u_cell = px; b.texture('u_atlas', strip(px), { format: 'luminance_alpha', filter: 'linear' }); }
        const k = dtau => 1 - Math.exp(-s.dt / dtau);
        let moving = false;
        ink += (inkT - ink) * k(.25); if (Math.abs(inkT - ink) > .002) moving = true; else ink = inkT;
        U.u_ink = ink;
        const ease = (S, A, dtau) => S.forEach((o, i) => {
          o.a += (o.to - o.a) * k(dtau);
          if (Math.abs(o.to - o.a) > .003) moving = true; else { o.a = o.to; if (!o.to) o.el = null; }
          A[i] = o.a;
        });
        ease(glowS, U.u_glowA, .16);   // about .4s to full
        ease(openS, U.u_openA, .12);   // about .3s
        waves.forEach((w, i) => {
          if (w.k < 1) { w.k = Math.min(1, w.k + s.dt / .9); moving = true; }
          const e = 1 - Math.pow(1 - w.k, 3);
          U.u_wave[i * 4] = w.x; U.u_wave[i * 4 + 1] = w.y; U.u_wave[i * 4 + 2] = e * maxR;
          U.u_wave[i * 4 + 3] = w.k >= 1 ? 0 : 1 - Math.max(0, (w.k - .7) / .3);
        });
        return moving;
      }
    });

    // no WebGL: the glyphs drawn once, in 2D, into the fallback layer
    if (!bg.ok) { fallback(); return; }

    // ---------- measuring (events only; the frame never reads layout) ----------
    const pr = (el, A, i, pad) => {
      if (!el) { A[i * 4] = -1e5; A[i * 4 + 1] = -1e5; A[i * 4 + 2] = -1e5; A[i * 4 + 3] = -1e5; return; }
      if (el.hidden) return;   // collapsed away: keep its last place while its glow fades
      const r = el.getBoundingClientRect(), y = scrollY, p = pad || 0;
      A[i * 4] = r.left - p; A[i * 4 + 1] = r.top + y - p; A[i * 4 + 2] = r.right + p; A[i * 4 + 3] = r.bottom + y + p;
    };
    const maskEls = [$('.hp-copy'), $('.hp-top'), $('.hp-list'), $('.hp-end-in')];
    const maskK = [.42, .38, .16, .34];
    maskK.forEach((v, i) => { U.u_maskK[i] = v; });
    const main = $('.c3p-main');
    let mq = 0;
    const measure = () => {
      mq = 0;
      maskEls.forEach((el, i) => pr(el, U.u_mask, i, i === 2 ? 0 : 12));
      glowS.forEach((o, i) => pr(o.el, U.u_glow, i));
      openS.forEach((o, i) => pr(o.el, U.u_open, i));
      if (main) { const r = main.getBoundingClientRect(); U.u_end = r.bottom + scrollY; }
      maxR = Math.hypot(innerWidth, innerHeight) * 1.08;
      bg.invalidate();
    };
    const soon = () => { if (!mq) mq = requestAnimationFrame(measure); };
    fx.measure = soon;
    addEventListener('resize', soon); addEventListener('load', soon); addEventListener('zs:remeasure', soon);
    if (window.ResizeObserver) { const ro = new ResizeObserver(soon); ro.observe(faq); ro.observe(body); }
    measure();

    const assign = (S, el, on) => {
      let o = S.find(x => x.el === el);
      if (on) {
        if (!o) {   // a free slot, else the faintest one that is fading out (never one that is fading in)
          o = S.find(x => !x.el) || S.filter(x => !x.to).sort((x, y) => x.a - y.a)[0];
          if (!o) return;
          o.el = el; o.a = 0;
        }
        o.to = 1;
      } else if (o) o.to = 0;
    };
    fx.open = (d, on) => { assign(openS, d, on); soon(); if (RM) bg.burst(700); };
    fx.match = list => {
      glowS.forEach(o => { if (o.el && !list.includes(o.el)) o.to = 0; });
      list.forEach(d => assign(glowS, d, true));
      soon(); bg.burst(RM ? 900 : 200);
    };
    fx.wave = () => {
      if (RM) return;
      const newest = waves.reduce((a, b) => (b.k < a.k ? b : a));
      if (newest.k < .18) return;   // a wave has only just left: let it run (no restart, no jump)
      const w = waves.reduce((a, b) => (b.k > a.k ? b : a));   // the oldest (or a finished one)
      const r = q.getBoundingClientRect();
      w.x = r.left + 30; w.y = r.top + r.height / 2; w.k = 0;
      bg.invalidate();
    };
    // the real font first, then the glyphs ink in (no swap of letter shapes on screen)
    fontReady().then(() => { fontOk = true; inkT = 1; cellPx = 0; bg.burst(1200); });

    // ---------- fallback (no WebGL): drawn once ----------
    function fallback() {
      const host = $('.c3p-fallback'); if (!host) return;
      const cv = D.createElement('canvas'); host.appendChild(cv);
      const draw = () => {
        const dpr = Math.min(2, devicePixelRatio || 1), w = innerWidth, h = innerHeight, c = 16;
        cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
        const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
        x.font = '500 11px ' + FONT; x.textAlign = 'center'; x.textBaseline = 'middle';
        const hs = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
        const vn = (px, py) => { const i = Math.floor(px), j = Math.floor(py), f = px - i, g = py - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
          return (hs(i, j) * (1 - u) + hs(i + 1, j) * u) * (1 - v) + (hs(i, j + 1) * (1 - u) + hs(i + 1, j + 1) * u) * v; };
        for (let yy = c / 2; yy < h; yy += c) for (let xx = c / 2; xx < w; xx += c) {
          let n = .5 * vn(xx * .006, yy * .006) + .3 * vn(xx * .013 + 7, yy * .013 + 3) + .2 * vn(xx * .03 + 1, yy * .03 + 9);
          n = Math.min(1, Math.max(0, (n - .25) / .5));
          // calm in the middle of the screen, where the words are
          const cx = Math.abs(xx / w - .5) * 2; n *= .15 + .85 * Math.min(1, Math.max(0, (cx - .55) / .3));
          const gi = Math.min(8, Math.floor(n * 9)); if (!gi) continue;
          x.fillStyle = 'rgba(10, 20, 51, ' + (.10 + .18 * n).toFixed(3) + ')';
          x.fillText(RAMP[gi], xx, yy);
        }
      };
      const go2 = () => fontReady().then(draw);
      go2(); let lw = innerWidth; addEventListener('resize', () => { if (innerWidth !== lw) { lw = innerWidth; draw(); } });
    }
  });
})();
