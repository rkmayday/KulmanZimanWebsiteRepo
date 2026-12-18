/* Ziman Sites, /concept-pricing (the Pricing page in the /concept design). All our own code.
   - THE BACKGROUND (Dec 18, Ryder: swap the Pricing and Portfolio backgrounds): frosted glass panes on the light grey
     (a Voronoi mosaic, the Portfolio idea in Pricing's colours). The pane behind the plan you look at turns cobalt
     (#2a4fc4), its seams catch white, a deep #1d3a8f glow wanders behind the panes, and the panes drift slowly.
   - THE PLAN GLOW follows what you are looking at: the pages slider (it slides along the slider with the number of pages),
     the plan card you picked or hover (at rest: the recommended plan), the included / not included panes, each refinement step, the
     tool grid. It eases there (about .6s). Computers: the pointer pulls it a little; hovering a card brightens it.
   - ONE PLAN, PICKED EVERYWHERE: the slider picks a package (price rolls), the matching card says it fits your pages,. (The receipt printer was removed, Ryder Dec 11.)
   - Phones: wider ribs, no pointer pull, the light just follows the card in the middle of the screen.
     Reduced motion: one still frame. */
(() => {
  'use strict';
  const D = document, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const mm = q => !!(window.matchMedia && matchMedia(q).matches);
  const RM = mm('(prefers-reduced-motion: reduce)');
  const FINE = mm('(hover: hover) and (pointer: fine)');
  const PLANS = [
    { n: 'Starter', pg: '1 page', price: 284, url: 'https://whop.com/checkout/plan_PI6FfWmjEqWBP/' },
    { n: 'Professional', pg: '2–3 pages', price: 568, url: 'https://whop.com/checkout/plan_nhAPjhAm2Hdoo/' },
    { n: 'Premium', pg: '4–7 pages', price: 994, url: 'https://whop.com/checkout/plan_kayas42uF3j2w/' }
  ];
  const FEATURED = 2;
  // the plan glow's strength at rest / over a card. Lower than the spec's .55 / .70 (and the deep spot .40 -> .25) so the
  // ink text sitting straight on the glass keeps 4.5:1 even where the glows overlap
  const G0 = .45, G1 = .52;
  const planFor = n => n === 1 ? 0 : n <= 3 ? 1 : 2;
  // a label that changes with the plan never pops: the new words fade up into place (.3s). `translate` (not transform),
  // so a button's own hover lift is left alone
  const swap = el => { if (!RM && el && el.animate) el.animate([{ opacity: 0, translate: '0 4px' }, { opacity: 1, translate: '0 0' }], { duration: 300, easing: 'ease-out' }); };

  const FRAG = `
#include <c3p-noise>
uniform vec2 u_c1;     // the plan glow's centre, CSS px (y up), steered from JS
uniform float u_gain;  // the plan glow's strength (G0 at rest, G1 over a card)
uniform float u_rib;   // pane size, CSS px (fixed per device)
const vec3 GROUND = vec3(.867, .867, .871);   // #ddddde
const vec3 PANE1 = vec3(.898, .898, .906);    // #e5e5e7
const vec3 ACC = vec3(.165, .310, .769);      // #2a4fc4
const vec3 DEEP = vec3(.114, .227, .561);     // #1d3a8f
const vec3 SEAM = vec3(.725, .737, .776);     // #b9bcc6
const vec3 EDGE = vec3(.800, .808, .831);     // #cccfd4 (the soft fall-off at the screen edges)
vec2 seedAt(vec2 id, float t){ return .5 + .32 * sin(t * .18 + 6.2831 * c3_hash2(id)); }
void main(){
  vec2 css = gl_FragCoord.xy / u_dpr;          // CSS px, y up
  vec2 uv = gl_FragCoord.xy / u_res;
  float t = u_time;
  vec2 p = css / u_rib;
  vec2 n = floor(p), f = fract(p);
  // the nearest pane seed (F1) and the second nearest (F2)
  vec2 mr = vec2(0.), mg = vec2(0.);
  float md = 8., md2 = 8.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j));
    vec2 r = g + seedAt(n + g, t) - f;
    float d = dot(r, r);
    if (d < md) { md2 = md; md = d; mr = r; mg = g; } else if (d < md2) md2 = d;
  }
  float f1 = sqrt(md);
  float ed = (sqrt(md2) - f1) * .5;            // distance to the pane's edge
  vec2 id = n + mg, s = p + mr;
  // the pane: pale frosted grey, a touch lighter toward its upper left, a faint bevel inside its edges
  vec3 col = mix(GROUND, PANE1, c3_hash(id + 11.7));
  col *= 1. + .025 * clamp(dot(-mr, vec2(-.6, .8)), -1., 1.);
  col = mix(col, vec3(1.), .16 * max(exp(-ed * 14.) - .061, 0.));
  // the plan glow: the pane behind the plan you look at turns cobalt (flat, like glass), with a soft white core
  vec2 Lc = u_c1 / u_rib;
  vec2 dS = s - Lc, dP = p - Lc;
  float lc = exp(-dot(dS, dS) * 1.1);
  float lp = exp(-dot(dP, dP) * 1.8) * (1. - f1 * .8);
  col = mix(col, ACC, u_gain * lc);
  col = mix(col, vec3(1.), .22 * lp);
  // a slow deep glow wandering behind the panes (37 s, 29 s)
  vec2 c2 = vec2(u_res.x / u_dpr * (.5 + .36 * sin(t * .1698 + 1.3)), u_res.y / u_dpr * (.48 + .32 * sin(t * .2167))) / u_rib;
  vec2 d2 = s - c2;
  col = mix(col, DEEP, .12 * exp(-dot(d2, d2) * .6));
  // seams: grey lines, white where the light catches them
  float lw = .55 / u_rib, aa = 1. / (u_rib * u_dpr);
  float seam = 1. - smoothstep(lw, lw + aa, ed);
  float hl = smoothstep(.3, .85, exp(-dot(dP, dP) * 1.1) * u_gain / .45);
  col = mix(col, mix(SEAM, vec3(1.), hl), seam * mix(.6, .8, hl));
  col = mix(col, EDGE, .5 * smoothstep(.45, 1.2, length(uv - .5) * 1.4));   // soft edges
  col += c3_grain(gl_FragCoord.xy, t) * .02;
  gl_FragColor = vec4(col, 1.);
}`;

  addEventListener('DOMContentLoaded', () => {
    let pick = -1;   // the plan picked anywhere on the page (-1: none yet, the glow rests on the recommended plan)
    let qd = 0, aim = () => {};   // want(): re-aim the plan glow on the next frame (aim is set up with the background)
    function want() { if (!qd && !RM) qd = requestAnimationFrame(() => { qd = 0; aim(); }); }
    let hotCard = null;
    const cards = $$('.pr-pks .zh-pk');

    /* ---------------- the pages slider ---------------- */
    const r = $('#pages'), q = $('#pick');
    let shown = 284, roll = 0, lastK = -1, lastN = -1;
    const setPick = (k, from) => {
      pick = k;
      cards.forEach((c, i) => c.classList.toggle('pr-is', i === k));
      want();
    };
    const sliderUpd = (user, via) => {
      const n = +r.value, k = planFor(n), p = PLANS[k];
      const po = $('#pages-o'), nm = $('#pick-name'), go = $('#pick-go');
      po.textContent = n + (n > 1 ? ' pages' : ' page');
      nm.textContent = p.n;
      go.textContent = 'Choose ' + p.n; go.href = p.url;
      if (lastN >= 0 && n !== lastN) swap(po);
      if (lastK >= 0 && k !== lastK) { swap(nm); swap(go); }
      lastN = n; lastK = k;
      q.style.setProperty('--v', (n - 1) / 6);
      q.dataset.band = k;
      $$('.pr-bands span', q).forEach((b, i) => b.classList.toggle('on', i === k));
      const from = shown, to = p.price; shown = to;
      cancelAnimationFrame(roll);
      if (RM || from === to) $('#pick-price').textContent = to;
      else { const t0 = performance.now(), el = $('#pick-price');
        const step = now => { const u = Math.min(1, (now - t0) / 500), e = 1 - Math.pow(1 - u, 3); el.textContent = Math.round(from + (to - from) * e); if (u < 1) roll = requestAnimationFrame(step); };
        roll = requestAnimationFrame(step); }
      if (user) {
        cards.forEach((c, i) => { const s = $('.pr-fit', c); if (s) s.textContent = i === k ? 'Fits your ' + n + (n > 1 ? ' pages' : ' page') : ''; });
        setPick(k, via);
      }
      want();
    };
    if (r) { r.addEventListener('input', () => sliderUpd(true)); sliderUpd(false); }


    /* ---------------- tool cards: a soft light under the pointer (computers) ---------------- */
    // the card's rect is read once on enter (and again after a scroll / resize), never between two writes of --lx / --ly
    if (FINE && !RM) {
      let tb = null;
      const drop = () => { tb = null; };
      addEventListener('scroll', drop, { passive: true }); addEventListener('resize', drop);
      $$('.pr-tool').forEach(c => {
        c.addEventListener('pointerenter', () => { tb = c.getBoundingClientRect(); }, { passive: true });
        c.addEventListener('pointermove', e => {
          if (!tb) tb = c.getBoundingClientRect();
          c.style.setProperty('--lx', (e.clientX - tb.left) + 'px'); c.style.setProperty('--ly', (e.clientY - tb.top) + 'px');
        }, { passive: true });
      });
    }

    /* ---------------- the background ---------------- */
    if (!window.C3BG) return;
    const W0 = innerWidth;
    const PHONE = C3BG.phone;
    // pane size in CSS px, fixed per device: about 12 panes on a computer screen, about 6 on a phone
    const rib = PHONE ? Math.sqrt(W0 * innerHeight / 5.5) : Math.min(420, Math.max(240, Math.sqrt(W0 * innerHeight / 12)));
    const c1 = [0, 0], T = [0, 0];
    let gain = G0, gainT = G0;
    // the first rest spot is worked out here, before the background starts (never inside its frame)
    restTarget(innerWidth, innerHeight); c1[0] = T[0]; c1[1] = T[1];
    const bg = C3BG.start({
      frag: FRAG,
      uniforms: { u_c1: c1, u_gain: G0, u_rib: rib },
      dprCap: 2, phoneDprCap: 1.5, phoneFps: 30, fadeMs: 600,
      onFrame(s) {
        let tx = T[0], ty = T[1];
        if (!PHONE && s.hover > 0) {   // the pointer pulls the light a little (computers)
          const px = s.pointer[0] * s.w, py = s.pointer[1] * s.h, k = .15 * s.hover;
          tx += (px - tx) * k; ty += (py - ty) * k;
        }
        const e = 1 - Math.exp(-s.dt / .25);
        c1[0] += (tx - c1[0]) * e; c1[1] += (ty - c1[1]) * e;
        gain += (gainT - gain) * (1 - Math.exp(-s.dt / .12));
        bg.uniforms.u_gain = gain;
        return !s.reduced && (Math.abs(tx - c1[0]) + Math.abs(ty - c1[1]) > .5 || Math.abs(gainT - gain) > .002);
      }
    });
    // the rest spot (and the reduced-motion still): behind the slider panel in the first screen, else a bit right of centre
    function restTarget(w, h) {
      const b = q && q.getBoundingClientRect();
      if (b && b.bottom > 0 && b.top < h) { T[0] = b.left + b.width * .5; T[1] = h - (b.top + b.height * .5); }
      else { T[0] = w * .6; T[1] = h * .55; }
    }

    // anchors: the glow goes to the visible one whose centre is nearest the middle of the screen. Rects are read only in
    // a rAF after a scroll / resize / state change (never in the background's frame).
    const anchors = $$('[data-glow]');
    const vis = new Set();
    const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); want(); }, { rootMargin: '-8% 0px -8% 0px' });
    anchors.forEach(a => io.observe(a));
    function point(a, b) {
      const kind = a.dataset.glow;
      if (kind === 'pick') { const v = +(q.style.getPropertyValue('--v') || 0), pad = Math.min(48, b.width * .12); return [b.left + pad + (b.width - 2 * pad) * v, b.top + b.height * .55]; }
      if (kind === 'tiers') {
        if (PHONE) {   // phones: the card nearest the middle of the screen
          let best = null, bd = 1e9; for (const c of cards) { const r2 = c.getBoundingClientRect(), d = Math.abs((r2.top + Math.min(r2.height, innerHeight * .6) / 2) - innerHeight / 2); if (d < bd) { bd = d; best = r2; } }
          return best ? [best.left + best.width / 2, best.top + Math.min(best.height, innerHeight * .6) / 2] : null;
        }
        const c = hotCard || cards[pick >= 0 ? pick : FEATURED]; if (!c) return null;
        const r2 = c.getBoundingClientRect(); return [r2.left + r2.width / 2, r2.top + Math.min(r2.height * .42, innerHeight * .4)];
      }
      if (kind === 'printer') return [b.left + b.width / 2, Math.max(b.top + 80, Math.min(b.bottom - 80, innerHeight * .5))];
      if (kind === 'cta') { const hd = $('.c3p-head', a), hb = hd ? hd.getBoundingClientRect() : b; return [b.left + b.width / 2, hb.top + hb.height * .3]; }   // the headline, never the footer line
      if (kind === 'tools') return [b.left + b.width / 2, Math.max(b.top + Math.min(b.height * .35, 220), Math.min(b.bottom, innerHeight * .5))];   // in among the cards, off the lede above
      if (kind === 'review') return [b.left + b.width / 2, Math.max(b.top, Math.min(b.bottom, innerHeight * .5))];
      return [b.left + b.width / 2, b.top + b.height / 2];
    }
    aim = () => {
      const h = innerHeight; let best = null, bd = 1e9, bb = null;
      vis.forEach(a => { const b = a.getBoundingClientRect(); const cy = Math.max(b.top, Math.min(b.bottom, h / 2)); const d = Math.abs(cy - h / 2) + (a.dataset.glow === 'tiers' ? -40 : 0); if (d < bd) { bd = d; best = a; bb = b; } });
      if (!best) return;
      const p = point(best, bb); if (!p) return;
      T[0] = p[0]; T[1] = (bg.h || h) - p[1];
      bg.invalidate && bg.invalidate();
    };
    addEventListener('scroll', want, { passive: true });
    addEventListener('resize', want);
    addEventListener('zs:shown', want);
    want();

    // hovering a card brightens the light and (plan cards) brings it over that card (computers)
    if (FINE && !RM) {
      $$('.pr-pks .zh-pk, .c3-care, .pr-tool, .pr-steps li, .pr-q').forEach(c => {
        c.addEventListener('pointerenter', () => { gainT = G1; if (c.classList.contains('zh-pk')) hotCard = c; want(); bg.invalidate(); });
        c.addEventListener('pointerleave', () => { gainT = G0; if (hotCard === c) hotCard = null; want(); bg.invalidate(); });
      });
    }
  });
})();
