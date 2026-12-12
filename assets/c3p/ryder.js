/* Ziman Sites, /concept-ryder ("TOTALITY"). Our own code, written from scratch from the "Ryder" spec in
   clients/zs-redesign/c3pages/backgrounds.json (no Scrolltide code): a navy total eclipse that is the page's one light.
   - in the hero the eclipse is the business card's own shape: the moon, rim and corona are drawn from a rounded-box signed
     distance (the card's half size and corner radius, 2px outside its edge), so the rim hugs the card evenly on all four
     sides; the flip keeps it fitted to the turning card (visible width + perspective taper, from the same clock as the
     faces); on the first scroll the box rounds into a circle (the same shape with half size = corner radius = R);
   - the opening (on zs:shown): the black moon slides into alignment over the business card, a diamond bead glints at
     second contact, the rim ignites (blue inner edge, white core, pale ice fringe) and the corona unfurls; the card comes
     up out of the dark, the name rises and the signature writes itself under the bio;
   - third contact: the first scroll breaks the alignment (the rim thickens on one side, a bead flares), then the light
     lets go of the card, falls straight down the empty card column (desktop) and rides the story's spine at reading
     height; each real date that reaches it pulses the rim, the bead flares at "Now", the corona swells at "Next";
   - the work: the light returns as a big key light whose rim arcs across the upper right;
   - the finale: a second totality closes around "Work with Ryder.", then the eclipse fades into the footer;
   - desktop pointer: the corona leans toward the pointer and the moon shifts a few px away; contact buttons make it
     breathe wider; flipping the card sweeps the bead round the rim in step with the turn, with a flare as it goes edge-on.
   Performance: one fixed canvas through C3BG, one fragment, the fbm only inside the corona's annulus, no layout reads in
   the frame (rects are measured on resize / load / fonts / ResizeObserver and kept as page numbers), fixed DPR caps.
   Idle: a slow 12 fps tick (10 on phones) only while a light is up; with no light on screen the canvas stops until the
   next scroll. Text guards are soft and round (never boxes), and the lights are placed so they rarely need them: the
   hero corona leans away from the words, the work's key light arcs through the empty corner right of its heading and
   only once the story's last step has scrolled away (nothing is ever lit above that line).
   The finale's light never reaches the grey hand-off into the footer: below a floor line (the top of the shared
   navy-to-grey gradient at the end of main) the corona, rim and disc fade out, so the ring closes on clean navy.
   Phones: calmer (no pointer, slow idle ray turn, smaller rider), 30 fps. Reduced motion: the static aligned eclipse
   (no intro, no pulses, no pointer, no idle tick): one still frame, redrawn only when the scroll moves it with the
   card. No WebGL: the CSS rings in ryder.css. */
(() => {
  'use strict';
  const FRAG = `
#include <c3p-noise>
uniform vec2 u_c;      // the sun's centre (CSS px, y up)
uniform float u_R;     // the light's scale (CSS px): the rim's width, the trail
uniform vec2 u_B;      // the shape's half size (CSS px): a rounded box; u_B = (R, R) with u_cr = R is a circle
uniform float u_cr;    // the shape's corner radius (CSS px)
uniform float u_tap;   // mid-flip taper (per CSS px of x): the card's near edge is taller than its far edge
uniform float u_hug;   // 1 while the light hugs the card: its rim is not dimmed by the text guards (even on all four sides)
uniform vec2 u_bp;     // the bead's position from the sun's centre (CSS px, y up), on the rim (worked out in ryder.js)
uniform vec2 u_off;    // the moon's offset from the sun (CSS px)
uniform float u_L;     // corona length (CSS px)
uniform float u_glow;  // the whole light, 0..1
uniform float u_rim;   // rim gain (flashes to 1.55 at ignition)
uniform float u_cor;   // corona gain
uniform vec3 u_bead;   // diamond bead: angle (rad; ryder.js turns it into u_bp), strength, size
uniform vec2 u_ptr;    // pointer (CSS px, y up)
uniform float u_lean;  // 0..1, the corona leans toward the pointer
uniform float u_spin;  // phones: slow idle turn of the rays
uniform vec2 u_td;     // the side the words are on (unit vector, y up; 0,0 = none): the corona is damped on that side
uniform float u_strm;  // the long streamers' gain
uniform float u_trail; // the light's short trail up the spine while it falls / rides (0..1)
uniform float u_ceil;  // no light above this line (CSS px, y up)
uniform float u_floor; // no light below this line (CSS px, y up): the footer's grey gradient starts there
uniform vec4 u_g[4];   // text guards (CSS px rects, y up): the light dims softly around the words

const vec3 FA = vec3(.039, .078, .200);   // #0a1433
const vec3 FB = vec3(.020, .039, .110);   // #050a1c
const vec3 DK = vec3(.012, .024, .059);   // #03060f
const vec3 NAVY = vec3(.114, .227, .561); // #1d3a8f
const vec3 BLUE = vec3(.165, .310, .769); // #2a4fc4
const vec3 PALE = vec3(.788, .831, .961); // #c9d4f5
const vec3 ICE = vec3(.910, .925, .961);  // #e8ecf5

// soft, round guards: a superellipse around each text block with a wide (150px) feather, so no straight edge ever shows
float guard(vec2 f) {
  float g = 0.;
  for (int i = 0; i < 4; i++) {
    vec4 r = u_g[i];
    vec2 c = (r.xy + r.zw) * .5, h = (r.zw - r.xy) * .5 + 150.;
    vec2 q = min(abs(f - c) / max(h, vec2(1.)), vec2(2.));
    float s3 = q.x * q.x * q.x + q.y * q.y * q.y + 1e-6;
    if (s3 >= 1.) continue;   // d >= 1: this guard adds nothing here (same result, skips the pow)
    g = max(g, 1. - smoothstep(.62, 1., pow(s3, 1. / 3.)));
  }
  return g;
}

// the light's shape: a rounded box (the business card, plus a hair of air) that blends to a circle on the other stations
float sdrb(vec2 p, vec2 b, float r) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
}
float shape(vec2 p) {
  float k = max(1. + u_tap * p.x, .2);
  return sdrb(vec2(p.x, p.y / k), u_B, u_cr) * k;
}

void main() {
  vec2 f = gl_FragCoord.xy / u_dpr;
  vec2 S = u_res / u_dpr;
  float md = min(S.x, S.y);
  vec2 ps = f - u_c; float rs = length(ps);
  vec2 pm = ps - u_off;
  float R = max(u_R, 1.);
  float ds = shape(ps), dm = shape(pm);   // signed distance to the sun's limb and to the moon's edge
  float g = u_glow;

  // the field: navy near the light, deeper toward the edges; a soft screen vignette
  vec3 col = mix(FA, FB, mix(1., smoothstep(.12, 1.05, rs / md), g));
  vec2 q = f / S - .5;
  col *= 1. - .25 * smoothstep(.3, .85, length(q * vec2(1.05, 1.)));

  if (g > .001) {
    float flo = smoothstep(u_floor, u_floor + 170., f.y);
    float disc = 1. - smoothstep(-.9, .9, dm);
    float edge = (1. - smoothstep(u_ceil - 160., u_ceil, f.y)) * flo;
    float dim = mix(1., .38, guard(f)) * edge;
    vec3 lit = vec3(0.);
    float dr = ds;
    float w = clamp(R * .011, 1.2, 4.2);

    // corona: streaky rays from a polar fbm sampled on a circle (wrap-safe), only inside its annulus
    if (u_cor * g > .01 && dr > -w * 4. && dr < u_L * 6.5) {
      vec2 dir = ps / max(rs, 1e-3);
      float sp = u_spin * u_time * .05;
      vec2 d2 = mat2(cos(sp), sin(sp), -sin(sp), cos(sp)) * dir;
      float rr = log(1. + max(dr, 0.) / u_L);
      float n = c3_fbm3(d2 * 3.3 + vec2(rr * .85 - u_time * .035, rr * .45 + u_time * .022));
      float rays = .16 + 1.5 * pow(n, 2.2);
      float fall = exp(-max(dr, 0.) / u_L);
      // two or three long, wispy streamers (one low-frequency noise on the circle), reaching about 1.5R out
      float sn = c3_noise(d2 * 1.4 + vec2(7.1 + u_time * .012, 3.3 - rr * .12));
      float strm = sn * sn * sn * 2.4 * exp(-max(dr, 0.) / (u_L * 2.6)) * smoothstep(0., u_L * .35, dr) * u_strm;
      vec2 pd = u_ptr - u_c;
      float lean = 1. + .35 * u_lean * max(dot(dir, pd / max(length(pd), 1.)), 0.);
      float side = 1. - .8 * smoothstep(.1, .85, dot(dir, u_td));
      float c = (fall * rays + strm) * lean * side * u_cor;
      lit += mix(NAVY, BLUE, clamp(c * 1.2, 0., 1.)) * c * .62;
      lit += ICE * exp(-max(dr, 0.) / (u_L * .2 + 2.)) * .3 * u_cor * (.75 + .5 * n);
    }

    // the rim, with a chromatic fringe; brighter where the sun's limb is nearer (an offset moon thickens one side)
    float sunlit = exp(-max(ds + 1.5, 0.) / (w * 3.));
    float x = dm;
    float t1 = (x + w * .9) / (w * .8), t2 = x / (w * .55), t3 = (x - w * 1.25) / (w * 1.05);   // squared by hand: pow(neg, 2.) is undefined in GLSL
    vec3 rim = BLUE * exp(-t1 * t1) * 1.15
             + vec3(1.) * exp(-t2 * t2)
             + PALE * exp(-t3 * t3) * .7;
    rim *= u_rim * sunlit;
    // the uncovered sliver of the sun when the moon is off centre: white at the moon's edge, ice then blue toward the limb
    vec3 slc = mix(vec3(1.), mix(PALE, BLUE, .45), smoothstep(1.5, 10., x));
    rim += slc * (1. - disc) * (1. - smoothstep(-2.3, -.7, ds)) * min(u_rim, 1.2);
    // the trail: a short glow up the spine above the light while it falls / rides
    if (u_trail > .001 && ps.y > 0. && abs(ps.x) < 48.) {
      float tr = exp(-ps.y / (R * 7.)) * smoothstep(R * .6, R * 2., ps.y) * (exp(-ps.x * ps.x / 6.) * .8 + exp(-abs(ps.x) / 12.) * .22);
      rim += mix(BLUE, ICE, .55) * tr * u_trail * (1. - disc);
    }

    // the diamond bead with a soft 4-point starburst
    if (u_bead.y > .001) {
      vec2 d = ps - u_bp; float dd = length(d); float s = u_bead.z;
      if (dd < 180. * s) {
        float core = exp(-dd * dd / (18. * s * s));
        float halo = exp(-dd * dd / (968. * s * s)) * .32;
        vec2 qd = mat2(.7071, .7071, -.7071, .7071) * d;
        float spk = exp(-abs(qd.x) / (1.1 * s) - abs(qd.y) / (46. * s)) + exp(-abs(qd.y) / (1.1 * s) - abs(qd.x) / (46. * s));
        spk += .5 * (exp(-abs(d.x) / (.9 * s) - abs(d.y) / (24. * s)) + exp(-abs(d.y) / (.9 * s) - abs(d.x) / (24. * s)));
        rim += (vec3(1.) * (core * 1.35 + spk * .55 * (1. - .9 * disc)) + mix(BLUE, PALE, .55) * halo) * u_bead.y;
      }
    }

    col = mix(col, DK, disc * flo * clamp(g * 2.5, 0., 1.));
    col += lit * (1. - disc) * g * dim;
    col += rim * g * mix(dim, edge, u_hug);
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
  const GAP = 2;   // the rim's white core runs this many CSS px outside the card's edge, all the way round
  // the rounded box (half size bx, by; corner radius r) the shader draws, as a signed distance
  const sdrb = (x, y, bx, by, r) => {
    r = Math.min(r, bx, by);
    const qx = Math.abs(x) - bx + r, qy = Math.abs(y) - by + r;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
  };
  // the point on that box at angle a (read on the box's own diagonals: 45deg is a corner), and its outward normal
  const onRim = (a, bx, by, r) => {
    const vx = Math.cos(a) * bx, vy = Math.sin(a) * by;
    let lo = 0, hi = 2;
    for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; if (sdrb(m * vx, m * vy, bx, by, r) > 0) hi = m; else lo = m; }
    const x = vx * lo, y = vy * lo, e = .25;
    let nx = sdrb(x + e, y, bx, by, r) - sdrb(x - e, y, bx, by, r), ny = sdrb(x, y + e, bx, by, r) - sdrb(x, y - e, bx, by, r);
    const nl = Math.hypot(nx, ny) || 1;
    return [x, y, nx / nl, ny / nl];
  };

  addEventListener('DOMContentLoaded', () => {
    const mm = q => !!(W.matchMedia && matchMedia(q).matches);
    const RM = mm('(prefers-reduced-motion: reduce)');
    const FINE = W.C3BG ? C3BG.fine : mm('(hover: hover) and (pointer: fine)');
    const PHONE = W.C3BG ? C3BG.phone : (mm('(max-width: 767px)') || mm('(pointer: coarse)'));
    const body = D.body;
    const $ = s => D.querySelector(s), $$ = s => [...D.querySelectorAll(s)];

    const cardBox = $('#rz-card'), tilt = $('#rz-tilt'), flipEl = $('#flip'), flipBtn = $('#flip-btn'), txt = $('#rz-txt');
    const nodes = $$('.rz-node'), items = $$('.rz-it'), tl = $('#timeline'), lit = $('.rz-rail');
    const sup = $('.rz-super'), dates = $$('.rz-dates > span'), counts = $$('.rz-cn > span');
    const work = $('#work'), whead = $('#rz-whead'), pkh = $('.rz-pkh'), more = $('.rz-more'), storyHead = $('.rz-story .rz-head');
    const nextIt = $('.rz-it.rz-next'), cta = $('#rz-cta');
    const end = $('.rz-end'), ringD = $('.rz-ringd'), ringM = $('.rz-ringm'), endOut = $('.rz-endout'), foot = $('footer.zf');
    const sign = $('.rz-sign');
    const front = flipEl && flipEl.querySelector('.rzf-front'), back = flipEl && flipEl.querySelector('.rzf-back');
    // decode the card back's helix ahead of the first flip, so the back never shows a frame without it
    const cbArt = back && back.querySelector('.cb-art img'); if (cbArt && cbArt.decode) cbArt.decode().catch(() => {});
    const sheens = flipEl ? [...flipEl.querySelectorAll('.rz-sheen')] : [];

    // ---------- state the frame reads (events and measuring write plain numbers) ----------
    const M = { ok: false };
    const st = { x: 0, y: 0, R: 300, bx: 300, by: 300, cr: 300, L: 120, rim: 0, cor: 0, ox: 0, oy: 0, tx: 0, ty: 0, bA: 0, bS: 0, bZ: 1, lean: 0, swell: 0, sg: 1, trail: 0, strm: 1, tdx: 0, tdy: 0, station: 'hero', init: false };
    const G = new Float32Array(16);
    let t0 = -1, swellT = 0, pulseAt = -1e9, flareAt = -1e9, nextAt = -1e9, parked = false;
    const fl = { a: 0, from: 0, to: 0, at: -1e9, dur: 900, on: false, run: false };

    // ---------- the background (reduced motion: C3BG draws one still frame; this page redraws it only when the scroll moves it) ----------
    const bg = W.C3BG ? C3BG.start({
      frag: FRAG,
      uniforms: { u_c: [0, 0], u_R: 300, u_B: [300, 300], u_cr: 300, u_tap: 0, u_hug: 0, u_bp: [0, 0], u_off: [0, 0], u_L: 120, u_glow: 1, u_rim: 0, u_cor: 0, u_bead: [0, 0, 1], u_ptr: [0, 0], u_lean: 0, u_spin: PHONE ? 1 : 0,
        u_td: [0, 0], u_strm: 1, u_trail: 0, u_ceil: 1e5, u_floor: -1e5, u_g: G },
      dprCap: 2, phoneDprCap: 1.5, scale: 1, phoneFps: 30, nativeScroll: true, fadeMs: 700,
      onDemand: true, idleFps: 12, phoneIdleFps: 10, pointerEase: .3,
      onFrame
    }) : null;
    // with no light on screen the canvas parks (no idle ticks at all) until something can change it
    const wake = () => { if (parked && bg && bg.ok) { parked = false; bg.resume(); } };
    const lightOn = () => !!(bg && bg.ok);

    // ---------- measuring (on load, resize, fonts, layout changes, reveals; never inside the frame) ----------
    const docRect = el => { const b = el.getBoundingClientRect(), y = scrollY; return [b.left, b.top + y, b.right, b.bottom + y]; };
    const snapEls = [...nodes, flipBtn && flipBtn.querySelector('.rz-ic') ? flipBtn : null].filter(Boolean);
    function measure() {
      if (!cardBox) return;
      // 1. clear the pixel snaps, 2. read everything, 3. write
      snapEls.forEach(e => { e.style.translate = ''; });
      const d = W.devicePixelRatio || 1;
      const c = docRect(cardBox);
      M.cx = (c[0] + c[2]) / 2; M.cy = (c[1] + c[3]) / 2; M.cw = c[2] - c[0]; M.ch = c[3] - c[1];
      M.vh = innerHeight; M.vw = innerWidth;
      const md = Math.min(M.vw, M.vh);
      if (nodes.length) {
        M.ny = nodes.map(n => { const r = docRect(n); return (r[1] + r[3]) / 2; });
        const a = docRect(nodes[0]);
        M.sx = (a[0] + a[2]) / 2; M.st = M.ny[0]; M.sb = M.ny[M.ny.length - 1];
      }
      M.split = Math.abs(M.sx - M.cx) < 40;   // desktop: the spine runs straight down under the card
      // the hero's light is the card's own shape: half size, corner radius (the faces' border-radius)
      M.hw = M.cw / 2; M.hh = M.ch / 2;
      M.cr = front ? parseFloat(getComputedStyle(front).borderTopLeftRadius) || 0 : 0;
      // the light's scale (the rim's width, the corona's length): the circle this light used to be, so both keep their feel
      M.Rh = Math.hypot(M.hw, M.hh) + (PHONE ? 18 : 36);
      // third contact: the bead flares on the card's lower right corner (angles on the box are read on its diagonals)
      M.bA = -45 * DEG;
      M.work = work ? docRect(work)[1] : 1e9;
      M.nextB = nextIt ? docRect(nextIt)[3] : M.work;
      // the work's key light: a big circle whose rim runs from just right of the heading (top) to just above the
      // first package's row (Premium) at the screen's right edge, its centre up and to the right (so the light falls lower left)
      if (whead && pkh) {
        const wr = docRect(whead), fm = docRect(pkh);
        const p1 = [M.vw - 16, fm[1] - 64], p2 = [Math.min(wr[2], wr[0] + 660) + 80, wr[1] - .1 * M.vh];
        const cx = p2[0] - p1[0], cy = p2[1] - p1[1], ch = Math.hypot(cx, cy) || 1;
        const Rk = Math.max(1.05 * md, ch * .8), h = Math.sqrt(Math.max(0, Rk * Rk - ch * ch / 4));
        let nx = -cy / ch, ny = cx / ch; if (nx - ny < 0) { nx = -nx; ny = -ny; }   // the normal that points up and right
        M.kx = (p1[0] + p2[0]) / 2 + nx * h; M.ky = (p1[1] + p2[1]) / 2 + ny * h; M.kR = Rk;
      }
      const ring = ringM && ringM.offsetWidth ? ringM : ringD;
      if (ring) { const r = docRect(ring); M.ex = (r[0] + r[2]) / 2; M.ey = (r[1] + r[3]) / 2; M.eR = (r[2] - r[0]) / 2; }
      M.foot = foot ? docRect(foot)[1] : 1e9;
      // the shared hand-off gradient (main::after, clamp(120px, 20vh, 220px) tall) starts here
      const mainEl = $('main'); M.fade = (mainEl ? docRect(mainEl)[3] : M.foot) - cl(.2 * M.vh, 120, 220);
      // the date read-out: its big date's centre rides the reading line and comes to rest on the last node
      let sa = null, sPad = null;
      if (sup && sup.offsetParent && nodes.length) {
        const sr = docRect(sup), b = sup.querySelector('.rz-dates b'), br = b && docRect(b), lr = docRect(sup.parentNode);
        if (br) { sa = (br[1] + br[3]) / 2 - sr[1]; sPad = Math.max(0, lr[3] - (M.ny[M.ny.length - 1] - sa + (sr[3] - sr[1]))); }
      }
      M.guards = [txt, storyHead, nextIt, whead, pkh, more, cta, ringM && ringM.offsetWidth ? endOut : null].filter(Boolean).map(docRect);
      // whole-pixel snaps: the timeline's round nodes and the flip button's round icon, so each symbol sits dead centre
      const snaps = snapEls.map(e => { const t = e === flipBtn ? e.querySelector('.rz-ic') : e; const r = t.getBoundingClientRect();
        return (Math.round(r.left * d) / d - r.left).toFixed(3) + 'px ' + (Math.round(r.top * d) / d - r.top).toFixed(3) + 'px'; });
      snapEls.forEach((e, i) => { e.style.translate = snaps[i]; });
      if (lit && nodes.length) lit.style.height = Math.max(0, M.sb - M.st) + 'px';   // (the marker's rail: first node to last)
      if (sa != null) { sup.style.setProperty('--rz-sa', sa.toFixed(1) + 'px'); sup.parentNode.style.paddingBottom = sPad.toFixed(1) + 'px'; }
      M.ok = true;
      onScroll();
      wake();
      if (bg) bg.invalidate();
    }
    let mq = 0;
    const remeasure = () => { if (!mq) mq = requestAnimationFrame(() => { mq = 0; measure(); }); };
    addEventListener('resize', remeasure);
    addEventListener('load', remeasure);
    addEventListener('zs:remeasure', remeasure);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(remeasure);
    if (W.ResizeObserver) new ResizeObserver(remeasure).observe($('main') || body);
    // the reveals translate their blocks by up to ~24px: measure the guards again once they have landed
    D.addEventListener('transitionend', e => { const t = e.target; if (t && t.classList && t.classList.contains('rv') && e.propertyName === 'transform') remeasure(); });
    D.addEventListener('visibilitychange', () => { if (!D.hidden) wake(); });

    // ---------- the frame: everything is arithmetic on stored numbers and the scroll position ----------
    function onFrame(s, bg) {
      if (!M.ok) measure();
      const H = s.h, Wd = s.w, sc = s.scroll, vh = M.vh || H, md = Math.min(Wd, H), now = s.now;
      const ti = RM ? 99 : t0 < 0 ? 0 : (now - t0) / 1000;   // reduced motion: the intro is already over
      const iD = PHONE ? .9 : 1.2;
      let busy = !RM && t0 >= 0 && ti < 3.6;

      // --- the hero (and, on a desktop, the hand-off down the card column into the spine) ---
      const p = sc / (.85 * vh);
      const Rh = M.Rh;
      const Rr = PHONE ? 13 : M.split ? 40 : 14;
      const riderY = cl(.5 * vh, M.st - sc, M.sb - sc);
      const ie = eoc(ti / iD);
      const tr = ti - iD;
      const rimI = tr < 0 ? 0 : tr < .2 ? 1.55 * ss(0, .2, tr) : tr < .7 ? mix(1.55, 1, ss(.2, .7, tr)) : 1;
      const corI = ss(iD - .15, iD + .9, ti);
      const unf = ss(iD - .1, iD + 1, ti);
      const glint = PHONE ? 0 : bump(ti, .62, .2) * (1 - ss(.85, 1.15, ti)) * .9;
      const tc = ss(0, .3, p);
      const hand = 0;   // (Dec 11, Ryder: no glowing light on the story's spine any more, so the card's light no longer drops into it)
      const riderOut = ss(.5 * vh - 30, .5 * vh - 260, M.sb - sc);

      // --- the stations and how much each one wants the light ---
      const ringV = M.ey - sc;
      const wEnd = ss(1.2 * vh, .62 * vh, ringV);
      const footFade = 1 - ss(1.0 * vh, .62 * vh, M.foot - sc);
      const W8 = {
        hero: M.split ? 1 - ss(.35, .95, p) : 1 - ss(.22, .5, p),
        // the spine's rider is gone (Ryder, Dec 11: "scrolls like shit, completely remove it ... replace it with something not
        // glowing"): a plain marker in the CSS (.rz-mark, sticky, so the browser scrolls it natively) rides the spine instead
        rider: 0,
        // the key light only comes once the story's last step has left the top 30% of the screen
        key: M.split && M.kR ? ss(M.nextB - .3 * vh, M.nextB + .02 * vh, sc) * (1 - ss(1.5 * vh, 1.2 * vh, ringV)) : 0,
        end: wEnd * footFade
      };
      let target = 'none', best = .015;
      for (const k in W8) if (W8[k] > best) { best = W8[k]; target = k; }
      let snap = !st.init || RM;
      if (RM) { st.station = target; st.sg = W8[target] || 0; }
      else if (st.station !== target) {
        st.sg = ease(st.sg, 0, s.dt, .09);
        if (st.sg < .02) { st.station = target; snap = true; }
        busy = true;
      } else {
        const w = W8[target] || 0;
        st.sg = ease(st.sg, w, s.dt, .14);
        if (Math.abs(st.sg - w) > .003) busy = true;
      }

      // --- this station's light ---
      const since = x => (now - x) / 1000;
      // a new date swells the light slowly and softly (Ryder, Dec 11: the old quick pulse read as a flash every second)
      const pulse = bump(since(pulseAt), .5, .4);
      const flare = bump(since(flareAt), .55, .42);
      const nextSw = bump(since(nextAt), .6, .45);
      if (pulse > .01 || flare > .01 || nextSw > .01) busy = true;
      // the card's turn, read from the same clock as the faces (so the light fits the card in this very frame)
      const fA = fl.run ? fl.from + (fl.to - fl.from) * flipEase((now - fl.at) / fl.dur) : fl.a;
      const fa = fA * DEG, edge = Math.abs(Math.sin(fa));
      let bx = 0, by = 0, crr = -1;   // the shape (rounded box); left at crr < 0 it is the circle of radius R
      let x, y, R, L, rim, cor, ox = 0, oy = 0, tx = 0, ty = 0, bA = 135 * DEG, bS = 0, bZ = 1, lean = 0, trail = 0, strm = .6, tdx = 0, tdy = 0, ceil = 1e5;
      const fall = RM ? 0 : Math.max(0, s.scrollV - 30) / 1400;   // the trail shows while the light is travelling down
      const stn = st.station;
      if (stn === 'hero' || stn === 'none') {
        x = M.cx; y = M.cy - sc; R = Rh;
        // the card's own rounded rectangle, a hair outside its edge
        bx = M.hw + GAP; by = M.hh + GAP; crr = M.cr + GAP;
        // (phones and tablets: the light fades out still hugging the card; the rider then comes up round on the spine)
        L = Rh * mix(.14, .5, unf);
        rim = rimI; cor = corI; strm = unf;
        if (M.split) { tdx = 1; } else { tdy = -1; }   // the words: to the right of the card / under it
        // third contact: the sun slips a few px to the lower right (the moon stays on the card, so no dark band ever shows
        // outside it); only a thin sliver of light thickens the rim on that side, where the bead flares
        tx = .012 * Rh * tc * (1 - hand); ty = .0084 * Rh * tc * (1 - hand);
        ox = .06 * md * (1 - ie) - tx;
        oy = -.03 * md * (1 - ie) + ty;
        // second contact (the glint), third contact (on the first scroll, lower right, clear of the card), the flip's sweep
        const bTc = ss(.03, .13, p) * (1 - ss(.3, .52, p)) * 1.1;
        const bFl = fl.run ? edge * .95 : 0;
        bS = Math.max(glint, bTc, bFl);
        bA = bS === bFl && bFl > 0 ? (135 + fA) * DEG : bS === bTc && bTc > 0 ? M.bA : 135 * DEG;
        rim *= 1 + .4 * edge * (fl.run ? 1 : 0);
        cor *= 1 + .25 * edge * (fl.run ? 1 : 0);
        lean = hand < .5 ? 1 : 0;
        if (hand > 0) {   // desktop: the light lets go and drops straight down into the spine, at full strength
          const h = hand;
          y = mix(y, riderY, ss(0, 1, h));
          R = Math.exp(mix(Math.log(Rh), Math.log(Rr), h));
          // the card's rectangle shrinks straight down to the small round rider (never wider than the card on the way),
          // its corners rounding out into the circle a little ahead of the drop
          const m = ss(0, .55, h), lg = a => Math.exp(mix(Math.log(a), Math.log(Rr), h));
          bx = lg(bx); by = lg(by); crr = mix(lg(crr), Math.min(bx, by), m);
          L = Math.exp(mix(Math.log(L), Math.log(Rr * 2.8), h));
          ox *= 1 - h; oy *= 1 - h;
          tdx = mix(tdx, -.5, h);   // riding: the corona eases off the date read-out on the left
          const rb = .4 + .35 * flare;
          bS = mix(bS, rb, ss(.6, 1, h)); if (h > .6) bA = -90 * DEG;
          rim = mix(rim, 1 + .22 * pulse + .12 * flare, h);
          cor = mix(Math.max(cor, 1), 1.1 + .2 * pulse + .18 * nextSw, h);
          L *= 1 + (.12 * pulse + .12 * nextSw) * h;
          strm = mix(strm, .7, h);
          bZ = mix(1, .75, h);
          trail = ss(.15, .6, h) * cl(fall, 0, 1);
        }
      } else if (stn === 'rider') {
        x = M.sx; y = riderY; R = Rr; L = Rr * (PHONE ? 2 : 2.8); tdx = .5;   // the words are to the right of the spine
        rim = 1 + .22 * pulse + .12 * flare; cor = 1.1 + .2 * pulse + .18 * nextSw;
        L *= 1 + .12 * pulse + .12 * nextSw;
        bS = .4 + .35 * flare; bA = -90 * DEG; bZ = PHONE ? .6 : .75;
        trail = cl(fall, 0, 1) * (PHONE ? .6 : 1);
      } else if (stn === 'key') {
        x = M.kx; y = M.ky - sc; R = M.kR; L = .26 * md;
        rim = .95; cor = .7; lean = 1; strm = .5;
        ceil = H - (M.nextB + 40 - sc);   // nothing lit above the story's last step
      } else {   // the second totality
        const e = wEnd;
        x = M.ex; y = M.ey - sc; R = M.eR * mix(.62, 1, eoc(e));
        L = M.eR * .48;
        ox = .06 * md * (1 - e); oy = -.03 * md * (1 - e);
        rim = ss(.55, .9, e) * (1 + .55 * bump(e, .95, .05));
        cor = ss(.3, .95, e); strm = .8;
        bS = bump(e, .8, .1) * .95; bA = 135 * DEG;
        lean = 1;
      }

      if (crr < 0) { bx = by = crr = R; }
      // pointer: the corona leans toward it, the moon shifts a few px away (desktop only; not while it hugs the card, so the
      // rim stays even on all four sides)
      const ptr = [s.pointer[0] * Wd, s.pointer[1] * H];
      const leanT = FINE && !PHONE && !RM ? lean * s.hover : 0;
      st.lean = RM ? 0 : ease(st.lean, leanT, s.dt, .8);
      st.swell = RM ? 0 : ease(st.swell, swellT, s.dt, .4);
      if (Math.abs(st.lean - leanT) > .003 || Math.abs(st.swell - swellT) > .003) busy = true;
      const yU = H - y;   // to shader coordinates (y up)
      if (st.lean > .001) {
        const dx = ptr[0] - x, dy = ptr[1] - yU, dl = Math.hypot(dx, dy) || 1;
        const sh = 5 * st.lean * ss(.4, 1, crr / Math.min(bx, by));
        ox -= dx / dl * sh; oy -= dy / dl * sh;
      }
      cor *= 1 + .2 * st.swell; L *= 1 + .2 * st.swell;

      // ease toward the targets (the centre follows its anchor with a very short lag; snapped on a station change)
      // Dec 11 (Ryder's iPhone videos: the light slid off the card while scrolling): the centre is eased in PAGE space for
      // the lights pinned to the page (card, key light, finale ring), so scrolling never leaves them behind; only the rider,
      // which rides at reading height on the screen, eases in screen space
      const off = stn === 'rider' ? 0 : sc;
      if (snap || !st.init) {
        st.ya = yU - off; st.mode = stn === 'rider' ? 1 : 0;
        Object.assign(st, { x, y: yU, R, bx, by, cr: crr, L, rim, cor, ox, oy, tx, ty, bS, bA, bZ, trail, strm, tdx, tdy, init: true });
      } else {
        const dt = s.dt;
        const mode = stn === 'rider' ? 1 : 0;
        if (st.mode !== mode) { st.mode = mode; st.ya = st.y - off; }   // switched between page and screen space: no jump
        const nx = ease(st.x, x, dt, .05), na = ease(st.ya, yU - off, dt, .05);
        if (Math.abs(nx - x) + Math.abs(na - (yU - off)) > .3) busy = true;
        st.x = nx; st.ya = na; st.y = na + off;
        const k = (a, b, tau) => { const v = ease(a, b, dt, tau); if (Math.abs(v - b) > Math.max(.002, Math.abs(b) * .002)) busy = true; return v; };
        st.R = k(st.R, R, .08); st.bx = k(st.bx, bx, .08); st.by = k(st.by, by, .08); st.cr = k(st.cr, crr, .08); st.L = k(st.L, L, .12); st.rim = k(st.rim, rim, .06); st.cor = k(st.cor, cor, .12);
        st.ox = k(st.ox, ox, .1); st.oy = k(st.oy, oy, .1); st.tx = k(st.tx, tx, .1); st.ty = k(st.ty, ty, .1); st.bS = k(st.bS, bS, .06); st.bZ = k(st.bZ, bZ, .2);
        st.trail = k(st.trail, trail, .25); st.strm = k(st.strm, strm, .3); st.tdx = k(st.tdx, tdx, .3); st.tdy = k(st.tdy, tdy, .3);
        let da = bA - st.bA; da = Math.atan2(Math.sin(da), Math.cos(da)); st.bA += da * (1 - Math.exp(-dt / .06));
      }

      // the text guards that are on screen (page rects -> shader rects)
      let gi = 0;
      if (M.guards) for (const r of M.guards) {
        if (gi > 3) break;
        const y0 = r[1] - sc, y1 = r[3] - sc;
        if (y1 < -120 || y0 > H + 120) continue;
        G[gi * 4] = r[0]; G[gi * 4 + 1] = H - y1; G[gi * 4 + 2] = r[2]; G[gi * 4 + 3] = H - y0; gi++;
      }
      for (; gi < 4; gi++) { G[gi * 4] = G[gi * 4 + 1] = G[gi * 4 + 2] = G[gi * 4 + 3] = -9000; }

      // the flip: the light keeps fitting the turning card (its visible width, and its near edge taller than its far one under
      // the faces' perspective(1400px)), worked out exactly each frame, never eased
      let sB = [st.bx, st.by], sCr = st.cr, xs = 0, tap = 0;
      if (stn === 'hero' && Math.abs(Math.sin(fa)) + Math.abs(1 - Math.abs(Math.cos(fa))) > 1e-4) {
        const P = 1400, hw = M.hw, hh = M.hh, c = Math.cos(fa), sn = Math.sin(fa);
        const X1 = hw * c * P / (P + hw * sn), X2 = -hw * c * P / (P - hw * sn);
        const H1 = hh * P / (P + hw * sn), H2 = hh * P / (P - hw * sn);
        const half = Math.max(Math.abs(X1 - X2) / 2, Math.max(5, hw * .05)), hc = (H1 + H2) / 2;
        const ex = st.bx - GAP, ey = st.by - GAP;   // the eased card part of the shape (all of it unless the light is leaving)
        sB = [ex * half / hw + GAP, ey * hc / hh + GAP];
        sCr = Math.min(st.cr - GAP, ex * half / hw) + GAP;
        xs = (X1 + X2) / 2 * ex / hw;
        tap = (X1 > X2 ? H1 - H2 : H2 - H1) / Math.max(1, Math.abs(X1 - X2)) / hc * hw / Math.max(1, ex);
      }
      // the bead sits on the rim itself, at its angle round the box
      const w = cl(st.R * .011, 1.2, 4.2), rp = onRim(st.bA, sB[0], sB[1], sCr);
      rp[1] *= 1 + tap * rp[0];

      const U = bg.uniforms;
      U.u_c = [st.x + xs + st.tx, st.y - st.ty]; U.u_R = st.R; U.u_B = sB; U.u_cr = sCr; U.u_tap = tap;
      U.u_hug = stn === 'hero' ? 1 - ss(.3, .9, sCr / Math.min(sB[0], sB[1])) : 0;
      U.u_bp = [st.ox + rp[0] + rp[2] * w * .3, st.oy + rp[1] + rp[3] * w * .3]; U.u_off = [st.ox, st.oy]; U.u_L = Math.max(4, st.L);
      U.u_glow = st.station === 'none' ? 0 : cl(st.sg, 0, 1);
      U.u_rim = st.rim; U.u_cor = st.cor; U.u_bead = [st.bA, st.bS, st.bZ];
      U.u_ptr = ptr; U.u_lean = st.lean; U.u_g = G;
      U.u_td = [st.tdx, st.tdy]; U.u_strm = st.strm; U.u_trail = st.trail; U.u_ceil = ceil;
      U.u_floor = H - (M.fade - sc);
      if (RM) return false;   // one still frame; the next scroll or resize asks for another
      const more = busy || fl.run;
      // no light on screen (the field and vignette never change): park the canvas after this frame; the next scroll,
      // resize, flip or hover wakes it
      if (st.station === 'none' && target === 'none' && st.sg < .02 && !fl.run && t0 >= 0 && ti > 3.6) { parked = true; bg.stop(); }
      return more;
    }

    // ---------- the opening: starts when the loader lifts ----------
    const go = () => {
      if (t0 >= 0) return;
      t0 = performance.now();
      html.classList.add('rz-live');
      requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('rz-play')));
      // the signature writes itself under the bio once the bio is in (2.1s + its fade), and only where it can be seen
      if (sign) { if (RM) sign.classList.add('done'); else setTimeout(() => {
        if (!('IntersectionObserver' in W)) { sign.classList.add('go'); return; }
        const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting && e.intersectionRatio >= .55)) { sign.classList.add('go'); io.disconnect(); } }, { threshold: .6 });
        io.observe(sign);
      }, 2450); }
      if (bg && bg.ok) { if (RM) bg.invalidate(); else bg.burst(3800); }
    };
    if (html.classList.contains('loading')) { addEventListener('zs:shown', go, { once: true }); setTimeout(go, 11000); }
    else requestAnimationFrame(go);

    // ---------- the business card: flip (button, tap on the card, Enter/Space on the button), tilt, sheen ----------
    // every transform is written straight onto the element it moves (no inherited variables on the card)
    const flipEase = u => u >= 1 ? 1 : 1 - Math.exp(-6.5 * u) * Math.cos(4.6 * u);
    const faces = a => {
      // no WebGL: the CSS ring narrows with the card's visible width so it keeps fitting it mid-turn
      if (cardBox && html.classList.contains('c3p-nogl')) {
        const hw = cardBox.offsetWidth / 2, c = Math.abs(Math.cos(a * DEG));
        cardBox.style.setProperty('--rz-fi', (hw - Math.max(hw * c, Math.max(5, hw * .05))).toFixed(2) + 'px');
      }
      if (front) front.style.transform = 'perspective(1400px) rotateY(' + a.toFixed(2) + 'deg)';
      if (back) back.style.transform = 'perspective(1400px) rotateY(' + (a - 180).toFixed(2) + 'deg)';
    };
    const flipTick = now => {
      const u = (now - fl.at) / fl.dur;
      fl.a = fl.from + (fl.to - fl.from) * flipEase(u);
      if (u >= 1) { fl.a = fl.to; fl.run = false; }
      faces(fl.a);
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
      if (bg && bg.ok) { wake(); bg.burst(1000); }
    };
    if (flipEl) {
      flipBtn && flipBtn.addEventListener('click', () => setFlip(!fl.on));
      flipEl.addEventListener('click', e => { if (e.target.closest('a')) return; setFlip(!fl.on); });
    }
    if (tilt && cardBox && FINE && !RM) {
      let r = null, q = 0, px = 0, py = 0;
      const upd = () => { q = 0; if (!r) return;
        const u = cl((px - r.left) / r.width, 0, 1), v = cl((py - r.top) / r.height, 0, 1);
        tilt.style.transform = 'perspective(1400px) rotateX(' + ((.5 - v) * 8).toFixed(2) + 'deg) rotateY(' + ((u - .5) * 10).toFixed(2) + 'deg)';
        // the sheen: a pre-drawn soft light moved with a transform, its centre right under the pointer (whichever face shows
        // sits at rotateY(0) then, so neither face is mirrored)
        const tr = 'translate(' + (u * 100).toFixed(1) + '%, ' + (v * 100).toFixed(1) + '%)';
        sheens.forEach(sh => { sh.style.transform = tr; }); };
      tilt.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; r = cardBox.getBoundingClientRect(); tilt.classList.add('is-hov'); });
      tilt.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; if (!r) r = cardBox.getBoundingClientRect(); px = e.clientX; py = e.clientY; if (!q) q = requestAnimationFrame(upd); });
      tilt.addEventListener('pointerleave', () => { r = null; tilt.classList.remove('is-hov'); tilt.style.transform = ''; });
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
    if (FINE && !RM) $$('[data-swell]').forEach(el => {
      el.addEventListener('pointerenter', () => { swellT = 1; wake(); bg && bg.invalidate(); });
      el.addEventListener('pointerleave', () => { swellT = 0; wake(); bg && bg.invalidate(); });
    });

    // ---------- the story: the step whose node is nearest the light (the reading line) is the current one ----------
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
        if (bg && bg.ok) { wake(); bg.burst(1800); }
      }
    };
    // one passive scroll listener, batched to a frame: the lit spine (a transform on the one element) and the current step
    function onScroll() {
      if (!M.ok || !M.ny || !M.ny.length) return;
      const line = (PHONE ? .46 : .5) * M.vh, sy = scrollY;
      // (the lit spine and its marker are CSS now: .rz-rail / .rz-mark, sticky on the reading line)
      const r = line + sy, ny = M.ny, n = ny.length;
      let k = -1;
      if (r >= ny[0] - (n > 1 ? (ny[1] - ny[0]) / 2 : 0)) { k = 0; for (let i = 1; i < n; i++) if (r >= (ny[i - 1] + ny[i]) / 2) k = i; }
      setCur(k);
    }
    let sq = 0;
    addEventListener('scroll', () => {
      wake();
      if (RM && bg && bg.ok) bg.invalidate();   // C3BG does not redraw on scroll under reduced motion: the still frame follows the card
      if (sq) return;
      sq = requestAnimationFrame(() => { sq = 0; onScroll(); });
    }, { passive: true });

    // the finale's words come in once
    if (end && 'IntersectionObserver' in W) {
      const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { end.classList.add('in'); io2.disconnect(); } }), { threshold: .25 });
      io2.observe(end);
    } else if (end) end.classList.add('in');
    measure();
  });
})();
