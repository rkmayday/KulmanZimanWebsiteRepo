/* Ziman Sites, /posts (the LinkedIn posts page in the /concept design). All our own code.
   - THE BACKGROUND: stage lights. Three soft cobalt beams (#2a4fc4, a pale #dfe6f5 core) fall from above the screen onto
     the navy (#050a1c to #0a1433), with a little drifting dust in them. The two outer beams sweep slowly on their own; the
     middle one swings to the post you hover (computers) or the post nearest the middle of the screen, and brightens a
     touch over a hovered post. Every move is eased (about .5 s), nothing jumps.
   - THE BIG VIEW: clicking a post opens it full size (fades and grows in); Esc, a click anywhere or the X closes it.
   - Phones: 30 fps, no hover; reduced motion: one still frame, the big view still works (with very short fades). */
(() => {
  'use strict';
  const D = document, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const mm = q => !!(window.matchMedia && matchMedia(q).matches);
  const RM = mm('(prefers-reduced-motion: reduce)');
  const FINE = mm('(hover: hover) and (pointer: fine)');

  const FRAG = `
#include <c3p-noise>
uniform vec2 u_aim;    // where the middle beam lands, CSS px (y up)
uniform float u_lift;  // 1 at rest, a little more over a hovered post
const vec3 TOP = vec3(.020, .039, .110);     // #050a1c
const vec3 LOW = vec3(.039, .078, .200);     // #0a1433
const vec3 COBALT = vec3(.165, .310, .769);  // #2a4fc4
const vec3 ICE = vec3(.875, .902, .961);     // #dfe6f5
float beam(vec2 q, vec2 o, vec2 tg, float w0, float H){
  vec2 d = normalize(tg - o), v = q - o;
  float a = dot(v, d);
  float perp = length(v - d * a);
  float w = w0 + max(a, 0.) * .2;                          // a cone: wider as it falls
  return exp(-perp * perp / (w * w)) * smoothstep(0., H * .25, a) * exp(-max(a, 0.) / (H * 1.7));
}
void main(){
  vec2 q = gl_FragCoord.xy / u_dpr;                         // CSS px, y up
  vec2 uv = gl_FragCoord.xy / u_res;
  float W = u_res.x / u_dpr, H = u_res.y / u_dpr, t = u_time;
  vec3 col = mix(LOW, TOP, smoothstep(0., 1., uv.y));
  float b1 = beam(q, vec2(W * .16, H * 1.12), vec2(W * (.22 + .10 * sin(t * .21)), 0.), 60., H);
  float b2 = beam(q, vec2(W * .50, H * 1.15), u_aim, 70., H) * u_lift;
  float b3 = beam(q, vec2(W * .84, H * 1.12), vec2(W * (.78 + .10 * sin(t * .17 + 2.)), 0.), 60., H);
  float dust = .8 + .4 * c3_noise(q * .006 + vec2(t * .04, -t * .07));
  float I = (b1 * .7 + b2 + b3 * .7) * dust;
  col = mix(col, COBALT, min(I * .30, .45));
  col += ICE * pow(min(I, 1.2), 3.) * .05;
  col = mix(col, TOP, smoothstep(.45, 1.2, length(uv - .5) * 1.4) * .6);   // vignette
  col += c3_grain(gl_FragCoord.xy, t) * .02;
  gl_FragColor = vec4(col, 1.);
}`;

  addEventListener('DOMContentLoaded', () => {
    /* ---------------- the big view ---------------- */
    const lb = $('#po-lb'), big = lb && $('img', lb);
    let last = null, shutT = 0;
    const open = btn => {
      clearTimeout(shutT);
      last = btn;
      big.src = btn.dataset.big; big.alt = ($('img', btn) || {}).alt || '';
      lb.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => lb.classList.add('on')));
      D.documentElement.style.overflow = 'hidden';
      $('.po-x', lb).focus({ preventScroll: true });
    };
    const shut = () => {
      if (lb.hidden) return;
      lb.classList.remove('on');
      D.documentElement.style.overflow = '';
      shutT = setTimeout(() => { lb.hidden = true; big.removeAttribute('src'); }, RM ? 20 : 380);
      if (last) last.focus({ preventScroll: true });
    };
    if (lb) {
      $$('.po-shot').forEach(b => b.addEventListener('click', () => open(b)));
      lb.addEventListener('click', shut);
      addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
    }

    /* ---------------- the background ---------------- */
    if (!window.C3BG) return;
    const cards = $$('.po-card');
    const aim = [innerWidth * .5, 0], T = [innerWidth * .5, 0];
    let lift = 1, liftT = 1, hot = null, qd = 0;
    function target() {
      const h = innerHeight;
      let el = hot;
      if (!el) { let bd = 1e9; for (const c of cards) { const r = c.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - h / 2); if (d < bd && r.bottom > 0 && r.top < h) { bd = d; el = c; } } }
      if (el) { const r = el.getBoundingClientRect(); T[0] = r.left + r.width / 2; T[1] = h - Math.max(0, Math.min(h, r.top + r.height * .55)); }
      else { T[0] = innerWidth * .5; T[1] = h * .1; }
      bg.invalidate && bg.invalidate();
    }
    const want = () => { if (!qd) qd = requestAnimationFrame(() => { qd = 0; target(); }); };
    const bg = C3BG.start({
      frag: FRAG,
      uniforms: { u_aim: aim, u_lift: 1 },
      dprCap: 2, phoneDprCap: 1.5, phoneFps: 30, fadeMs: 600,
      onFrame(s) {
        const e = 1 - Math.exp(-s.dt / .18);
        aim[0] += (T[0] - aim[0]) * e; aim[1] += (T[1] - aim[1]) * e;
        lift += (liftT - lift) * (1 - Math.exp(-s.dt / .15));
        bg.uniforms.u_lift = lift;
        return !s.reduced && (Math.abs(T[0] - aim[0]) + Math.abs(T[1] - aim[1]) > .5 || Math.abs(liftT - lift) > .002);
      }
    });
    target(); aim[0] = T[0]; aim[1] = T[1];
    addEventListener('scroll', want, { passive: true });
    addEventListener('resize', want);
    if (FINE && !RM) cards.forEach(c => {
      c.addEventListener('pointerenter', () => { hot = c; liftT = 1.35; want(); });
      c.addEventListener('pointerleave', () => { if (hot === c) hot = null; liftT = 1; want(); });
    });
  });
})();
