// Ryder Ziman page (Dec 2, Ryder: "redo the windy design, not the layout, something mind blowing, with the navy touch").
// The drifting threads are replaced by a TOTAL ECLIPSE in black, white and navy, drawn by one WebGL shader:
// a black moon sits right behind the business card; the page opens on the "diamond ring" (one bead of sunlight with a
// starburst at the moon's edge), then the corona blooms around the card: navy and ice streamers that drift outward,
// a white inner ring, faint rays and film grain, breathing slowly. Nothing follows the mouse.
// "Reduce motion" gets one still frame of the full corona; no WebGL keeps the plain black page.
(() => {
  const card = document.getElementById('flip'); if (!card) return;
  const cv = document.createElement('canvas'); cv.className = 'rz-ecl'; cv.setAttribute('aria-hidden', 'true'); document.body.prepend(cv);
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) { cv.remove(); return; }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;
uniform vec2 R; uniform vec2 C; uniform float RAD; uniform float T; uniform float A; uniform vec4 TR; uniform float DP;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.07 + vec2(3.1, 1.7); a *= .5; } return s; }
void main(){
  vec2 fc = gl_FragCoord.xy, p = (fc - C) / RAD;
  float r = length(p), ang = atan(p.y, p.x), e = max(r - 1., 0.), o = step(1., r);
  vec2 q = fc / R.y;
  // deep space: black with a slow, faint navy haze
  float hz = fbm(q * 1.6 + vec2(T * .012, -T * .008));
  vec3 col = vec3(.006, .008, .016) + vec3(.03, .06, .17) * pow(hz, 2.2) * .9;
  float k = smoothstep(.28, .95, A) * (.93 + .07 * sin(T * .55));
  float td = max(max(TR.x - fc.x, fc.x - TR.z), max(TR.y - fc.y, fc.y - TR.w));
  float lf = mix(.16, 1., smoothstep(-30. * DP, 90. * DP, td));   // the light stays off the text
  // the corona: streamers that drift outward, an inner ring, the bright edge, a wide halo and faint rays
  float s1 = fbm(vec2(ang * 2.6 + .3 * sin(T * .05), e * 1.3 - T * .045));
  float s2 = fbm(vec2(ang * 7. - T * .02, e * 3. - T * .07));
  float st = pow(s1, 1.6) * .9 + pow(s2, 3.) * .8;
  float corona = o * exp(-e * (2.6 - .9 * st)) * (.22 + 1.4 * st);
  float inner = o * exp(-e * 14.), rim = o * exp(-e * 70.), wide = o * exp(-e * .9) * .22;
  float rays = o * pow(max(0., sin(ang * 14. + fbm(vec2(ang * 2., T * .03)) * 5.)), 18.) * exp(-e * .5) * .25;
  vec3 white = vec3(.93, .96, 1.), ice = vec3(.66, .76, 1.), navy = vec3(.16, .3, .86), deep = vec3(.05, .11, .4);
  vec3 lit = deep * wide * k * 1.6 + mix(navy, ice, clamp(corona, 0., 1.)) * corona * k * .95
    + white * inner * (.22 + .78 * k) + white * rim * (.45 + .55 * k) + navy * rays * k;
  // the diamond ring: one bead of sunlight at the edge with a starburst, just before totality
  float b = smoothstep(0., .12, A) * (1. - smoothstep(.32, .62, A));
  vec2 d = p - vec2(cos(2.79), sin(2.79));   // upper left, where the card does not cover the moon's edge
  float dl = length(d);
  float bead = .03 / (dl * dl * 5. + .003);
  float star = exp(-abs(d.y) * 140.) * exp(-abs(d.x) * 1.05) + exp(-abs(d.x) * 140.) * exp(-abs(d.y) * 1.05);
  float diag = (exp(-abs(d.x + d.y) * 110.) + exp(-abs(d.x - d.y) * 110.)) * exp(-dl * 1.8) * .45;
  lit += (white * (bead + star * 1.1 + diag) + ice * exp(-dl * 2.4) * .8) * b;
  col += lit * lf;
  // the moon: pure black with the faintest earthshine
  float m = 1. - smoothstep(.996, 1.004, r);
  col = mix(col, vec3(.006, .008, .016) + vec3(.012, .02, .05) * (1. - r) * k, m);
  // film grain and a soft vignette
  col += (hash(fc + floor(T * 24.) * 17.) - .5) * .028;
  vec2 v = fc / R - .5; col *= 1. - .72 * dot(v, v);
  gl_FragColor = vec4(max(col, 0.), 1.);
}`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS); if (!vs || !fs) { cv.remove(); return; }
  const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); return; }
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n), uR = U('R'), uC = U('C'), uRAD = U('RAD'), uT = U('T'), uA = U('A'), uTR = U('TR'), uDP = U('DP');
  const txt = document.querySelector('.rz1 .txt'); let TRv = [-1e5, -1e5, -1e5, -1e5];
  // the moon sits right behind the card: its centre is the card's, its radius just past the card's corners
  let dpr = 1, W = 0, H = 0, cx = 0, cy = 0, rad = 100;
  const measure = () => { dpr = Math.min(devicePixelRatio || 1, fine ? 1.5 : 1); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.viewport(0, 0, cv.width, cv.height);
    const prev = card.style.transform; card.style.transform = 'none';   // measure the card flat (it tilts and flips)
    const r = card.getBoundingClientRect(); card.style.transform = prev;
    const mx = r.left + r.width / 2, my = r.top + r.height / 2, big = Math.max(r.width, r.height); let rr = big / 2 * 1.07;
    const tr = txt ? txt.getBoundingClientRect() : null;
    if (tr && tr.left > r.right - 4) rr = Math.min(rr, tr.left - mx - 16); else if (tr && tr.top > r.bottom - 4) rr = Math.min(rr, tr.top - my + 24);
    rr = Math.max(rr, big * .44);
    cx = mx * dpr; cy = (H - my) * dpr; rad = rr * dpr;
    TRv = tr ? [tr.left * dpr, (H - tr.bottom) * dpr, tr.right * dpr, (H - tr.top) * dpr] : [-1e5, -1e5, -1e5, -1e5]; };
  let t = 0, last = 0, a = reduce ? 1 : 0, t0 = 0, started = false, raf = 0;
  const draw = () => { gl.uniform2f(uR, cv.width, cv.height); gl.uniform2f(uC, cx, cy); gl.uniform1f(uRAD, rad); gl.uniform1f(uT, t); gl.uniform1f(uA, a); gl.uniform4f(uTR, TRv[0], TRv[1], TRv[2], TRv[3]); gl.uniform1f(uDP, dpr); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const loop = now => { raf = 0; const dt = Math.min(.05, last ? (now - last) / 1000 : .016); last = now; t += dt;
    if (started) a = Math.min(1, (now - t0) / 3400); draw(); if (!document.hidden) raf = requestAnimationFrame(loop); };
  const start = () => { if (started) return; started = true; t0 = performance.now() + 250; cv.classList.add('on'); };
  measure();
  addEventListener('resize', () => { measure(); if (reduce) draw(); });
  addEventListener('load', () => { measure(); if (reduce) draw(); });
  document.fonts && document.fonts.ready.then(() => { measure(); if (reduce) draw(); });
  setTimeout(() => { measure(); if (reduce) draw(); }, 400);
  if (reduce) { cv.classList.add('on'); draw(); return; }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf) { last = 0; raf = requestAnimationFrame(loop); } });
  raf = requestAnimationFrame(loop);
  if (document.documentElement.classList.contains('loading')) addEventListener('zs:shown', start, { once: true }); else start();
})();
