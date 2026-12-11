/* Ziman Sites, Legal (the new design). All our own code.
   - THE BACKGROUND, "Survey map" (Dec 11, Ryder: "the background on legal sucks. find a light themed one from scrolltide.co";
     the idea is Scrolltide's "Paper Contour", rebuilt here from scratch, no Scrolltide code): crisp topographic contour lines
     in navy ink on the grey paper, every fifth line a little heavier, like a surveyor's map of where the terms run.
     Scrolling slowly re-draws the terrain (the map drifts and the hills rise and fall); nothing moves on its own.
   - Calm zones keep every word readable: the lines fade far back under the hero words, the reading sheet and the contents
     card; clean paper under the menu bar; the map eases out over 300px above the footer. Selecting text clears the lines
     behind it (.3s).
   - THE PLACE MARKER: a faint strip of brighter paper in the margin beside the heading of the notice you are reading; it
     glides (.16s ease) to the next notice and rides at the top of the screen while you read a long one.
   - Contents: the sticky rail (wide screens) lights the notice you are in, shows how far you have read it and opens its
     clauses; tablets and phones get a contents pill. Each notice has a "Copy link" button.
   - Cost: one pass; the terrain is a sum of a few warped sine waves (no noise loops, no textures), sampled 3 times for a
     pixel-exact line width. It draws ONLY when something changes (scroll, resize, the marker or selection easing); no idle
     loop. Reduced motion: one still frame. */
(() => {
  'use strict';
  const D = document, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const mm = q => !!(window.matchMedia && matchMedia(q).matches);
  const RM = mm('(prefers-reduced-motion: reduce)');
  const FINE = mm('(hover: hover) and (pointer: fine)');
  // words that change never pop: they fade up into place (.3s)
  const swap = (el, txt) => { if (el.textContent === txt) return; el.textContent = txt;
    if (el.animate) el.animate([{ opacity: 0, transform: RM ? 'none' : 'translateY(3px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' }); };

  const FRAG = `
uniform vec3 u_map;      // the terrain: x offset, y offset (CSS px), shape phase
uniform vec4 u_col;      // the reading sheet (x0, y0, x1, y1; CSS px, y up)
uniform vec4 u_clear;    // the hero words
uniform vec4 u_card;     // the contents card
uniform vec4 u_sel;      // the selected paragraph(s)
uniform vec3 u_band;     // the place marker: y centre, half height, strength
uniform float u_selA;    // selection clearing 0..1 (eased)
uniform float u_end;     // the footer's top edge (y up): the map fades out above it
uniform float u_nav;     // the menu bar's height, CSS px
uniform float u_sc;      // the map's scale: CSS px per terrain unit
const vec3 PAPER = vec3(.867, .867, .871);   // #ddddde
const vec3 INK = vec3(.039, .078, .200);     // #0a1433
const vec3 WHITE = vec3(.957, .961, .973);   // #f4f5f8
float boxm(vec2 p, vec4 r, float f) {        // 1 inside the rect, feathered over f px outside it
  vec2 d = max(r.xy - p, p - r.zw);
  return 1. - smoothstep(0., f, max(d.x, d.y));
}
// the terrain height at p (terrain units): warped sine hills, smooth everywhere, so its contours are long and organic
float hgt(vec2 p) {
  float ph = u_map.z;
  vec2 q = p + .55 * vec2(sin(p.y * 1.13 + ph * .7 + 1.3), sin(p.x * .97 - ph * .5 + 4.1));
  return sin(q.x * .83 + ph) * .55 + sin(q.y * 1.21 - ph * .6 + 2.) * .5
       + sin((q.x + q.y) * .61 + 3.7) * .45 + sin((q.x - q.y) * 1.73 + ph * .4) * .22;
}
void main() {
  vec2 fc = gl_FragCoord.xy / u_dpr;           // CSS px, y up
  float vh = u_res.y / u_dpr;
  vec2 m = (fc + u_map.xy) / u_sc;
  float e = 1. / u_sc;                          // one CSS px in terrain units
  float h0 = hgt(m), hx = hgt(m + vec2(e, 0.)), hy = hgt(m + vec2(0., e));
  float N = 7.;                                 // contour levels per unit of height
  float v = h0 * N;
  float g = max(length(vec2(hx - h0, hy - h0)) * N, 1e-4);   // level change per CSS px
  float d = abs(fract(v + .5) - .5) / g;        // distance to the nearest contour line, CSS px
  float idx = floor(v + .5);
  float major = 1. - step(.5, abs(mod(idx, 5.)));            // every fifth line
  float w = mix(.5, .95, major);                // half width, CSS px
  float aa = .5 / u_dpr + .35;
  float line = 1. - smoothstep(w - aa, w + aa, d);
  float a = line * mix(.17, .36, major);

  float mClear = boxm(fc, u_clear, 70.), mCol = boxm(fc, u_col, 50.), mCard = boxm(fc, u_card, 40.);
  float calm = max(mClear * .6, max(mCol * .8, mCard * .65));
  float sel = u_selA > 0. ? u_selA * boxm(fc, u_sel, 18.) : 0.;
  float navC = smoothstep(u_nav - 10., u_nav + 130., vh - fc.y);   // clean paper under the menu bar
  float endC = smoothstep(0., 300., fc.y - u_end);                 // the map eases out above the footer
  a *= (1. - calm) * (1. - sel) * navC * endC;

  vec3 c = PAPER;
  float band = 1. - smoothstep(u_band.y * .45, u_band.y, abs(fc.y - u_band.x));
  c = mix(c, WHITE, .16 * u_band.z * band * (1. - mCol) * endC);
  c = mix(c, INK, a);
  // static grain, only against banding (+-0.5/255)
  vec2 gg = fract(gl_FragCoord.xy * vec2(.1031, .1030));
  gg += dot(gg, gg.yx + 33.33);
  c += (fract((gg.x + gg.y) * gg.x) - .5) / 255.;
  gl_FragColor = vec4(c, 1.);
}`;

  addEventListener('DOMContentLoaded', () => {
    const sheet = $('.lg-sheet'), heroCopy = $('.lg-hero-copy'), card = $('.lg-index'), foot = $('footer.zf');
    const secs = $$('.lg-n').map(el => ({ el, h: $('.lg-h2', el), id: el.dataset.n, top: 0, bot: 0, hy: 0, hh: 0, subs: [] }));
    const tocItems = new Map($$('.lg-toc li[data-for]').map(li => [li.dataset.for, li]));
    secs.forEach(s => { const li = tocItems.get(s.id); s.li = li; s.bar = li && $('.lg-tp', li);
      s.subs = li ? $$('.lg-sub a', li).map(a => ({ a, el: D.getElementById(a.getAttribute('href').slice(1)), y: 0 })) : []; });
    const pill = $('.lg-pill'), pillT = $('.lg-pill-t');

    // ---------- measured layout (document px, top-down); only resize / font load / content changes measure ----------
    const L = { col: [0, 0, 0, 0], clear: [0, 0, 0, 0], card: [0, 0, 0, 0], foot: 1e9, nav: 72 };
    const docRect = (el, pad = 0) => { const r = el.getBoundingClientRect(), y = scrollY;
      return [r.left - pad, r.top + y - pad, r.right + pad, r.bottom + y + pad]; };
    const measure = () => {
      L.col = docRect(sheet); L.clear = docRect(heroCopy, 18); L.card = card ? docRect(card) : [0, 0, 0, 0];
      L.foot = foot ? docRect(foot)[1] : 1e9;
      const nav = $('.nav'); L.nav = nav ? nav.getBoundingClientRect().height : 72;
      secs.forEach(s => { const r = docRect(s.el), h = docRect(s.h); s.top = r[1]; s.bot = r[3]; s.hy = (h[1] + h[3]) / 2; s.hh = h[3] - h[1];
        s.subs.forEach(o => { o.y = o.el ? docRect(o.el)[1] : 0; }); });
      if (bg && bg.ok) bg.invalidate();
      update();
    };

    // ---------- which notice you are in (from stored numbers: no layout reads on scroll) ----------
    let cur = -1, curSub = null;
    const activeAt = (y, h) => { const line = y + h * .32; let k = -1; for (let i = 0; i < secs.length; i++) if (secs[i].top <= line) k = i; return k; };
    const update = () => {
      const y = scrollY, h = innerHeight, k = activeAt(y, h);
      if (k !== cur) {
        if (cur >= 0) { secs[cur].el.classList.remove('is-on'); secs[cur].li && secs[cur].li.classList.remove('is-on'); }
        cur = k;
        if (k >= 0) { secs[k].el.classList.add('is-on'); secs[k].li && secs[k].li.classList.add('is-on'); }
        if (pillT) swap(pillT, k >= 0 ? $('.lg-tn', secs[k].li || D).textContent + ' · ' + secs[k].h.textContent : 'Contents');
      }
      if (k >= 0) {
        const s = secs[k], p = Math.min(1, Math.max(0, (y + h * .32 - s.top) / Math.max(1, s.bot - s.top)));
        if (s.bar) s.bar.style.setProperty('--p', p.toFixed(3));
        let sub = null; for (const o of s.subs) if (o.y && o.y <= y + h * .32) sub = o;
        if (sub !== curSub) { curSub && curSub.a.classList.remove('is-on'); curSub = sub; sub && sub.a.classList.add('is-on'); }
      }
    };
    // the contents pill keeps out of the reader's way (tablets and phones): it hides while you scroll down, shows in full
    // (with the notice's name) when you scroll back up, and rests as a small round button once you stop. Every change eases.
    let lastY = scrollY, restT = 0;
    const pillMode = () => {
      if (!pill) return;
      const y = scrollY, dy = y - lastY;
      if (Math.abs(dy) > 8) { pill.classList.toggle('is-tuck', dy > 0); pill.classList.toggle('is-open', dy < 0); lastY = y; }
      clearTimeout(restT); restT = setTimeout(() => { pill.classList.remove('is-tuck', 'is-open'); lastY = scrollY; }, 900);
    };
    let uq = 0;
    addEventListener('scroll', () => { if (!uq) uq = requestAnimationFrame(() => { uq = 0; update(); pillMode(); }); }, { passive: true });

    // ---------- the contents pill: on once the contents card is above the screen, off over the footer ----------
    if (pill && 'IntersectionObserver' in window) {
      let pastIdx = false, footIn = false;
      const set = () => pill.classList.toggle('is-on', pastIdx && !footIn);
      new IntersectionObserver(es => es.forEach(e => { pastIdx = !e.isIntersecting && e.boundingClientRect.top < 0; set(); })).observe($('#contents'));
      if (foot) new IntersectionObserver(es => es.forEach(e => { footIn = e.isIntersecting; set(); })).observe(foot);
    }

    // ---------- in-page links on touch screens glide (smooth.js glides them on computers) ----------
    D.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented || FINE || a.getAttribute('href').length < 2) return;
      const el = D.getElementById(a.getAttribute('href').slice(1)); if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', a.getAttribute('href'));
    });

    // ---------- copy a link to one notice ----------
    const status = $('.lg-toast');
    $$('.lg-copy').forEach(b => {
      const lab = $('.lg-cl', b); let tm = 0;
      b.addEventListener('click', () => {
        const id = b.dataset.copy, url = location.href.split('#')[0].replace(/[?&]c3psw\b/, '') + '#' + id;
        const done = ok => {
          b.classList.add('is-done'); swap(lab, ok ? 'Copied' : 'In address bar');
          if (!ok && history.replaceState) history.replaceState(null, '', '#' + id);
          if (status) status.textContent = ok ? 'Link copied.' : 'The link is in the address bar.';
          clearTimeout(tm); tm = setTimeout(() => { b.classList.remove('is-done'); swap(lab, 'Copy link'); }, 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(() => done(true), () => done(false));
        else done(false);
      });
    });

    // ---------- the background ----------
    if (!window.C3BG) { measure(); return; }
    const phone = C3BG.phone;
    const U = { u_map: [0, 0, 0], u_sc: 260, u_col: [0, 0, 0, 0], u_clear: [0, 0, 0, 0],
      u_card: [0, 0, 0, 0], u_sel: [0, 0, 0, 0], u_band: [-9999, 60, 0], u_selA: 0, u_end: -1e5, u_nav: 72 };
    // eased state: the marker band (document y, half height, strength) and the selection clearing
    let bandY = -1, bandA = 0, selA = 0, selT = 0; const selR = [0, 0, 0, 0];
    const k = (dt, tau) => 1 - Math.exp(-dt / tau);
    const toGL = (r, sy, h, out) => { out[0] = r[0]; out[1] = h - (r[3] - sy); out[2] = r[2]; out[3] = h - (r[1] - sy); return out; };
    // the terrain for a scroll position: the map drifts up at a quarter of the page's speed (so it sits behind the words)
    // and its hills slowly rise and fall as you read. Worked out once a frame here.
    const terrain = (sy, w, h) => {
      const m = U.u_map; m[0] = w * .31; m[1] = -sy * .25 + 900; m[2] = RM ? 0 : sy / h * .16;
      U.u_sc = phone ? 170 : Math.max(220, Math.min(320, w / 5.2));
    };
    var bg = C3BG.start({
      frag: FRAG, uniforms: U,
      dprCap: 2, phoneDprCap: 2, fps: 60, phoneFps: 30, fadeMs: 600,
      onDemand: true, idleFps: 0, phoneIdleFps: 0,
      // the shader reads neither the scroll velocity nor the pointer, so their eased copies settle at once: no tail of
      // redraws for a second or two after the page stops (bg.js keeps drawing while an eased value is still moving)
      scrollEase: .01, pointerEase: .01,
      onFrame(s) {
        const sy = s.scroll, h = s.h;
        terrain(RM ? 0 : sy, s.w, h);
        toGL(L.col, sy, h, U.u_col); toGL(L.clear, sy, h, U.u_clear); toGL(L.card, sy, h, U.u_card);
        U.u_end = h - (L.foot - sy); U.u_nav = L.nav;
        // the place marker: beside the heading of the notice you are in; it rides at the top of the screen through a long notice
        let moving = false;
        const i = RM ? -1 : activeAt(s.scroll, h);
        let tgt = -1, ta = 0;
        if (i >= 0) { const sc = secs[i]; tgt = Math.min(Math.max(sc.hy, s.scroll + L.nav + 70), sc.bot - 80); ta = 1; }
        if (bandY < 0) bandY = tgt;
        if (tgt >= 0) { const e = k(s.dt, .16); bandY += (tgt - bandY) * e; if (Math.abs(tgt - bandY) > .5) moving = true; else bandY = tgt; }
        bandA += (ta - bandA) * k(s.dt, .16); if (Math.abs(ta - bandA) > .002) moving = true; else bandA = ta;
        U.u_band[0] = h - (bandY - sy); U.u_band[1] = phone ? 46 : 64; U.u_band[2] = bandA;
        // selection clearing (.3s)
        selA += (selT - selA) * k(s.dt, .1); if (Math.abs(selT - selA) > .003) moving = true; else selA = selT;
        U.u_selA = selA; toGL(selR, s.scroll, h, U.u_sel);
        return moving;
      }
    });
    measure();
    // reduced motion: the map never moves (no marker), but the calm areas stay under the words and
    // the map still eases out above the footer, so the frame is redrawn when the page is scrolled (no loop, no animation)
    if (RM) addEventListener('scroll', () => bg.invalidate(), { passive: true });
    addEventListener('resize', measure);
    addEventListener('load', measure);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(measure);
    if (window.ResizeObserver) { let q = 0, lastH = 0; new ResizeObserver(() => { const hh = D.body.scrollHeight; if (hh === lastH) return; lastH = hh;
      if (!q) q = requestAnimationFrame(() => { q = 0; measure(); }); }).observe(D.body); }

    // selecting text clears the lines behind the paragraph(s) it is in
    if (!RM) D.addEventListener('selectionchange', () => {
      const sel = getSelection && getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) { if (selT) { selT = 0; bg.invalidate(); } return; }
      const blk = n => { n = n && (n.nodeType === 1 ? n : n.parentElement); return n && n.closest('.lg-sheet p, .lg-sheet h3, .lg-sheet h2, .lg-sheet li'); };
      const a = blk(sel.anchorNode), b = blk(sel.focusNode);
      if (!a || !b) { if (selT) { selT = 0; bg.invalidate(); } return; }
      const ra = docRect(a, 14), rb = docRect(b, 14);
      selR[0] = Math.min(ra[0], rb[0]); selR[1] = Math.min(ra[1], rb[1]); selR[2] = Math.max(ra[2], rb[2]); selR[3] = Math.max(ra[3], rb[3]);
      selT = 1; bg.invalidate();
    });
  });
})();
