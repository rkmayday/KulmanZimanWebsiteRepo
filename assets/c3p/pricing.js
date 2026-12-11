/* Ziman Sites, /concept-pricing (the Pricing page in the /concept design). All our own code.
   - THE BACKGROUND: reeded glass over a moving cobalt glow (spec "Pricing" in clients/zs-redesign/c3pages/backgrounds.json).
     Analytic ribs (a cylinder normal per rib) refract a low-frequency light field: the ground #ddddde, a cobalt "plan glow"
     (#2a4fc4) that JS steers, a deep #1d3a8f glow, a faint navy #0a1433 pocket and a white bloom drifting on slow
     Lissajous paths. Each colour channel is refracted a touch more than the last, so the rib edges fringe blue to white.
     The ribs never move, only the light behind them.
   - THE PLAN GLOW follows what you are looking at: the pages slider (it slides along the slider with the number of pages),
     the plan card you picked or hover (at rest: the recommended plan), the receipt printer, each refinement step, the
     tool grid. It eases there (about .6s). Computers: the pointer pulls it a little; hovering a card brightens it.
   - ONE PLAN, PICKED EVERYWHERE: the slider picks a package (price rolls), the matching card says it fits your pages, and
     the receipt printer prints it. The receipt printer: pick a package, it prints; tear it off (button, or pull it down
     with a mouse), a fresh one prints.
   - Phones: wider ribs, no pointer pull, no pulls on the paper, the light just follows the card in the middle of the screen.
     Reduced motion: one still frame, the receipt appears at once. */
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
uniform float u_rib;   // rib width, CSS px (fixed per device)
const vec3 GROUND = vec3(.867, .867, .871);   // #ddddde
const vec3 ACC = vec3(.165, .310, .769);      // #2a4fc4
const vec3 DEEP = vec3(.114, .227, .561);     // #1d3a8f
const vec3 INK = vec3(.039, .078, .200);      // #0a1433
const vec3 SEAM = vec3(.725, .737, .776);     // #b9bcc6
float gs(vec2 p, vec2 c, float k){ vec2 d = p - c; return exp(-dot(d, d) * k); }
// the light behind the glass (p in viewport heights: x 0..aspect, y 0..1)
vec3 field(vec2 p, vec2 c1, vec2 c2, vec2 c3, vec2 c4){
  vec3 col = GROUND;
  col = mix(col, ACC, u_gain * gs(p, c1, 3.5));
  col = mix(col, DEEP, .25 * gs(p, c2, 5.));
  col = mix(col, INK, .18 * gs(p, c3, 6.));
  col = mix(col, vec3(1.), .35 * gs(p, c4, 4.));
  return col;
}
void main(){
  vec2 css = gl_FragCoord.xy / u_dpr;          // CSS px, y up
  float H = u_res.y / u_dpr, asp = u_res.x / u_res.y;
  float t = u_time;
  // slow Lissajous drift (periods 23 to 41 s)
  vec2 c2 = vec2(asp * (.50 + .36 * sin(t * .2167)), .48 + .32 * sin(t * .1698 + 1.3));     // 29 s, 37 s
  vec2 c3 = vec2(asp * (.10 + .07 * sin(t * .1532)), .10 + .06 * cos(t * .2027));           // 41 s, 31 s
  vec2 c4 = vec2(asp * (.80 + .14 * sin(t * .2732 + 2.)), .80 + .12 * cos(t * .1848));     // 23 s, 34 s
  vec2 c1 = u_c1 / H;
  // the rib this pixel looks through: a cylinder, its normal nx runs -1..1 across it
  float f = fract(css.x / u_rib);
  float nx = (f - .5) * 2.;
  float o = nx * u_rib / H;                    // refraction, in viewport heights (about .72 rib per unit of nx)
  float y = css.y / H, x = css.x / H;
  vec3 col;
  col.r = field(vec2(x + o * .64, y), c1, c2, c3, c4).r;
  col.g = field(vec2(x + o * .72, y), c1, c2, c3, c4).g;
  col.b = field(vec2(x + o * .80, y), c1, c2, c3, c4).b;
  // rib shading: a soft body, a narrow highlight, a seam shadow and a hairline catch-light on the next rib's edge
  col *= .94 + .06 * cos(nx * 1.5708);
  col = mix(col, vec3(1.), pow(max(0., 1. - abs(nx - .35)), 10.) * .35);
  col = mix(col, SEAM, smoothstep(.88, 1., f) * .22);
  col = mix(col, vec3(1.), (1. - smoothstep(0., .045, f)) * .10);
  col += c3_grain(gl_FragCoord.xy, t) * .02;   // keeps the blue from banding
  gl_FragColor = vec4(col, 1.);
}`;

  addEventListener('DOMContentLoaded', () => {
    let pick = -1;   // the plan picked anywhere on the page (-1: none yet, the glow rests on the recommended plan)
    let qd = 0, aim = () => {};   // want(): re-aim the plan glow on the next frame (aim is set up with the background)
    function want() { if (!qd && !RM) qd = requestAnimationFrame(() => { qd = 0; aim(); }); }
    let hotCard = null, rcPick = null;   // rcPick(k): the receipt printer's package (set up below)
    const cards = $$('.pr-pks .zh-pk');

    /* ---------------- the pages slider ---------------- */
    const r = $('#pages'), q = $('#pick');
    let shown = 284, roll = 0, lastK = -1, lastN = -1;
    const setPick = (k, from) => {
      pick = k;
      cards.forEach((c, i) => c.classList.toggle('pr-is', i === k));
      if (from !== 'rc') rcPick && rcPick(k);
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

    /* ---------------- the receipt printer ---------------- */
    const paper = $('#rc-paper'), feed = $('.pr-feed'), pr = $('.pr-printer'), rcGo = $('#rc-go'), segBtns = $$('.pr-seg button');
    if (paper && feed && pr) {
      let cur = Math.max(0, segBtns.findIndex(b => b.getAttribute('aria-pressed') === 'true')), order = 1, busy = false, seen = false, timer = 0;
      const money = v => '$' + v.toFixed(2);
      const when = () => { const d = new Date(); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase().replace(',', '') + ' · ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); };
      const L = (a, b, cls) => '<div class="rl' + (cls ? ' ' + cls : '') + '"><span>' + a + '</span>' + (b ? '<span>' + b + '</span>' : '') + '</div>';
      const SEP = '<div class="rsep"></div>';
      const body = k => { const p = PLANS[k];
        return L('ZIMAN SITES', '', 'c h') + L('Custom websites, built to order', '', 'c m') + L('ORDER Nº ' + String(order).padStart(4, '0'), '', 'c m') + L(when(), '', 'c m') + SEP
          + L(p.n.toUpperCase() + ' WEBSITE', p.pg.toUpperCase()) + L('Paid once', money(p.price), 'm') + SEP
          + L('Design and code for your site', 'INCL') + L('Concept, iteration, delivery', 'INCL') + L('Three rounds of refinement', 'INCL')
          + L('Domain registration*', 'INCL') + L('First-year domain under $20', '$0.00') + SEP
          + L('TOTAL', money(p.price), 't') + L('MONTHLY', '$0.00') + SEP
          + L('NOT ON THIS RECEIPT', '', 'm') + L('Hosting: you choose where it lives', '', 'w') + L('Maintenance: optional Care Plan, $48/mo', '', 'w')
          + L('Domain renewal after the first year', '', 'w') + L('Domains $20+: registrar cost +20%, paid by a separate Whop invoice once you approve the quote', '', 'w m') + SEP
          + L('* once you approve our quote', '', 'm') + '<div class="rbar"></div>' + L('THANK YOU · ZIMANSITES.COM', '', 'c')
          + '<span class="rstamp">PAID ONCE</span>'; };
      const fh = v => feed.style.setProperty('--fh', v + 'px');
      const done = () => { busy = false; pr.classList.remove('busy'); const s = $('.rstamp', paper); if (s) s.classList.add('on'); want(); };
      const print = () => {
        clearTimeout(timer); busy = true; pr.classList.add('busy');
        paper.classList.remove('fall'); paper.style.transition = 'none'; paper.style.transform = '';
        paper.innerHTML = body(cur);
        const lines = [...paper.children].filter(el => !el.classList.contains('rstamp'));
        const ends = lines.map(el => el.offsetTop + el.offsetHeight), full = paper.offsetHeight + 12;
        const tl = $('.rl.t', paper); paper.style.setProperty('--st', (tl.offsetTop - 10) + 'px');
        if (RM) { feed.style.transition = 'none'; fh(full); done(); return; }
        let i = 0; feed.style.transition = 'height .12s linear'; fh(28);
        const step = () => {
          if (i >= lines.length) { fh(full); timer = setTimeout(done, 180); return; }
          fh(ends[i] + 12); lines[i].classList.add('ink'); i++; timer = setTimeout(step, 36 + Math.random() * 30);
        };
        step();
      };
      const rewind = cb => { if (RM) return cb(); clearTimeout(timer); feed.style.transition = 'height .34s cubic-bezier(.6,0,.4,1)'; fh(0); timer = setTimeout(cb, 360); };
      rcPick = (k, user) => {
        if (k === cur && seen && !busy) return;
        cur = k;
        segBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === k)));
        $('.pr-seg').style.setProperty('--k', k);
        const lbl = 'Choose ' + PLANS[k].n + ' · $' + PLANS[k].price;
        rcGo.href = PLANS[k].url; if (rcGo.textContent !== lbl) { rcGo.textContent = lbl; swap(rcGo); }
        if (seen) rewind(print);
        if (user) {
          // one plan everywhere: the hero slider moves to a page count that buys this package (its price rolls)
          if (r && planFor(+r.value) !== k) { r.value = [1, 2, 4][k]; sliderUpd(true, 'rc'); }
          else setPick(k, 'rc');
        }
      };
      $('.pr-seg').style.setProperty('--k', cur);
      segBtns.forEach((b, k) => b.addEventListener('click', () => rcPick(k, true)));
      new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting && !seen) { seen = true; io.disconnect(); print(); } }), { threshold: .2 }).observe(pr);
      const tear = () => {
        if (busy || !seen) return; busy = true; clearTimeout(timer);
        if (RM) { order++; print(); return; }
        feed.style.transition = 'none'; fh(paper.offsetHeight + 700); paper.style.transition = 'none'; void paper.offsetWidth; paper.classList.add('fall');
        timer = setTimeout(() => { order++; fh(0); paper.classList.remove('fall'); timer = setTimeout(print, 240); }, 840);
      };
      $('.pr-tear') && $('.pr-tear').addEventListener('click', tear);
      if (FINE && !RM) {
        let y0 = null, dy = 0;
        paper.addEventListener('pointerdown', e => { if (busy || e.button > 0) return; y0 = e.clientY; dy = 0; paper.setPointerCapture(e.pointerId); paper.style.transition = 'none'; feed.style.transition = 'none'; fh(paper.offsetHeight + 700); });
        paper.addEventListener('pointermove', e => { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); paper.style.transform = 'translateY(' + (dy * .5).toFixed(1) + 'px) rotate(' + (dy * .018).toFixed(2) + 'deg)'; });
        const up = () => {
          if (y0 === null) return; y0 = null;
          if (dy > 120) { paper.style.transform = ''; busy = false; tear(); }
          else { paper.style.transition = 'transform .4s cubic-bezier(.2,.8,.2,1)'; paper.style.transform = ''; setTimeout(() => { if (!busy) fh(paper.offsetHeight + 12); }, 400); }
        };
        paper.addEventListener('pointerup', up); paper.addEventListener('pointercancel', up);
        paper.classList.add('grab');
      } else { const n = $('.pr-rc-note'); if (n) n.remove(); }
    }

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
    // rib width in CSS px, fixed per device: about 34 ribs across a 1440 screen, about 16 across a phone
    const rib = PHONE ? Math.max(20, Math.min(30, W0 / 16)) : Math.max(34, Math.min(60, W0 / 34));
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
