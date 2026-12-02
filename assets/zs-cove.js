// Ryder Ziman page (Dec 2, Ryder: "make a new design for the Ryder Ziman page, I don't like the current one").
// A STAGE OF LIGHT (after Scrolltide's "Light Cove"), one WebGL shader in black, white and navy: lanes of navy light run
// down a back wall behind the business card, round the corner and out across a glossy black floor toward you; white
// comets of light travel along some lanes; the floor mirrors the wall softly; the lanes meet right behind the card.
// On load the light pours down the lanes from the top. Every light dims inside the text's box so the bio stays easy to
// read. Nothing follows the mouse. "Reduce motion" = one still frame. No WebGL = the plain black page.
(() => {
  const card = document.getElementById('flip'); if (!card) return;
  const cv = document.createElement('canvas'); cv.className = 'rz-cove'; cv.setAttribute('aria-hidden', 'true'); document.body.prepend(cv);
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) { cv.remove(); return; }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;
uniform vec2 R; uniform vec2 C; uniform float F; uniform float T; uniform float A; uniform vec4 TR; uniform float DP;
const float H = 1.05;   // the eye's height above the floor
const float D = 7.;     // how far back the wall stands
const float W = .62;    // the space between lanes
const float TOP = 7.;   // how high up the wall the lanes start
float hash(float n){ return fract(sin(n * 91.345) * 47453.21); }
float hash2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// one point on a lane: x across the stage, s along the lane (0 at the top of the wall, growing toward you), t its distance
vec3 lane(float x, float s, float t){
  float lx = x / W, k = floor(lx + .5), dx = abs(lx - k) * W;
  float lw = t / F * 1.15 + .0035;                                  // about a pixel wide at any distance
  float core = exp(-dx * dx / (lw * lw)), glow = exp(-dx / (lw * 7. + .02));
  float top = smoothstep(0., 2.4, s);                                // the lanes come out of the dark at the top
  float reach = A * (TOP + D + 7.), lit = smoothstep(reach + .8, reach - .8, s);   // the light pours down on load
  float hk = hash(k + 17.), L = 9. + hk * 6.;
  float pos = mod(T * (1.5 + hk) + hk * 23. - s, L);               // 0 at a comet's head, growing behind it
  float comet = step(.4, hk) * exp(-pos * 2.2) * smoothstep(-.02, .04, pos);
  vec3 navy = vec3(.16, .30, .86), ice = vec3(.72, .8, 1.), white = vec3(.96, .97, 1.), deep = vec3(.04, .08, .27);
  vec3 c = navy * core * .5 + deep * glow * .5 + (white * core * 1.7 + ice * glow * .55) * comet;
  return c * top * lit * exp(-t * .045);
}
void main(){
  vec2 fc = gl_FragCoord.xy, uv = (fc - C) / F;
  vec3 ro = vec3(0., H, 0.), rd = normalize(vec3(uv.x, uv.y - .02, -1.));
  float tf = rd.y < 0. ? -ro.y / rd.y : 1e9, tw = (-D - ro.z) / rd.z;
  vec3 c = vec3(.006, .008, .017);
  if (tf < tw) {                                                     // the floor, in front of the wall
    vec3 P = ro + rd * tf; float s = TOP + (P.z + D);
    c += lane(P.x, s, tf);
    // the floor is glossy: it mirrors the wall
    vec3 rr = vec3(rd.x, -rd.y, rd.z); float t2 = (-D - P.z) / rr.z; vec3 Q = P + rr * t2;
    c += lane(Q.x, TOP - Q.y, tf + t2) * .32 * smoothstep(0., 3., -P.z);
    c += vec3(.04, .08, .27) * .22 * exp(-abs(P.x) * .35) * exp(-tf * .06);
  } else {                                                           // the back wall
    vec3 P = ro + rd * tw; c += lane(P.x, TOP - P.y, tw);
  }
  // the corner where the wall meets the floor glows a little, and a soft light sits right behind the card
  float corner = abs(uv.y - .02 + H / D);
  c += vec3(.16, .3, .86) * .18 * exp(-corner * F * .02) * smoothstep(0., .25, A);
  c += vec3(.05, .1, .34) * .55 * exp(-length(uv) * 2.4);
  // the card and the text keep a calm backdrop: a rounded shape that fades out over a long, soft edge, never a box
  // (Ryder, Dec 2: 'make the black box fade better so it doesn't look so boxy')
  vec2 bc = (TR.xy + TR.zw) * .5, bh = (TR.zw - TR.xy) * .5 + 36. * DP;
  float br = min(bh.x, bh.y) * .62; vec2 qq = abs(fc - bc) - (bh - br);
  float sd = length(max(qq, 0.)) + min(max(qq.x, qq.y), 0.) - br;
  c *= mix(.2, 1., smoothstep(-80. * DP, 190. * DP, sd));
  c += (hash2(fc + floor(T * 24.) * 17.) - .5) * .022;               // film grain
  vec2 v = fc / R - .5; c *= 1. - .7 * dot(v, v);                    // vignette
  gl_FragColor = vec4(max(c, 0.), 1.);
}`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS); if (!vs || !fs) { cv.remove(); return; }
  const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); return; }
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n), uR = U('R'), uC = U('C'), uF = U('F'), uT = U('T'), uA = U('A'), uTR = U('TR'), uDP = U('DP');
  const txt = document.querySelector('.rz1 .txt');
  // the lanes meet right behind the card; the light dims in one box behind the card AND the text (Ryder, Dec 2: extend
  // the dark box left so it is behind the photo too). The box is kept in page coordinates, so it moves if the page scrolls.
  let dpr = 1, H = 0, cx = 0, cy = 0, foc = 800, TRv = [-1e5, -1e5, -1e5, -1e5], box = null;
  const measure = () => { dpr = Math.min(devicePixelRatio || 1, fine ? 1.5 : 1.25); const W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.viewport(0, 0, cv.width, cv.height);
    const prev = card.style.transform; card.style.transform = 'none'; const r = card.getBoundingClientRect(); card.style.transform = prev;
    cx = (r.left + r.width / 2) * dpr; cy = (H - (r.top + r.height * .55)) * dpr; foc = Math.max(W, H * 1.1) * .62 * dpr;
    const tr = txt ? txt.getBoundingClientRect() : null;
    box = { l: Math.min(r.left, tr ? tr.left : r.left), t: Math.min(r.top, tr ? tr.top : r.top) + scrollY,
      r: Math.max(r.right, tr ? tr.right : r.right), b: Math.max(r.bottom, tr ? tr.bottom : r.bottom) + scrollY }; };
  const boxNow = () => { if (!box) return; const t = box.t - scrollY, b = box.b - scrollY; TRv = [box.l * dpr, (H - b) * dpr, box.r * dpr, (H - t) * dpr]; };
  let t = 0, last = 0, a = reduce ? 1 : 0, t0 = 0, started = false, raf = 0;
  const draw = () => { boxNow(); gl.uniform2f(uR, cv.width, cv.height); gl.uniform2f(uC, cx, cy); gl.uniform1f(uF, foc); gl.uniform1f(uT, reduce ? 6 : t); gl.uniform1f(uA, a);
    gl.uniform4f(uTR, TRv[0], TRv[1], TRv[2], TRv[3]); gl.uniform1f(uDP, dpr); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const loop = now => { raf = 0; const dt = Math.min(.05, last ? (now - last) / 1000 : .016); last = now; t += dt;
    if (started) a = Math.min(1, (now - t0) / 2800); draw(); if (!document.hidden) raf = requestAnimationFrame(loop); };
  const start = () => { if (started) return; started = true; t0 = performance.now() + 200; cv.classList.add('on'); };
  const again = () => { measure(); if (reduce) draw(); };
  measure();
  addEventListener('resize', again); addEventListener('load', again); document.fonts && document.fonts.ready.then(again); setTimeout(again, 400);
  if (reduce) { cv.classList.add('on'); draw(); return; }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf) { last = 0; raf = requestAnimationFrame(loop); } });
  raf = requestAnimationFrame(loop);
  if (document.documentElement.classList.contains('loading')) addEventListener('zs:shown', start, { once: true }); else start();
})();
