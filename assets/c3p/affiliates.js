/* Ziman Sites, /concept-affiliates. Our own code, written from the "Affiliates" spec in clients/zs-redesign/c3pages/backgrounds.json
   (never anyone else's): a 1-bit dithered ripple field in two navy inks. One share spreads outward in rings: word of mouth.
   - the field: v = .5 + .5 sin(18 r - phase) around one source S0, with a slow noise wobble on r; ordered 8x8 Bayer dither
     (computed in the shader, no texture) into 3 inks #0a1433 / #1d3a8f / #2a4fc4, white #e8ecf5 only on the innermost crest;
   - it is drawn at ONE canvas pixel per block (3 CSS px on a computer, 2 on a phone: a fixed render scale set once at load,
     an integer number of screen pixels per block) and blown up with hard pixel edges by CSS, so it costs next to nothing;
   - S0 sits behind the 20% mark in the hero and glides over to your total once the earnings calculator comes in;
     hovering a "Become an affiliate" button speeds the rings up (1.4 -> 2.0, eased; the phase is integrated, so no jump);
   - extra sources (up to 4 live, an old one fades out, never cut): a click or tap anywhere, each section as it comes in
     (a soft ring from the middle of the screen), each change on the calculator (from the total). Each fades in over .4 s,
     spreads and dies away over about 6 s;
   - the ink is quieter behind the hero's words and the content column, so the words always read;
   - phones: 2 px blocks, 30 fps, taps still ripple; reduced motion: one still frame, a tap draws one ring that fades in and
     out again, then stops.
   Plus the page itself: the hero comes in when the loader lifts, the calculator (live page's maths), one lit pixel per
   customer, numbers that count instead of jumping, labels that fade when they change, and FAQ answers that ease open. */
(() => {
  'use strict';
  const FRAG = `
#include <c3p-noise>
uniform vec2 u_s0;      // the main source (CSS px, y up)
uniform float u_unit;   // CSS px per field unit
uniform float u_phase;  // the rings' phase (integrated in JS, so a speed change never jumps)
uniform float u_amp;    // the main field's strength
uniform float u_crest;  // 0..1, the white crest around S0
uniform vec2 u_cr;      // the crest's band: from the disc's edge out to here (CSS px)
uniform float u_near;   // 0..1, S0 sits behind the calculator: its surroundings stay loud
uniform vec4 u_src[6];  // extra sources: x, y (CSS px, y up), age (s), amplitude
uniform vec4 u_q;       // the hero's words: x0, y0, x1, y1 (CSS px, y up), quiet behind them
uniform vec3 u_col;     // the content column x0, x1, and the y (up) under which the column is quiet
uniform float u_qk;     // how much ink is left where it is quiet (.3 on a computer, .15 on a phone: near-plain navy under the copy)

const vec3 INK0 = vec3(.039, .078, .200);   // #0a1433
const vec3 INK1 = vec3(.114, .227, .561);   // #1d3a8f
const vec3 INK2 = vec3(.165, .310, .769);   // #2a4fc4
const vec3 CREST = vec3(.910, .925, .961);  // #e8ecf5

float bayer2(vec2 a) { a = mod(floor(a), 2.); return fract(a.x * .5 + a.y * .75); }
float bayer4(vec2 a) { return bayer2(.5 * a) * .25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(.5 * a) * .25 + bayer2(a); }
float boxq(vec2 p, vec4 r, float f) { vec2 d = max(max(r.xy - p, p - r.zw), 0.); return 1. - smoothstep(0., f, length(d)); }

void main() {
  vec2 px = gl_FragCoord.xy / u_dpr;
  vec2 p = px / u_unit;
  float t = u_time;
  float wob = c3_noise(p * 2. + vec2(t * .2, -t * .13)) - .5;

  // the main source
  float r0 = length(p - u_s0 / u_unit) + .075 * wob;
  float v = .5 + .5 * sin(r0 * 18. - u_phase);

  // quiet behind the words
  float cx = max(max(u_col.x - px.x, px.x - u_col.y), 0.);
  float cq = (1. - smoothstep(0., 110., cx)) * (1. - smoothstep(u_col.z - 90., u_col.z + 90., px.y));
  float quiet = max(boxq(px, u_q, 110.), cq * .9);
  quiet *= 1. - u_near * exp(-r0 * r0 * 7.);
  float V = v * mix(1., u_qk, quiet) * u_amp;

  // the extra rings
  float e = 0.;
  for (int i = 0; i < 6; i++) {
    vec4 s = u_src[i];
    if (s.w <= 0.) continue;
    float d = length(p - s.xy / u_unit) + .05 * wob;
    float a = s.z, front = a * .35;
    float env = s.w * exp(-a / 6.) * smoothstep(0., .4, a) * (1. - smoothstep(14., 20., a));
    e += env * sin(d * 18. - a * 3.) * exp(-max(d - front, 0.) * 6.) * exp(-max(front - d, 0.) * 1.6);
  }
  V += e * mix(1., u_qk + .05, quiet);

  // ordered dither into the three inks (every boundary is a dither ramp, never a hard edge)
  float b = bayer8(gl_FragCoord.xy) + 1. / 128.;
  float L = floor(clamp(V * 2.2 + b - .62, 0., 2.999));
  vec3 col = L < .5 ? INK0 : (L < 1.5 ? INK1 : INK2);
  float w = u_crest * (1. - smoothstep(u_cr.x, u_cr.y, r0 * u_unit)) * smoothstep(.55, .92, v);   // the crest breaks white around the 20% mark only
  if (w > fract(b + .5)) col = CREST;
  gl_FragColor = vec4(col, 1.);
}
`;

  const D = document, W = window, html = D.documentElement;
  const RM = !!(W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const sm = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);

  addEventListener('DOMContentLoaded', () => {
    const body = D.body;
    const $ = id => D.getElementById(id);

    // ---------- the hero comes in when the loader lifts ----------
    let on = false;
    const go = () => { if (on) return; on = true; requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('af-on'))); };
    if (html.classList.contains('loading')) { addEventListener('zs:shown', go, { once: true }); setTimeout(go, 11000); } else go();

    // ---------- the page's geometry (document CSS px), measured on resize only: the frame never reads layout ----------
    const node = D.querySelector('.af-disc'), copy = D.querySelector('.af-copy'), hero = D.querySelector('.af-hero');
    const total = $('refs-out'), earn = $('earnings');
    const G = { cr: [60, 150], node: [0, 0], total: [0, 0], earnTop: 1e9, copy: [0, 0, 0, 0], heroBot: 0 };
    const docRect = el => { const r = el.getBoundingClientRect(); return [r.left, r.top + scrollY, r.right, r.bottom + scrollY]; };
    const measure = () => {
      if (node) { const r = docRect(node), rad = (r[2] - r[0]) / 2; G.node = [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2]; G.cr = [rad, rad + (C3BG.phone ? 30 : 84)]; }
      if (total) { const r = docRect(total); G.total = [r[0] + Math.min(r[2] - r[0], 260) / 2, (r[1] + r[3]) / 2]; }
      if (earn) G.earnTop = docRect(earn)[1];
      if (copy) G.copy = docRect(copy);
      if (hero) G.heroBot = docRect(hero)[3];
      if (bg) bg.invalidate();
    };

    // ---------- the extra sources: {x, y (document px), born (ms), amp, fade, dying} ----------
    const srcs = [], SRC = new Float32Array(24);
    const MAXLIVE = 4, SLOTS = 6;
    let scroll0 = scrollY;   // reduced motion: everything stays where the one still frame drew it
    const spawn = (x, y, amp) => {
      if (!bg || !bg.ok) return;
      const now = performance.now();
      const live = srcs.filter(s => !s.dying);
      if (live.length >= MAXLIVE) live[0].dying = true;               // the oldest fades out (.4 s), never cut
      if (srcs.length >= SLOTS) {                                     // no free slot: drop the faintest one (nearly gone)
        let k = 0; srcs.forEach((s, i) => { if (s.fade < srcs[k].fade) k = i; }); srcs.splice(k, 1);
      }
      srcs.push({ x, y, born: now, amp, fade: 1, dying: false, rm: RM });
      if (RM) bg.burst(700); else bg.invalidate();
    };

    // ---------- the field ----------
    let phase = 0, speed = 1.4, speedT = 1.4, near = 0, nearT = 0, first = true;
    const S0 = [0, 0];
    // the uniforms the frame writes, allocated once and written in place (no garbage every frame)
    const US0 = new Float32Array(2), UQ = new Float32Array(4), UCOL = new Float32Array([0, 0, -1e4]), UCR = new Float32Array([60, 150]);
    const B = C3BG.phone ? 2 : 3;
    const blockDev = Math.max(1, Math.round(B * (W.devicePixelRatio || 1)));   // a whole number of screen pixels per block
    const bg = W.C3BG ? C3BG.start({
      frag: FRAG,
      uniforms: { u_s0: US0, u_unit: 900, u_phase: 0, u_amp: 1, u_crest: 1, u_cr: UCR, u_near: 0, u_src: SRC, u_q: UQ, u_col: UCOL, u_qk: W.C3BG && C3BG.phone ? .15 : .3 },
      dprCap: 8, phoneDprCap: 8, scale: 1 / blockDev, phoneFps: 30, nativeScroll: true, fadeMs: 500, stillTime: 2,
      onFrame(s, bg) {
        const sc = RM ? scroll0 : s.scroll, h = s.h;
        const U = bg.uniforms;
        U.u_unit = Math.min(h, s.w * 1.15);
        // S0: behind the 20% mark, or behind your total once the calculator comes in (eased in the document, so the
        // rings travel with the page while it scrolls and only glide when the anchor changes)
        nearT = !RM && sc + h * .62 > G.earnTop ? 1 : 0;
        const tgt = nearT ? G.total : G.node;
        if (first || RM) { S0[0] = tgt[0]; S0[1] = tgt[1]; near = nearT; first = false; }
        else {
          const k = 1 - Math.exp(-s.dt / .55);
          S0[0] += (tgt[0] - S0[0]) * k; S0[1] += (tgt[1] - S0[1]) * k; near += (nearT - near) * k;
        }
        US0[0] = S0[0]; US0[1] = h - (S0[1] - sc);
        U.u_near = near; U.u_crest = 1 - near; UCR[0] = G.cr[0]; UCR[1] = G.cr[1];
        // the rings' speed eases (.4 s) and the phase is integrated: a change of speed never makes the rings jump
        speed += (speedT - speed) * (1 - Math.exp(-s.dt / .4));
        if (!RM) phase += s.dt * speed;
        U.u_phase = RM ? 2.2 : phase;
        // quiet behind the hero's words and the content column under the hero
        const c = G.copy;
        UQ[0] = c[0]; UQ[1] = h - (c[3] - sc); UQ[2] = c[2]; UQ[3] = h - (c[1] - sc);
        const colL = Math.max(16, (s.w - 1240) / 2 + 24);
        UCOL[0] = colL; UCOL[1] = s.w - colL; UCOL[2] = h - (G.heroBot - sc);
        // the extra sources
        const now = s.now;
        let busy = false;
        for (let i = srcs.length - 1; i >= 0; i--) {
          const q = srcs[i], age = (now - q.born) / 1000;
          if (q.dying) q.fade = Math.max(0, q.fade - s.dt / .4);
          if (q.rm ? age > .65 : (age > 20 || q.fade <= 0)) srcs.splice(i, 1);
        }
        SRC.fill(0);
        srcs.forEach((q, i) => {
          const age = (now - q.born) / 1000;
          let a = q.amp * q.fade, sa = age;
          if (q.rm) { a *= age < .3 ? sm(age / .3) : 1 - sm((age - .3) / .3); sa = 1.4; }   // one ring, in and out, no motion
          SRC[i * 4] = q.x; SRC[i * 4 + 1] = h - (q.y - sc); SRC[i * 4 + 2] = sa; SRC[i * 4 + 3] = Math.max(0, a);
          busy = true;
        });
        return busy && RM;
      }
    }) : null;

    measure();
    // touch screens: the address bar sliding fires resize while scrolling but changes nothing here (the ResizeObserver
    // on the body catches real layout changes), so only a new width re-measures
    const TOUCH = !!(W.matchMedia && matchMedia('(hover: none), (pointer: coarse)').matches);
    let lastW = innerWidth;
    const onResize = () => { if (TOUCH && innerWidth === lastW) return; lastW = innerWidth; measure(); };
    addEventListener('load', measure); addEventListener('resize', onResize); addEventListener('zs:remeasure', measure); addEventListener('zs:shown', measure);
    D.fonts && D.fonts.ready && D.fonts.ready.then(measure);
    if (W.ResizeObserver) { let q = 0; new ResizeObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; measure(); }); }).observe(body); }

    // ---------- a click or tap anywhere sends a ring (not on links, buttons, fields or the menus) ----------
    const HOT = 'a, button, input, select, textarea, label, summary, details .a, .nav, .drawer, .setp, .stp, footer, [role=dialog]';
    D.addEventListener('click', e => {
      if (!on || e.defaultPrevented || (e.target.closest && e.target.closest(HOT))) return;
      if (body.classList.contains('menu-open')) return;
      spawn(e.clientX, e.clientY + (RM ? scroll0 : scrollY), C3BG.phone ? .85 : .9);
    });

    // ---------- each section that comes in sends one soft ring from the middle of the screen ----------
    if (!RM && 'IntersectionObserver' in W) {
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting || !on) return;
        io.unobserve(e.target);
        spawn(innerWidth / 2, scrollY + innerHeight / 2, .6);
      }), { threshold: .22 });
      const watch = () => D.querySelectorAll('[data-ring]').forEach(s => io.observe(s));
      if (on) watch(); else addEventListener('zs:shown', () => setTimeout(watch, 600), { once: true });
      if (!html.classList.contains('loading')) setTimeout(watch, 900);
    }

    // ---------- hovering a "Become an affiliate" button speeds the rings up (and the 20% mark answers) ----------
    if (C3BG.fine) D.querySelectorAll('.af-go').forEach(a => {
      a.addEventListener('pointerenter', () => { speedT = 2; if (a.closest('.af-hero')) body.classList.add('af-hot'); });
      a.addEventListener('pointerleave', () => { speedT = 1.4; body.classList.remove('af-hot'); });
    });

    // ---------- the earnings calculator (the live page's maths) ----------
    const r = $('refs');
    if (r) {
      let rate = 113.6, shown = null, tween = 0, lastRing = 0;
      const money = v => '$' + v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const px = $('coins');
      const cells = [];
      if (px) for (let i = 0; i < 30; i++) { const c = D.createElement('i'); px.appendChild(c); cells.push(c); }
      let lit = 0;
      const light = n => {
        const a = lit; lit = n;
        cells.forEach((c, i) => {
          const was = i < a, now = i < n;
          if (was === now) return;
          const k = n > a ? i - a : a - 1 - i;            // the new ones light one after another
          c.style.setProperty('--w', Math.min(k * .025, .3) + 's');
          c.classList.toggle('on', now);
        });
      };
      // the total counts to its new value (.4 s) instead of jumping
      const count = to => {
        if (shown === null || RM) { shown = to; total.textContent = money(to); return; }
        const from = shown, t0 = performance.now();
        cancelAnimationFrame(tween);
        const step = now => {
          const k = Math.min(1, (now - t0) / 400), e = 1 - Math.pow(1 - k, 3);
          shown = from + (to - from) * e; total.textContent = money(Math.round(shown * 100) / 100);
          if (k < 1) tween = requestAnimationFrame(step); else { shown = to; total.textContent = money(to); }
        };
        tween = requestAnimationFrame(step);
      };
      // a label that changes fades out and back in (.3 s), never an instant swap
      const swap = (el, text) => {
        if (!el || el.textContent === text) return;
        if (RM) { el.textContent = text; return; }
        el.classList.add('af-x');
        setTimeout(() => { el.textContent = text; el.classList.remove('af-x'); }, 160);
      };
      const nEl = $('refs-n');
      const nudge = () => { if (!RM && nEl.animate) nEl.animate([{ opacity: .35, transform: 'translateY(3px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
      const ring = amp => {
        const t = performance.now(); if (t - lastRing < 320) return; lastRing = t;
        spawn(G.total[0], G.total[1], amp);
      };
      const upd = (user) => {
        const n = +r.value;
        if (nEl.textContent !== String(n)) { nEl.textContent = n; if (user) nudge(); }
        r.style.setProperty('--p', ((n - +r.min) / (+r.max - +r.min) * 100).toFixed(2) + '%');
        count(n * rate);
        light(n);
      };
      D.querySelectorAll('.calc-pkgs [data-commission]').forEach(btn => btn.addEventListener('click', () => {
        rate = parseFloat(btn.dataset.commission);
        D.querySelectorAll('.calc-pkgs [data-commission]').forEach(o => o.setAttribute('aria-pressed', o === btn));
        swap($('refs-pkg'), btn.dataset.label); swap($('refs-rate'), money(rate));
        upd(true); ring(.65);
      }));
      r.addEventListener('input', () => { upd(true); ring(.45); });
      upd(false);
    }

    // ---------- FAQ: each answer eases open and closed (height + fade), never a pop ----------
    D.querySelectorAll('.af-qs details').forEach(d => {
      const s = d.querySelector('summary'), a = d.querySelector('.a');
      if (!s || !a || !a.animate) return;
      let anim = null;
      s.addEventListener('click', e => {
        e.preventDefault();
        const opening = !d.open || d.classList.contains('af-closing');
        // a closed <details> still lays its answer out in Chrome, so measure only when it is really open (else open from 0)
        const from = (d.open || d.classList.contains('af-closing')) ? a.getBoundingClientRect().height : 0;
        if (anim) anim.cancel();
        const dur = RM ? 200 : 420, ease = 'cubic-bezier(.2,.8,.2,1)';
        if (opening) {
          d.classList.remove('af-closing'); d.classList.add('af-open'); d.open = true;
          const to = a.scrollHeight;
          anim = a.animate(RM ? [{ opacity: 0 }, { opacity: 1 }] : [{ height: (d.open && from ? from : 0) + 'px', opacity: from ? 1 : 0 }, { height: to + 'px', opacity: 1 }], { duration: dur, easing: ease });
          anim.onfinish = () => { anim = null; };
        } else {
          d.classList.add('af-closing');
          anim = a.animate(RM ? [{ opacity: 1 }, { opacity: 0 }] : [{ height: from + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: RM ? 200 : 340, easing: ease, fill: 'forwards' });
          anim.onfinish = () => { d.open = false; d.classList.remove('af-closing', 'af-open'); anim.cancel(); anim = null; };
        }
      });
    });
  });
})();
