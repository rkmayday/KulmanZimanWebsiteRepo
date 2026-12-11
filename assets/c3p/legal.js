/* Ziman Sites, /concept-legal (the Legal page in the /concept design). All our own code.
   - THE BACKGROUND: a faint navy halftone print screen on the grey paper (spec "Legal" in clients/zs-redesign/c3pages/
     backgrounds.json). A 45-degree screen of dots, 7 CSS px apart (6 on phones), fixed to the screen; under it a soft cloud
     field that moves only with scroll (at a quarter of the page's speed, like paper feeding through a press) plus a tiny idle
     drift. Each dot's size comes from the cloud tone at its cell centre, capped per region: margins .18, the page head .25,
     the reading sheet .04 (and half the ink there), the hero words lighter still so the letters stay crisp. Dense parts of
     the head lean toward #1d3a8f, and a faint second screen of #2a4fc4 at 15 degrees sits under the title (a spot colour).
   - THE PLACE MARKER: the notice you are reading gets a denser band of dots in the margins beside its heading; it glides
     (about .5s) to the next notice and rides at the top of the screen while you read a long one.
   - Desktop: dots near the pointer shrink away (a clean reading patch). Selecting text clears the dots behind it (.3s).
   - Contents: the sticky rail (wide screens) lights the notice you are in, shows how far you have read it and opens its
     clauses; tablets and phones get a contents pill. Each notice has a "Copy link" button.
   - Draws only when something changes (scroll, pointer, resize, an eased value moving) plus a 4 fps idle tick on desktop
     (none on phones), at most 60 fps. Reduced motion: one still frame. */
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
#include <c3p-noise>
uniform float u_pitch;   // screen pitch, CSS px
uniform vec4 u_col;      // the reading sheet (x0, y0, x1, y1; CSS px, y up)
uniform vec4 u_head;     // the page head (hero)
uniform vec4 u_clear;    // the hero words: lighter ink so the letters stay crisp
uniform vec4 u_title;    // the page title: the spot colour lives here
uniform vec4 u_sel;      // the selected paragraph(s)
uniform vec3 u_band;     // the place marker: y centre, half height, strength
uniform float u_selA;    // selection clearing 0..1 (eased)
uniform float u_end;     // the footer's top edge (y up): the screen fades out above it
uniform float u_still;   // reduced motion: the dot field holds still (no scroll feed; u_time is fixed by bg.js)
uniform float u_nav;     // the menu bar's height, CSS px
const vec3 PAPER = vec3(.867, .867, .871);   // #ddddde
const vec3 INK = vec3(.039, .078, .200);     // #0a1433
const vec3 DEEP = vec3(.114, .227, .561);    // #1d3a8f
const vec3 ACC = vec3(.165, .310, .769);     // #2a4fc4
float boxm(vec2 p, vec4 r, float f) {        // 1 inside the rect, feathered over f px
  vec2 a = smoothstep(r.xy - f, r.xy, p) * (1. - smoothstep(r.zw, r.zw + f, p));
  return a.x * a.y;
}
float tone(vec2 p) {                          // the cloud field at a point (CSS px), 0..1
  vec2 q = p * .0025 + vec2(0., -u_scroll * .0006 * (1. - u_still)) + u_time * .004;
  return smoothstep(.38, .8, c3_fbm4(q));
}
void main() {
  vec2 fc = gl_FragCoord.xy / u_dpr;
  // the 45-degree screen: cell centre (back in screen px) and where this pixel sits in its cell
  const float S = .70710678;
  vec2 g = vec2(S * (fc.x - fc.y), S * (fc.x + fc.y)) / u_pitch;
  vec2 cc = (floor(g) + .5) * u_pitch;
  vec2 cp = vec2(S * (cc.x + cc.y), S * (cc.y - cc.x));
  vec2 lc = fract(g) - .5;
  float v = tone(cp);
  // coverage cap by region
  float mHead = boxm(cp, u_head, 140.);
  float mCol = boxm(cp, u_col, 60.);
  float cap = mix(.18, .25, mHead);
  float band = 1. - smoothstep(u_band.y * .45, u_band.y, abs(cp.y - u_band.x));
  cap += .08 * u_band.z * band * (1. - mCol);
  cap = mix(cap, .04, mCol);
  cap *= smoothstep(0., 300., cp.y - u_end);                                   // eases into the grey footer
  float vh = u_res.y / u_dpr;
  cap *= smoothstep(u_nav - 10., u_nav + 130., vh - cp.y);                          // clean paper under the menu bar
  float cov = (.04 + .96 * v) * cap;
  float r = sqrt(cov) * .56;                                                   // dot area matches the coverage
  vec2 pp = u_pointer * u_res / u_dpr;
  r *= mix(1., smoothstep(0., 90., length(cp - pp)), u_hover);                // a clean patch round the pointer
  float aa = .75 / (u_pitch * u_dpr);
  float dt = (1. - smoothstep(r - aa, r + aa, length(lc))) * clamp(r / aa, 0., 1.);   // a dot smaller than a pixel fades, never a grey speck
  float mClear = boxm(cp, u_clear, 44.);
  float ink = mix(1., .5, mCol) * mix(1., .3, mClear) * (1. - u_selA * boxm(cp, u_sel, 18.));
  vec3 ic = mix(INK, DEEP, smoothstep(.72, 1., v) * mHead);
  vec3 col = mix(PAPER, ic, dt * ink);
  // the spot colour: a sparse #2a4fc4 screen at 15 degrees, under the title only
  float mT = boxm(fc, u_title, 90.);
  if (mT > .001) {
    const float C = .96592583, N = .25881905;
    float p2 = u_pitch * 1.3;
    vec2 g2 = vec2(C * fc.x + N * fc.y, -N * fc.x + C * fc.y) / p2;
    vec2 c2 = (floor(g2) + .5) * p2;
    vec2 cp2 = vec2(C * c2.x - N * c2.y, N * c2.x + C * c2.y);
    float cov2 = .055 * tone(cp2 + 517.) * boxm(cp2, u_title, 90.);
    float r2 = sqrt(cov2) * .56;
    float d2 = 1. - smoothstep(r2 - aa, r2 + aa, length(fract(g2) - .5));
    col = mix(col, ACC, d2 * mix(1., .38, mClear));
  }
  gl_FragColor = vec4(col, 1.);
}`;

  addEventListener('DOMContentLoaded', () => {
    const sheet = $('.lg-sheet'), hero = $('.lg-hero'), heroCopy = $('.lg-hero-copy'), h1 = $('.lg-h1'), foot = $('footer.zf');
    const secs = $$('.lg-n').map(el => ({ el, h: $('.lg-h2', el), id: el.dataset.n, top: 0, bot: 0, hy: 0, hh: 0, subs: [] }));
    const tocItems = new Map($$('.lg-toc li[data-for]').map(li => [li.dataset.for, li]));
    secs.forEach(s => { const li = tocItems.get(s.id); s.li = li; s.bar = li && $('.lg-tp', li);
      s.subs = li ? $$('.lg-sub a', li).map(a => ({ a, el: D.getElementById(a.getAttribute('href').slice(1)), y: 0 })) : []; });
    const pill = $('.lg-pill'), pillT = $('.lg-pill-t');

    // ---------- measured layout (document px, top-down); only resize / font load / content changes measure ----------
    const L = { col: [0, 0, 0, 0], head: [0, 0, 0, 0], clear: [0, 0, 0, 0], title: [0, 0, 0, 0], foot: 1e9, nav: 72 };
    const docRect = (el, pad = 0) => { const r = el.getBoundingClientRect(), y = scrollY;
      return [r.left - pad, r.top + y - pad, r.right + pad, r.bottom + y + pad]; };
    const measure = () => {
      L.col = docRect(sheet); L.head = docRect(hero); L.clear = docRect(heroCopy, 18); L.title = docRect(h1, 10);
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
    const U = { u_pitch: phone ? 6 : 7, u_col: [0, 0, 0, 0], u_head: [0, 0, 0, 0], u_clear: [0, 0, 0, 0], u_title: [0, 0, 0, 0],
      u_sel: [0, 0, 0, 0], u_band: [-9999, 60, 0], u_selA: 0, u_end: -1e5, u_still: RM ? 1 : 0, u_nav: 72 };
    // eased state: the marker band (document y, half height, strength) and the selection clearing
    let bandY = -1, bandA = 0, selA = 0, selT = 0; const selR = [0, 0, 0, 0];
    const k = (dt, tau) => 1 - Math.exp(-dt / tau);
    const toGL = (r, sy, h, out) => { out[0] = r[0]; out[1] = h - (r[3] - sy); out[2] = r[2]; out[3] = h - (r[1] - sy); return out; };
    var bg = C3BG.start({
      frag: FRAG, uniforms: U,
      dprCap: 2, phoneDprCap: 2, fps: 60, phoneFps: 30, fadeMs: 600,
      onDemand: true, idleFps: 4, phoneIdleFps: 0, stillTime: 7,
      onFrame(s) {
        const sy = s.scroll, h = s.h;
        toGL(L.col, sy, h, U.u_col); toGL(L.head, sy, h, U.u_head); toGL(L.clear, sy, h, U.u_clear); toGL(L.title, sy, h, U.u_title);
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
    // reduced motion: the dots never move (no drift, no scroll feed, no marker), but the clean areas stay under the words and
    // the screen still eases out above the footer, so the frame is redrawn when the page is scrolled (no loop, no animation)
    if (RM) addEventListener('scroll', () => bg.invalidate(), { passive: true });
    addEventListener('resize', measure);
    addEventListener('load', measure);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(measure);
    if (window.ResizeObserver) { let q = 0, lastH = 0; new ResizeObserver(() => { const hh = D.body.scrollHeight; if (hh === lastH) return; lastH = hh;
      if (!q) q = requestAnimationFrame(() => { q = 0; measure(); }); }).observe(D.body); }

    // selecting text clears the dots behind the paragraph(s) it is in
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
