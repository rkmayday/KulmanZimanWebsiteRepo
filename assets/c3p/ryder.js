/* Ziman Sites, /concept-ryder ("TOTALITY"). Our own code, written from scratch from the "Ryder" spec in
   clients/zs-redesign/c3pages/backgrounds.json (no Scrolltide code): a navy total eclipse that is the page's one light.
   - the opening (on zs:shown): the black moon slides into alignment over the business card, a diamond bead glints at
     second contact, the rim ignites (blue inner edge, white core, pale ice fringe) and the corona unfurls; the card comes
     up out of the dark, the name rises and the signature writes itself;
   - third contact: the first scroll breaks the alignment (the rim thickens on one side, a bead flares), then the light
     lets go of the card, falls straight down the empty card column (desktop) and rides the story's spine at reading
     height; each real date that reaches it pulses the rim, the bead flares at "Now", the corona swells at "Next";
   - the work: the light returns as a big key light whose rim arcs across the upper right;
   - the finale: a second totality closes around "Work with Ryder.", then the eclipse fades into the footer;
   - desktop pointer: the corona leans toward the pointer and the moon shifts a few px away; contact buttons make it
     breathe wider; flipping the card sweeps the bead round the rim in step with the turn, with a flare as it goes edge-on.
   Performance: one fixed canvas through C3BG, one fragment, the fbm only inside the corona's annulus, no layout reads in
   the frame (rects are measured on resize / load / fonts / ResizeObserver and kept as page numbers), fixed DPR caps.
   Phones: calmer (no pointer, slow idle ray turn, smaller rider), 30 fps. Reduced motion: still frames (redrawn on scroll
   so the still eclipse stays behind the card). No WebGL: the CSS rings in ryder.css. */
(() => {
  'use strict';
  const FRAG = `
#include <c3p-noise>
uniform vec2 u_c;      // the sun's centre (CSS px, y up)
uniform float u_R;     // the moon's radius (CSS px)
uniform vec2 u_off;    // the moon's offset from the sun (CSS px)
uniform float u_L;     // corona length (CSS px)
uniform float u_glow;  // the whole light, 0..1
uniform float u_rim;   // rim gain (flashes to 1.55 at ignition)
uniform float u_cor;   // corona gain
uniform vec3 u_bead;   // diamond bead: angle (rad), strength, size
uniform vec2 u_ptr;    // pointer (CSS px, y up)
uniform float u_lean;  // 0..1, the corona leans toward the pointer
uniform float u_spin;  // phones: slow idle turn of the rays
uniform vec4 u_g[3];   // text guards (CSS px rects, y up): the light dims under the words

const vec3 FA = vec3(.039, .078, .200);   // #0a1433
const vec3 FB = vec3(.020, .039, .110);   // #050a1c
const vec3 DK = vec3(.012, .024, .059);   // #03060f
const vec3 NAVY = vec3(.114, .227, .561); // #1d3a8f
const vec3 BLUE = vec3(.165, .310, .769); // #2a4fc4
const vec3 PALE = vec3(.788, .831, .961); // #c9d4f5
const vec3 ICE = vec3(.910, .925, .961);  // #e8ecf5

float guard(vec2 f) {
  float g = 0.;
  for (int i = 0; i < 3; i++) {
    vec4 r = u_g[i];
    vec2 d = max(r.xy - f, f - r.zw);
    float o = length(max(d, 0.)) + min(max(d.x, d.y), 0.);
    g = max(g, 1. - smoothstep(0., 56., o));
  }
  return g;
}

void main() {
  vec2 f = gl_FragCoord.xy / u_dpr;
  vec2 S = u_res / u_dpr;
  float md = min(S.x, S.y);
  vec2 ps = f - u_c; float rs = length(ps);
  vec2 pm = ps - u_off; float rm = length(pm);
  float R = max(u_R, 1.);
  float g = u_glow;

  // the field: navy near the light, deeper toward the edges; a soft screen vignette
  vec3 col = mix(FA, FB, mix(1., smoothstep(.12, 1.05, rs / md), g));
  vec2 q = f / S - .5;
  col *= 1. - .25 * smoothstep(.3, .85, length(q * vec2(1.05, 1.)));

  if (g > .001) {
    float disc = 1. - smoothstep(R - .9, R + .9, rm);
    float dim = mix(1., .14, guard(f));
    vec3 lit = vec3(0.);
    float dr = rs - R;
    float w = clamp(R * .011, 1.2, 4.2);

    // corona: streaky rays from a polar fbm sampled on a circle (wrap-safe), only inside its annulus
    if (u_cor > .001 && dr > -w * 4. && dr < u_L * 5.5) {
      vec2 dir = ps / max(rs, 1e-3);
      float sp = u_spin * u_time * .05;
      vec2 d2 = mat2(cos(sp), sin(sp), -sin(sp), cos(sp)) * dir;
      float rr = log(1. + max(dr, 0.) / u_L);
      float n = c3_fbm3(d2 * 3.3 + vec2(rr * .85 - u_time * .035, rr * .45 + u_time * .022));
      float rays = .34 + .66 * n * n * 1.6;
      float fall = exp(-max(dr, 0.) / u_L);
      vec2 pd = u_ptr - u_c;
      float lean = 1. + .35 * u_lean * max(dot(dir, pd / max(length(pd), 1.)), 0.);
      float c = fall * rays * lean * u_cor;
      lit += mix(NAVY, BLUE, clamp(c * 1.2, 0., 1.)) * c * .62;
      lit += ICE * exp(-max(dr, 0.) / (u_L * .2 + 2.)) * .3 * u_cor * (.75 + .5 * n);
    }

    // the rim, with a chromatic fringe; brighter where the sun's limb is nearer (an offset moon thickens one side)
    float sunlit = exp(-max(rs - R + 1.5, 0.) / (w * 3.));
    float x = rm - R;
    vec3 rim = BLUE * exp(-pow((x + w * .9) / (w * .8), 2.)) * 1.15
             + vec3(1.) * exp(-pow(x / (w * .55), 2.))
             + PALE * exp(-pow((x - w * 1.25) / (w * 1.05), 2.)) * .7;
    rim *= u_rim * sunlit;
    // the uncovered sliver of the sun when the moon is off centre
    rim += vec3(.93, .95, 1.) * (1. - disc) * (1. - smoothstep(R - 2.3, R - .7, rs)) * min(u_rim, 1.2);

    // the diamond bead with a soft 4-point starburst
    if (u_bead.y > .001) {
      vec2 bp = u_off + (R + w * .3) * vec2(cos(u_bead.x), sin(u_bead.x));
      vec2 d = ps - bp; float dd = length(d); float s = u_bead.z;
      if (dd < 180. * s) {
        float core = exp(-dd * dd / (18. * s * s));
        float halo = exp(-dd * dd / (968. * s * s)) * .32;
        vec2 qd = mat2(.7071, .7071, -.7071, .7071) * d;
        float spk = exp(-abs(qd.x) / (1.1 * s) - abs(qd.y) / (46. * s)) + exp(-abs(qd.y) / (1.1 * s) - abs(qd.x) / (46. * s));
        spk += .5 * (exp(-abs(d.x) / (.9 * s) - abs(d.y) / (24. * s)) + exp(-abs(d.y) / (.9 * s) - abs(d.x) / (24. * s)));
        rim += (vec3(1.) * (core * 1.35 + spk * .55) + mix(BLUE, PALE, .55) * halo) * u_bead.y;
      }
    }

    col = mix(col, DK, disc * clamp(g * 2.5, 0., 1.));
    col += lit * (1. - disc) * g * dim;
    col += rim * g * dim;
  }
  col += c3_grain(gl_FragCoord.xy, u_time) * .03;
  gl_FragColor = vec4(col, 1.);
}
`;

  const D = document, W = window, html = D.documentElement;
  const cl = (x, a, b) => x < a ? a : x > b ? b : x;
  const ss = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => a + (b - a) * t;
  const eoc = t => 1 - Math.pow(1 - cl(t, 0, 1), 3);
  const bump = (x, c, w) => Math.exp(-((x - c) / w) * ((x - c) / w));
  const ease = (v, t, dt, tau) => v + (t - v) * (1 - Math.exp(-dt / tau));
  const DEG = Math.PI / 180;

  addEventListener('DOMContentLoaded', () => {
    const mm = q => !!(W.matchMedia && matchMedia(q).matches);
    const RM = mm('(prefers-reduced-motion: reduce)');
    const FINE = W.C3BG ? C3BG.fine : mm('(hover: hover) and (pointer: fine)');
    const PHONE = W.C3BG ? C3BG.phone : (mm('(max-width: 767px)') || mm('(pointer: coarse)'));
    const body = D.body;
    const $ = s => D.querySelector(s), $$ = s => [...D.querySelectorAll(s)];

    const cardBox = $('#rz-card'), tilt = $('#rz-tilt'), flipEl = $('#flip'), flipBtn = $('#flip-btn'), txt = $('#rz-txt');
    const nodes = $$('.rz-node'), items = $$('.rz-it'), tl = $('#timeline');
    const sup = $('.rz-super'), dates = $$('.rz-dates > span'), counts = $$('.rz-cn > span');
    const work = $('#work'), whead = $('#rz-whead'), fmeta = $('.rz-fmeta'), more = $('.rz-more'), storyHead = $('.rz-story .rz-head');
    const end = $('.rz-end'), ringD = $('.rz-ringd'), ringM = $('.rz-ringm'), endOut = $('.rz-endout'), foot = $('footer.zf');
    const sign = $('.rz-sign');

    // ---------- state the frame reads (events and measuring write plain numbers) ----------
    const M = { ok: false };
    const st = { x: 0, y: 0, R: 300, L: 120, rim: 0, cor: 0, ox: 0, oy: 0, bA: 0, bS: 0, bZ: 1, lean: 0, swell: 0, sg: 1, station: 'hero', init: false };
    const G = new Float32Array(12);
    let t0 = -1, swellT = 0, pulseAt = -1e9, flareAt = -1e9, nextAt = -1e9;
    const fl = { a: 0, from: 0, to: 0, at: -1e9, dur: 900, on: false, run: false };

    // ---------- the background ----------
    const bg = W.C3BG ? C3BG.start({
      frag: FRAG,
      uniforms: { u_c: [0, 0], u_R: 300, u_off: [0, 0], u_L: 120, u_glow: 1, u_rim: 0, u_cor: 0, u_bead: [0, 0, 1], u_ptr: [0, 0], u_lean: 0, u_spin: PHONE ? 1 : 0, u_g: G },
      dprCap: 2, phoneDprCap: 1.5, scale: 1, phoneFps: 30, fadeMs: 700,
      onDemand: true, idleFps: 30, phoneIdleFps: 20, pointerEase: .3,
      onFrame
    }) : null;

    // ---------- measuring (on load, resize, fonts, layout changes; never inside the frame) ----------
    const docRect = el => { const b = el.getBoundingClientRect(), y = scrollY; return [b.left, b.top + y, b.right, b.bottom + y]; };
    function measure() {
      if (!cardBox) return;
      const c = docRect(cardBox);
      M.cx = (c[0] + c[2]) / 2; M.cy = (c[1] + c[3]) / 2; M.cw = c[2] - c[0]; M.ch = c[3] - c[1];
      M.vh = innerHeight; M.vw = innerWidth;
      if (nodes.length) {
        const a = docRect(nodes[0]), b = docRect(nodes[nodes.length - 1]);
        M.sx = (a[0] + a[2]) / 2; M.st = (a[1] + a[3]) / 2; M.sb = (b[1] + b[3]) / 2;
        if (tl) tl.style.setProperty('--rz-lh', Math.max(0, M.sb - M.st) + 'px');
      }
      M.split = Math.abs(M.sx - M.cx) < 40;   // desktop: the spine runs straight down under the card
      M.work = work ? docRect(work)[1] : 1e9;
      const ring = ringM && ringM.offsetWidth ? ringM : ringD;
      if (ring) { const r = docRect(ring); M.ex = (r[0] + r[2]) / 2; M.ey = (r[1] + r[3]) / 2; M.eR = (r[2] - r[0]) / 2; }
      M.foot = foot ? docRect(foot)[1] : 1e9;
      M.guards = [txt, storyHead, whead, fmeta, more, ringM && ringM.offsetWidth ? endOut : null].filter(Boolean).map(docRect);
      // the flip button's round icon: snap it to whole device pixels so its symbol sits dead centre on every screen
      if (flipBtn) {
        flipBtn.style.translate = '';
        const ic = flipBtn.querySelector('.rz-ic');
        if (ic) { const r = ic.getBoundingClientRect(), d = W.devicePixelRatio || 1, x = r.left, y = r.top + scrollY;
          flipBtn.style.translate = (Math.round(x * d) / d - x).toFixed(3) + 'px ' + (Math.round(y * d) / d - y).toFixed(3) + 'px'; }
      }
      M.ok = true;
      litSpine();
      if (bg) bg.invalidate();
    }
    let mq = 0;
    const remeasure = () => { if (!mq) mq = requestAnimationFrame(() => { mq = 0; measure(); }); };
    addEventListener('resize', remeasure);
    addEventListener('load', remeasure);
    addEventListener('zs:remeasure', remeasure);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(remeasure);
    if (W.ResizeObserver) new ResizeObserver(remeasure).observe($('main') || body);
    measure();

    // ---------- the frame: everything is arithmetic on stored numbers and the scroll position ----------
    function onFrame(s, bg) {
      if (!M.ok) measure();
      const H = s.h, Wd = s.w, sc = s.scroll, vh = M.vh || H, md = Math.min(Wd, H), now = s.now;
      const ti = t0 < 0 ? 0 : (now - t0) / 1000;
      const iD = PHONE ? .9 : 1.2;
      let busy = t0 >= 0 && ti < 3.6;

      // --- the hero (and, on a desktop, the hand-off down the card column into the spine) ---
      const p = sc / (.85 * vh);
      const Rh = M.split ? Math.hypot(M.cw / 2, M.ch / 2) + 20 : M.ch / 2 + 16;
      const Rr = PHONE ? 13 : 26;
      const riderY = cl(.5 * vh, M.st - sc, M.sb - sc);
      const ie = RM ? 1 : eoc(ti / iD);
      const tr = ti - iD;
      const rimI = RM ? 1 : tr < 0 ? 0 : tr < .2 ? 1.55 * ss(0, .2, tr) : tr < .7 ? mix(1.55, 1, ss(.2, .7, tr)) : 1;
      const corI = RM ? 1 : ss(iD - .15, iD + .9, ti);
      const unf = RM ? 1 : ss(iD - .1, iD + 1, ti);
      const glint = RM || PHONE ? 0 : bump(ti, .62, .2) * (1 - ss(.85, 1.15, ti)) * .9;
      const tc = ss(0, .35, p);
      const hand = M.split ? ss(.35, 1, p) : 0;
      const riderOut = ss(.5 * vh - 30, .5 * vh - 260, M.sb - sc);

      // --- the stations and how much each one wants the light ---
      const ringV = M.ey - sc;
      const wEnd = ss(1.2 * vh, .62 * vh, ringV);
      const footFade = 1 - ss(1.0 * vh, .62 * vh, M.foot - sc);
      const W8 = {
        hero: M.split ? 1 - riderOut : 1 - ss(.22, .5, p),
        rider: M.split ? 0 : ss(.55, .85, p) * (1 - riderOut),
        key: M.split ? ss(M.work - .8 * vh, M.work - .35 * vh, sc) * (1 - ss(1.5 * vh, 1.2 * vh, ringV)) : 0,
        end: wEnd * footFade
      };
      let target = 'none', best = .015;
      for (const k in W8) if (W8[k] > best) { best = W8[k]; target = k; }
      let snap = !st.init || RM;
      if (st.station !== target) {
        st.sg = RM ? 0 : ease(st.sg, 0, s.dt, .09);
        if (st.sg < .02) { st.station = target; snap = true; st.sg = RM ? (W8[target] || 0) : st.sg; }
        busy = true;
      } else {
        const w = W8[target] || 0;
        st.sg = RM ? w : ease(st.sg, w, s.dt, .14);
        if (Math.abs(st.sg - w) > .003) busy = true;
      }

      // --- this station's light ---
      const since = x => (now - x) / 1000;
      const pulse = RM ? 0 : bump(since(pulseAt), .14, .16);
      const flare = RM ? 0 : bump(since(flareAt), .3, .28);
      const nextSw = RM ? 0 : bump(since(nextAt), .35, .3);
      if (pulse > .01 || flare > .01 || nextSw > .01) busy = true;
      const fa = fl.a * DEG, edge = Math.abs(Math.sin(fa));
      let x, y, R, L, rim, cor, ox = 0, oy = 0, bA = 135 * DEG, bS = 0, bZ = 1, lean = 0;
      const stn = st.station;
      if (stn === 'hero' || stn === 'none') {
        x = M.cx; y = M.cy - sc; R = Rh;
        L = Rh * mix(.14, .5, unf);
        rim = rimI; cor = corI;
        ox = .06 * md * (1 - ie) - .045 * Rh * tc * (1 - hand);
        oy = -.03 * md * (1 - ie) + .045 * Rh * tc * (1 - hand);
        // second contact (the glint), third contact (lower right), the flip's sweep: the strongest one shows
        const bTc = ss(.04, .3, p) * (1 - ss(.55, .95, p)) * 1.05;
        const bFl = fl.run ? edge * .95 : 0;
        bS = Math.max(glint, bTc, bFl);
        bA = bS === bFl && bFl > 0 ? (135 + fl.a) * DEG : bS === bTc && bTc > 0 ? -45 * DEG : 135 * DEG;
        rim *= 1 + .4 * edge * (fl.run ? 1 : 0);
        cor *= 1 + .25 * edge * (fl.run ? 1 : 0);
        lean = hand < .5 ? 1 : 0;
        if (hand > 0) {   // desktop: the light lets go and drops straight down into the spine
          const h = hand;
          y = mix(y, riderY, ss(0, 1, h));
          R = Math.exp(mix(Math.log(Rh), Math.log(Rr), h));
          L = Math.exp(mix(Math.log(L), Math.log(Rr * 2.6), h));
          ox *= 1 - h; oy *= 1 - h;
          const rb = .35 + .9 * flare;
          bS = mix(bS, rb, ss(.6, 1, h)); if (h > .6) bA = -90 * DEG;
          rim = mix(rim, 1 + .6 * pulse + .4 * flare, h);
          cor = mix(cor, 1 + .4 * pulse + .5 * nextSw, h);
          L *= 1 + .5 * nextSw * h;
          bZ = mix(1, .7, h);
        }
      } else if (stn === 'rider') {
        x = M.sx; y = riderY; R = Rr; L = Rr * 2.6;
        rim = 1 + .6 * pulse + .4 * flare; cor = 1 + .4 * pulse + .5 * nextSw;
        L *= 1 + .5 * nextSw;
        bS = .35 + .9 * flare; bA = -90 * DEG; bZ = .6;
      } else if (stn === 'key') {
        x = Wd * 1.06; y = -.12 * H; R = .82 * md; L = .3 * md;
        rim = .9; cor = .65; lean = 1;
      } else {   // the second totality
        const e = wEnd;
        x = M.ex; y = M.ey - sc; R = M.eR * mix(.62, 1, eoc(e));
        L = M.eR * .48;
        ox = .06 * md * (1 - e); oy = -.03 * md * (1 - e);
        rim = ss(.55, .9, e) * (1 + .55 * bump(e, .95, .05));
        cor = ss(.3, .95, e);
        bS = bump(e, .8, .1) * .95; bA = 135 * DEG;
        lean = 1;
      }

      // pointer: the corona leans toward it, the moon shifts a few px away (desktop only)
      const ptr = [s.pointer[0] * Wd, s.pointer[1] * H];
      const leanT = FINE && !PHONE ? lean * s.hover : 0;
      st.lean = RM ? leanT : ease(st.lean, leanT, s.dt, .8);
      st.swell = RM ? swellT : ease(st.swell, swellT, s.dt, .4);
      if (Math.abs(st.lean - leanT) > .003 || Math.abs(st.swell - swellT) > .003) busy = true;
      const yU = H - y;   // to shader coordinates (y up)
      if (st.lean > .001) {
        const dx = ptr[0] - x, dy = ptr[1] - yU, dl = Math.hypot(dx, dy) || 1;
        ox -= dx / dl * 5 * st.lean; oy -= dy / dl * 5 * st.lean;
      }
      cor *= 1 + .2 * st.swell; L *= 1 + .2 * st.swell;

      // ease toward the targets (the centre follows its anchor with a very short lag; snapped on a station change)
      if (snap || !st.init) {
        st.x = x; st.y = yU; st.R = R; st.L = L; st.rim = rim; st.cor = cor; st.ox = ox; st.oy = oy; st.bS = bS; st.bA = bA; st.bZ = bZ; st.init = true;
      } else {
        const dt = s.dt;
        const nx = ease(st.x, x, dt, .05), ny = ease(st.y, yU, dt, .05);
        if (Math.abs(nx - x) + Math.abs(ny - yU) > .3) busy = true;
        st.x = nx; st.y = ny;
        const k = (a, b, tau) => { const v = ease(a, b, dt, tau); if (Math.abs(v - b) > Math.max(.002, Math.abs(b) * .002)) busy = true; return v; };
        st.R = k(st.R, R, .08); st.L = k(st.L, L, .12); st.rim = k(st.rim, rim, .06); st.cor = k(st.cor, cor, .12);
        st.ox = k(st.ox, ox, .1); st.oy = k(st.oy, oy, .1); st.bS = k(st.bS, bS, .06); st.bZ = k(st.bZ, bZ, .2);
        let da = bA - st.bA; da = Math.atan2(Math.sin(da), Math.cos(da)); st.bA += da * (1 - Math.exp(-dt / .06));
      }

      // the text guards that are on screen (page rects -> shader rects)
      let gi = 0;
      if (M.guards) for (const r of M.guards) {
        if (gi > 2) break;
        const y0 = r[1] - sc, y1 = r[3] - sc;
        if (y1 < -80 || y0 > H + 80) continue;
        G[gi * 4] = r[0]; G[gi * 4 + 1] = H - y1; G[gi * 4 + 2] = r[2]; G[gi * 4 + 3] = H - y0; gi++;
      }
      for (; gi < 3; gi++) { G[gi * 4] = G[gi * 4 + 1] = G[gi * 4 + 2] = G[gi * 4 + 3] = -9000; }

      const U = bg.uniforms;
      U.u_c = [st.x, st.y]; U.u_R = st.R; U.u_off = [st.ox, st.oy]; U.u_L = Math.max(4, st.L);
      U.u_glow = st.station === 'none' ? 0 : cl(st.sg, 0, 1);
      U.u_rim = st.rim; U.u_cor = st.cor; U.u_bead = [st.bA, st.bS, st.bZ];
      U.u_ptr = ptr; U.u_lean = st.lean; U.u_g = G;
      return busy || fl.run;
    }

    // ---------- the opening: starts when the loader lifts ----------
    const go = () => {
      if (t0 >= 0) return;
      t0 = performance.now();
      requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('rz-play')));
      if (sign) { if (RM) sign.classList.add('done'); else setTimeout(() => sign.classList.add('go'), PHONE ? 1300 : 1900); }
      if (bg && bg.ok) bg.burst(RM ? 200 : 3800);
    };
    if (html.classList.contains('loading')) { addEventListener('zs:shown', go, { once: true }); setTimeout(go, 11000); }
    else requestAnimationFrame(go);

    // ---------- the business card: flip (button, tap on the card, Enter/Space on the button), tilt, sheen ----------
    const back = flipEl && flipEl.querySelector('.rzf-back');
    const flipEase = u => u >= 1 ? 1 : 1 - Math.exp(-6.5 * u) * Math.cos(4.6 * u);
    const flipTick = now => {
      const u = (now - fl.at) / fl.dur;
      fl.a = fl.from + (fl.to - fl.from) * flipEase(u);
      if (u >= 1) { fl.a = fl.to; fl.run = false; }
      flipEl.style.setProperty('--fa', fl.a.toFixed(2) + 'deg');
      if (fl.run) requestAnimationFrame(flipTick);
    };
    const setFlip = on => {
      fl.on = on;
      flipEl.classList.toggle('on', on);
      if (flipBtn) { flipBtn.setAttribute('aria-pressed', on); flipBtn.classList.toggle('is-on', on); }
      if (back) { back.setAttribute('aria-hidden', !on); back.querySelectorAll('a').forEach(a => { a.tabIndex = on ? 0 : -1; }); }
      if (RM) return;   // reduced motion: a short crossfade of the faces (ryder.css)
      fl.from = fl.a; fl.to = on ? 180 : 0; fl.at = performance.now(); fl.dur = 900;
      if (!fl.run) { fl.run = true; requestAnimationFrame(flipTick); }
      if (bg && bg.ok) bg.burst(1000);
    };
    if (flipEl) {
      flipBtn && flipBtn.addEventListener('click', () => setFlip(!fl.on));
      flipEl.addEventListener('click', e => { if (e.target.closest('a')) return; setFlip(!fl.on); });
    }
    if (tilt && FINE && !RM) {
      let r = null, q = 0, px = 0, py = 0;
      const upd = () => { q = 0; if (!r) return;
        const u = cl((px - r.left) / r.width, 0, 1), v = cl((py - r.top) / r.height, 0, 1);
        tilt.style.setProperty('--tx', ((u - .5) * 10).toFixed(2) + 'deg');
        tilt.style.setProperty('--ty', ((.5 - v) * 8).toFixed(2) + 'deg');
        tilt.style.setProperty('--gx', (fl.on ? 100 - u * 100 : u * 100).toFixed(1) + '%');
        tilt.style.setProperty('--gy', (v * 100).toFixed(1) + '%'); };
      tilt.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; r = tilt.getBoundingClientRect(); tilt.classList.add('is-hov'); });
      tilt.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; if (!r) r = tilt.getBoundingClientRect(); px = e.clientX; py = e.clientY; if (!q) q = requestAnimationFrame(upd); });
      tilt.addEventListener('pointerleave', () => { r = null; tilt.classList.remove('is-hov'); tilt.style.setProperty('--tx', '0deg'); tilt.style.setProperty('--ty', '0deg'); });
      addEventListener('scroll', () => { r = null; }, { passive: true });
    }

    // ---------- copy the email (c3 pages don't load site.js, so this page does it itself) ----------
    const copyText = t => new Promise((ok, no) => {
      if (navigator.clipboard && W.isSecureContext) return navigator.clipboard.writeText(t).then(ok, () => legacy() ? ok() : no());
      legacy() ? ok() : no();
      function legacy() { try { const a = D.createElement('textarea'); a.value = t; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
        body.appendChild(a); a.select(); const r = D.execCommand('copy'); a.remove(); return r; } catch (e) { return false; } }
    });
    $$('.rz-copy').forEach(b => b.addEventListener('click', () => {
      copyText(b.dataset.mail).then(() => {
        b.classList.add('is-on'); b.setAttribute('aria-label', 'Email copied');
        clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove('is-on'); b.removeAttribute('aria-label'); }, 1600);
      }, () => { location.href = 'mailto:' + b.dataset.mail; });
    }));

    // ---------- contact buttons make the corona breathe wider ----------
    if (FINE) $$('[data-swell]').forEach(el => {
      el.addEventListener('pointerenter', () => { swellT = 1; bg && bg.invalidate(); });
      el.addEventListener('pointerleave', () => { swellT = 0; bg && bg.invalidate(); });
    });

    // ---------- the story: the last step whose dot has reached the reading line is the current one ----------
    let cur = -2;
    const setCur = k => {
      if (k === cur) return;
      const prev = cur; cur = k;
      items.forEach((it, i) => { it.classList.toggle('on', i <= k); it.classList.toggle('cur', i === k); });
      dates.forEach((d, i) => { const was = d.classList.contains('on'); d.classList.toggle('on', i === k);
        if (i === k) d.classList.remove('up'); else if (was) d.classList.toggle('up', i < k); else d.classList.toggle('up', i < k); });
      counts.forEach((c, i) => c.classList.toggle('on', i === k));
      if (sup) sup.classList.toggle('is-on', k >= 0);
      if (prev > -2 && k > prev && !RM) {
        pulseAt = performance.now();
        if (k === 5) flareAt = pulseAt;
        if (k === 6) nextAt = pulseAt;
        if (bg && bg.ok) bg.burst(1100);
      }
    };
    if (nodes.length && 'IntersectionObserver' in W) {
      const passed = nodes.map(() => false);
      const line = PHONE ? '-54%' : '-50%';
      const io = new IntersectionObserver(es => {
        es.forEach(e => { passed[nodes.indexOf(e.target)] = e.isIntersecting; });
        let k = -1; passed.forEach((v, i) => { if (v) k = i; }); setCur(k);
      }, { rootMargin: '200000px 0px ' + line + ' 0px', threshold: 0 });
      nodes.forEach(n => io.observe(n));
    } else setCur(nodes.length - 1);

    // the lit spine grows to the reading line (one passive listener, batched to a frame, writes one CSS variable)
    function litSpine() {
      if (!tl || !M.ok) return;
      const f = RM ? 1 : cl(((PHONE ? .46 : .5) * M.vh - (M.st - scrollY)) / Math.max(1, M.sb - M.st), 0, 1);
      tl.style.setProperty('--rz-lf', f.toFixed(4));
    }
    let sq = 0;
    addEventListener('scroll', () => {
      if (sq) return;
      sq = requestAnimationFrame(() => { sq = 0; litSpine(); if (RM && bg && bg.ok) bg.invalidate(); });
    }, { passive: true });

    // the finale's words come in once
    if (end && 'IntersectionObserver' in W) {
      const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { end.classList.add('in'); io2.disconnect(); } }), { threshold: .25 });
      io2.observe(end);
    } else if (end) end.classList.add('in');
  });
})();
