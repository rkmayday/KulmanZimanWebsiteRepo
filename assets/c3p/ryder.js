/* Ziman Sites, /ryderziman: the cut-paper background (through C3BG, assets/c3p/bg.js), the short opening, the flip card and
   the copy button. All our own code. Dec 23: replaces the eclipse (Ryder: "its to glowwy").
   The background: six sheets of navy paper stacked toward you, each cut with a smooth wavy edge. The deepest, darkest sheet
   lies behind the card and the words, the others step up toward the corners. Each sheet drops a soft plain shadow on the
   ones under it. No light source on show, no glow, nothing follows the mouse; the edges only drift, very slowly. */
(() => {
  'use strict';
  const D = document, W = window, html = D.documentElement;
  const RM = !!(W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const $ = s => D.querySelector(s), $$ = s => [...D.querySelectorAll(s)];

  const FRAG = `
uniform float u_open; uniform vec2 u_half;
#include <c3p-noise>
// smooth gradient noise, about -.7 .. .7
float gn(vec2 p){ vec2 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6. - 15.) + 10.);
  vec2 a = c3_hash2(i) * 2. - 1., b = c3_hash2(i + vec2(1., 0.)) * 2. - 1., c = c3_hash2(i + vec2(0., 1.)) * 2. - 1., d = c3_hash2(i + 1.) * 2. - 1.;
  return mix(mix(dot(a, f), dot(b, f - vec2(1., 0.)), u.x), mix(dot(c, f - vec2(0., 1.)), dot(d, f - 1.), u.x), u.y); }
vec2 mid; float sc;
// the height of the pile at a point (CSS px): low in the middle, climbing to the corners
float H(vec2 p){
  vec2 q = (p - mid) / u_half; float e = length(q);
  vec2 n = (p - mid) / sc; float t = u_time * .022;
  float w = gn(n + vec2(t, -t * .7) + 3.7) + .32 * gn(n * 2.1 + vec2(-t * 1.3, t) + 11.3);
  return e * .62 + w * .5 + (1. - u_open) * .9;
}
void main(){
  vec2 S = u_res / u_dpr, p = gl_FragCoord.xy / u_dpr;
  mid = S * .5; sc = clamp(min(S.x, S.y) * .62, 230., 560.);
  float h = H(p), px = 1. / u_dpr;
  vec2 g = vec2(H(p + vec2(1.5, 0.)) - h, H(p + vec2(0., 1.5)) - h) / 1.5;
  float gl = max(length(g), 1e-4);
  // the shadow: the pile sampled a little toward the upper left, near and far
  float s1 = H(p + vec2(-5., 8.)), s2 = H(p + vec2(-13., 21.));
  vec3 c = vec3(.024, .043, .118);
  for (int i = 0; i < 6; i++) {
    float k = float(i), T = .44 + k * .135;
    float sh = .30 * smoothstep(-7. * gl, 5. * gl, s1 - T) + .26 * smoothstep(-22. * gl, 16. * gl, s2 - T);
    c *= 1. - sh;
    vec3 sheet = mix(vec3(.040, .076, .195), vec3(.128, .228, .53), k / 5.);
    float d = (h - T) / gl;                                    // px inside this sheet's edge
    float rim = (1. - smoothstep(.4, 1.8, d)) * max(0., dot(-g / gl, normalize(vec2(.55, -.84))) * -1.);   // the cut edge catches a little light
    c = mix(c, sheet * (1. + .42 * rim), smoothstep(-.6 * px, .6 * px, d));
  }
  float fib = c3_noise(p * vec2(.9, .22)) * .6 + c3_hash(floor(gl_FragCoord.xy)) * .4 - .5;   // paper tooth, still
  c *= 1. + fib * .055;
  gl_FragColor = vec4(c, 1.);
}`;

  const boot = () => {
    const body = D.body;
    // ---------- the background ----------
    let t0 = -1;
    const U = { u_open: RM ? 1 : 0, u_half: [720, 450] };
    const bg = W.C3BG && C3BG.start({
      frag: FRAG, uniforms: U, dprCap: 2, phoneDprCap: 2, fps: 30, phoneFps: 24, fadeMs: 500, stillTime: 12, clear: '#070d22',
      onFrame(s) {
        U.u_half = [Math.max(s.w * .62, 300), Math.max(s.h * .62, 300)];
        if (RM) { U.u_open = 1; return false; }
        const u = t0 < 0 ? 0 : Math.min(1, (performance.now() - t0) / 1900);
        U.u_open = 1 - Math.pow(1 - u, 3.2);      // the sheets draw back from the middle
        return u < 1;
      }
    });

    // ---------- the opening: starts when the loader lifts ----------
    const go = () => {
      if (t0 >= 0) return;
      t0 = performance.now();
      html.classList.add('rz-live');
      requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('rz-play')));
      if (bg && bg.ok) bg.invalidate();
    };
    if (html.classList.contains('loading')) { addEventListener('zs:shown', go, { once: true }); setTimeout(go, 11000); }
    else requestAnimationFrame(go);

    // ---------- the business card: flip (button, or a tap on the card) ----------
    const flipEl = $('#flip'), flipBtn = $('#flip-btn'), front = $('.rzf-front'), back = $('.rzf-back');
    const fl = { on: false, a: 0, from: 0, to: 0, at: 0, run: false };
    const ease = u => u >= 1 ? 1 : 1 - Math.exp(-6.5 * u) * Math.cos(4.6 * u);
    const tick = now => {
      const u = Math.max(0, (now - fl.at) / 900);
      fl.a = u >= 1 ? fl.to : fl.from + (fl.to - fl.from) * ease(u); if (u >= 1) fl.run = false;
      front.style.transform = 'perspective(1400px) rotateY(' + fl.a.toFixed(2) + 'deg)';
      back.style.transform = 'perspective(1400px) rotateY(' + (fl.a - 180).toFixed(2) + 'deg)';
      if (fl.run) requestAnimationFrame(tick);
    };
    const setFlip = on => {
      fl.on = on; flipEl.classList.toggle('on', on);
      flipBtn.setAttribute('aria-pressed', on); flipBtn.classList.toggle('is-on', on);
      back.setAttribute('aria-hidden', !on); back.querySelectorAll('a').forEach(a => { a.tabIndex = on ? 0 : -1; });
      if (RM) return;   // reduced motion: a short crossfade of the faces (ryder.css)
      fl.from = fl.a; fl.to = on ? 180 : 0; fl.at = performance.now();
      if (!fl.run) { fl.run = true; requestAnimationFrame(tick); }
    };
    if (flipEl && flipBtn && front && back) {
      flipBtn.addEventListener('click', () => setFlip(!fl.on));
      flipEl.addEventListener('click', e => { if (!e.target.closest('a')) setFlip(!fl.on); });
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
  };
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot); else boot();
})();
