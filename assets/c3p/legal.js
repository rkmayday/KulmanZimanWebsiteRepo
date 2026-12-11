/* Ziman Sites, /concept-legal (the Legal page in the /concept design). All our own code.
   - THE BACKGROUND, "Window light" (spec "Legal" in clients/zs-redesign/c3pages/backgrounds.json): afternoon sun through a
     tall six-pane window (2 columns by 3 rows) lies across the grey paper as one big soft parallelogram of near-white light,
     with soft mullion and transom shadows and a second, smaller and fainter window patch to the right. The room falls off
     very slightly toward navy away from the window, and a hairline cobalt prism edge runs along the main window's leading
     edge (only ever in the open margins, never behind text). Scrolling is the time of day: the light slides and leans.
     Nothing small or repeated (no marks, no texture), no pointer or hover term, no time term at all.
   - Calm zones keep every word readable: the room shade is calmed under the hero words, the reading sheet and the contents
     card, the prism edge is zero there, the light is gentler on the sheet; clean paper under the menu bar; the effect eases
     out over 300px above the footer. Selecting text pulls the shade and the prism edge behind it back to plain paper (.3s).
   - THE PLACE MARKER: a faint strip of brighter light in the margin beside the heading of the notice you are reading; it
     glides (.16s ease) to the next notice and rides at the top of the screen while you read a long one.
   - Contents: the sticky rail (wide screens) lights the notice you are in, shows how far you have read it and opens its
     clauses; tablets and phones get a contents pill. Each notice has a "Copy link" button.
   - Cost: one pass, a few smoothsteps per pixel (no loops, no noise, no textures, no sin/cos/exp per pixel); the per-frame
     numbers (time of day, window corners) are worked out here on the CPU. It draws ONLY when something changes (scroll,
     resize, the marker or selection easing); no idle loop. Reduced motion: one still frame (the hero composition). */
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
uniform vec4 u_w1;       // the main window: corner x, corner y, width, skew (viewport-height units, y up)
uniform vec4 u_w2;       // the second window, same layout
uniform vec4 u_wh;       // heights of window 1 and 2, the second window's strength, unused
uniform vec4 u_col;      // the reading sheet (x0, y0, x1, y1; CSS px, y up)
uniform vec4 u_clear;    // the hero words
uniform vec4 u_card;     // the contents card
uniform vec4 u_sel;      // the selected paragraph(s)
uniform vec3 u_band;     // the place marker: y centre, half height, strength
uniform float u_selA;    // selection clearing 0..1 (eased)
uniform float u_end;     // the footer's top edge (y up): the effect fades out above it
uniform float u_nav;     // the menu bar's height, CSS px
const vec3 PAPER = vec3(.867, .867, .871);   // #ddddde
const vec3 SHADE = vec3(.784, .788, .804);   // PAPER mixed 10% toward ink #0a1433
const vec3 WHITE = vec3(.976, .980, .988);   // #f4f5f8 end of the light
const vec3 ACC = vec3(.165, .310, .769);     // #2a4fc4
float boxm(vec2 p, vec4 r, float f) {        // 1 inside the rect, feathered over f px outside it (one smoothstep)
  vec2 d = max(r.xy - p, p - r.zw);
  return 1. - smoothstep(0., f, max(d.x, d.y));
}
// light through one window at q (viewport-height units). Window space (u, v) runs 0..1 across the glass; fr = prism edge
float win(vec2 q, vec4 w, float h, float soft, out float fr) {
  float dy = w.y - q.y;
  float u = (q.x - w.x - dy * w.w) / w.z;
  float v = dy / h;
  fr = 0.;
  if (u < -.12 || u > 1.06 || v < -.06 || v > 1.06) return 0.;   // far outside this window: nothing to work out
  float s = soft * (.55 + .9 * v);                       // the penumbra widens away from the sill
  float ev = smoothstep(0., s * .7, v) * smoothstep(0., s, 1. - v);
  float box = smoothstep(0., s, u) * smoothstep(0., s, 1. - u) * ev;
  float mu = smoothstep(.014 - s * .5, .014 + s * .5, abs(u - .5));                                   // the mullion
  float mv = smoothstep(.014 - s * .5, .014 + s * .5, abs(fract(v * 3. + .5) - .5) * h / (6. * w.z)); // the two transoms
  fr = smoothstep(-.035 - s, -.012, u) * (1. - smoothstep(-.012, .004 + s * .4, u)) * ev;
  return box * mu * mv;
}
void main() {
  vec2 fc = gl_FragCoord.xy / u_dpr;
  float vh = u_res.y / u_dpr;
  vec2 q = fc / vh;
  float fr1, fr2 = 0., L2 = 0.;
  float L = win(q, u_w1, u_wh.x, .030, fr1);
  if (u_wh.z > 0.) L2 = win(q, u_w2, u_wh.y, .040, fr2) * u_wh.z;   // a uniform branch: phones skip the second window
  L = max(L, L2);
  float fr = max(fr1, fr2 * u_wh.z);
  // the room: a soft falloff away from the window side (no texture)
  float room = smoothstep(0., 1.6, length(q - vec2(u_res.x / u_res.y * .25, 1.1)));
  // calm zones
  float mClear = boxm(fc, u_clear, 70.), mCol = boxm(fc, u_col, 50.), mCard = boxm(fc, u_card, 40.);
  float calm = max(mClear * .55, max(mCol * .45, mCard * .2));
  float sel = u_selA > 0. ? u_selA * boxm(fc, u_sel, 18.) : 0.;
  float navC = smoothstep(u_nav - 10., u_nav + 130., vh - fc.y);   // clean paper under the menu bar
  float endC = smoothstep(0., 300., fc.y - u_end);                 // the effect eases out above the footer
  float clean = navC * endC;
  float fringe = (1. - mClear) * (1. - mCol) * (1. - mCard) * (1. - sel) * clean;   // 0 inside the hero words, sheet, card
  vec3 c = mix(PAPER, SHADE, room * .9 * (1. - calm) * (1. - sel) * clean);
  // the place marker: a faint strip of brighter light in the margin beside the active heading
  float band = 1. - smoothstep(u_band.y * .45, u_band.y, abs(fc.y - u_band.x));
  float lit = L * .86 * mix(1., .6, mCol) + .10 * u_band.z * band * (1. - mCol);
  c = mix(c, WHITE, min(lit, 1.) * mix(.55, 1., navC) * endC);   // the light stays (softer) under the menu: it only lifts the ink
  c = mix(c, ACC, fr * .18 * fringe);
  // static grain, only against banding (+-0.5/255)
  vec2 g = fract(gl_FragCoord.xy * vec2(.1031, .1030));
  g += dot(g, g.yx + 33.33);
  c += (fract((g.x + g.y) * g.x) - .5) / 255.;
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
    const U = { u_w1: [0, 0, 1, 0], u_w2: [0, 0, 1, 0], u_wh: [1, 1, 0, 0], u_col: [0, 0, 0, 0], u_clear: [0, 0, 0, 0],
      u_card: [0, 0, 0, 0], u_sel: [0, 0, 0, 0], u_band: [-9999, 60, 0], u_selA: 0, u_end: -1e5, u_nav: 72 };
    // eased state: the marker band (document y, half height, strength) and the selection clearing
    let bandY = -1, bandA = 0, selA = 0, selT = 0; const selR = [0, 0, 0, 0];
    const k = (dt, tau) => 1 - Math.exp(-dt / tau);
    const toGL = (r, sy, h, out) => { out[0] = r[0]; out[1] = h - (r[3] - sy); out[2] = r[2]; out[3] = h - (r[1] - sy); return out; };
    // the window geometry for a time of day (0 at the top of the page, easing toward 1 over a long read), in viewport-height
    // units with y up. Worked out once a frame here, so the shader only does smoothsteps.
    const windows = (day, ar) => {
      const w1 = U.u_w1, w2 = U.u_w2, wh = U.u_wh;
      if (ar < .8) {   // a tall phone screen: the main window only, narrower, so the light never washes the whole screen
        w1[0] = ar * .08; w1[1] = 1.18 - .10 * day; w1[2] = .62 * ar; w1[3] = .45 + .15 * day;
        wh[0] = .9; wh[2] = 0;
        return;
      }
      const sk = .62 + .22 * day;
      w1[0] = ar * (.10 + .16 * day); w1[1] = 1.18 - .10 * day; w1[2] = .50 + .05 * day; w1[3] = sk;
      // the second window's top edge also starts above the screen (as the main one does): a flat top edge just under the
      // menu bar read as the light being cut off by the bar
      w2[0] = ar * (.58 + .12 * day); w2[1] = 1.08 - .06 * day; w2[2] = .30; w2[3] = sk;
      wh[0] = 1.05; wh[1] = .82; wh[2] = .55;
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
        windows(RM ? 0 : 1 - Math.exp(-(sy / h) * .22), s.w / h);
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
    // reduced motion: the light never moves (the hero composition, no marker), but the calm areas stay under the words and
    // the effect still eases out above the footer, so the frame is redrawn when the page is scrolled (no loop, no animation)
    if (RM) addEventListener('scroll', () => bg.invalidate(), { passive: true });
    addEventListener('resize', measure);
    addEventListener('load', measure);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(measure);
    if (window.ResizeObserver) { let q = 0, lastH = 0; new ResizeObserver(() => { const hh = D.body.scrollHeight; if (hh === lastH) return; lastH = hh;
      if (!q) q = requestAnimationFrame(() => { q = 0; measure(); }); }).observe(D.body); }

    // selecting text pulls the shade and the prism edge behind the paragraph(s) it is in back to plain paper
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
