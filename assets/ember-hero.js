// Ember Roast sample, the opening: a real 3D cup on its saucer (three.js), glazed cream with the flame-and-bean mark.
// Pick a drink and the cup lifts away, a fresh one drops in and the drink is poured as you watch: espresso, then
// steamed milk, then the latte art, drawn by a small fluid simulation so it moves like the real thing. Drag the cup to
// spin it on the saucer; drag across the foam to stir the art. Embers drift up and roasted beans float past.
// The idea comes from Scrolltide's pour and slosh effects; every line here is our own code.
// Without WebGL a still photo of the cup stands in. With reduced motion the drink is already poured and nothing drifts.
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const hero = $('.hero'), slot = $('#cupSlot'), canvas = $('#er3d');
  if (!hero || !slot || !canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const small = !fine || Math.min(screen.width, screen.height) < 700;
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const sm = v => { v = cl(v); return v * v * (3 - 2 * v); };
  const mix = (a, b, t) => a + (b - a) * t;
  const eOut = t => 1 - Math.pow(1 - cl(t), 3), eIn = t => Math.pow(cl(t), 2.2);
  const eIO = t => { t = cl(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  // ---------- the drinks (prices and sizes match the menu further down) ----------
  const DR = [
    { name: 'Latte', art: 'Heart', meta: '$4.50 · 12 oz', size: 1, kind: 'heart', milky: .92, choc: 0 },
    { name: 'Flat white', art: 'Rosetta', meta: '$4.25 · 6 oz', size: .86, kind: 'rosetta', milky: .8, choc: 0 },
    { name: 'Cortado', art: 'Tulip', meta: '$3.75 · 4 oz', size: .76, kind: 'tulip', milky: .72, choc: 0 },
    { name: 'Mocha', art: 'Chocolate web', meta: '$5.00 · 12 oz', size: 1, kind: 'web', milky: .7, choc: 1 },
    { name: 'Espresso', art: 'Crema', meta: '$3.00 · double', size: .64, kind: 'crema', milky: 0, choc: 0 },
  ];
  const ui = { no: $('#cupNo'), art: $('#cupArt'), name: $('#cupName'), meta: $('#cupMeta'), dots: $$('.cd-dot'), again: $('#cupAgain') };
  let cur = 0;
  const words = i => {
    const d = DR[i];
    ui.no.textContent = '0' + (i + 1); ui.art.textContent = d.art; ui.name.textContent = d.name; ui.meta.textContent = d.meta;
    ui.dots.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    if (!reduce) { ui.name.classList.remove('swap'); void ui.name.offsetWidth; ui.name.classList.add('swap'); }
  };
  let pick = i => { cur = i; words(i); };            // until the 3D is up, picking only changes the words
  $$('.cd-arrow').forEach(b => b.addEventListener('click', () => pick((cur + +b.dataset.dir + DR.length) % DR.length)));
  ui.dots.forEach((b, k) => b.addEventListener('click', () => pick(k)));
  if (ui.again) ui.again.addEventListener('click', () => pick(cur, true));
  addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
    if (hero.getBoundingClientRect().bottom < innerHeight * .45) return;
    if (e.key === 'ArrowLeft') pick((cur + DR.length - 1) % DR.length); else if (e.key === 'ArrowRight') pick((cur + 1) % DR.length);
  });

  const fail = () => { canvas.remove(); const im = $('.cup-poster', slot); if (im) im.hidden = false; slot.style.cursor = 'default'; const h = $('.cup-hint span'); if (h) h.textContent = 'Pick a drink'; };
  if (!window.THREE) { fail(); return; }
  const T = THREE;
  let R;
  try { R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { R = null; }
  if (!R || !R.getContext()) { fail(); return; }
  const gl = R.getContext();
  R.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.3 : 1.6));
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = .96;
  R.setClearColor(0x000000, 0);
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  const C = h => new T.Color(h).convertSRGBToLinear();

  // ---------- the studio: soft boxes for the glaze to reflect, a warm key light and an ember rim light ----------
  const scene = new T.Scene();
  {
    const pm = new T.PMREMGenerator(R), env = new T.Scene();
    const sky = new T.Mesh(new T.SphereGeometry(20, 32, 16), new T.MeshBasicMaterial({ side: T.BackSide, vertexColors: true }));
    const P = sky.geometry.attributes.position, col = [];
    for (let i = 0; i < P.count; i++) { const y = P.getY(i) / 20, c = C('#0a0503').lerp(C('#3a2214'), sm((y + .3) / 1.2)); col.push(c.r, c.g, c.b); }
    sky.geometry.setAttribute('color', new T.Float32BufferAttribute(col, 3)); env.add(sky);
    const card = (w, h, x, y, z, hex, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ side: T.DoubleSide }));
      m.material.color.copy(C(hex)).multiplyScalar(k); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
    card(8, 6, -9, 9, 11, '#fff3e4', 3.4);       // the key soft box: front left, high
    card(14, 2.2, 0, 15, -1, '#fff0de', 1.5);    // a strip overhead
    card(2.6, 12, 13, 3, -9, '#ff6a1f', 4.2);    // the ember rim, back right
    card(3, 10, -13, 2, -7, '#ffb070', 1.1);     // warm kicker, back left
    card(18, 4, 0, -8, 7, '#4a2a18', .7);        // bounce off the table
    scene.environment = pm.fromScene(env, .04).texture; pm.dispose();
  }
  const KEY = new T.Vector3(-9, 16, 11);
  const key = new T.DirectionalLight(C('#fff0dc'), 1.8); key.position.copy(KEY); scene.add(key);
  key.castShadow = true; key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 2, far: 60 }); key.shadow.bias = -.0004; key.shadow.normalBias = .03;
  const rim = new T.PointLight(C('#ff6a1f'), 3.4, 70, 1.5); rim.position.set(12, 9, -10); scene.add(rim);
  scene.add(new T.HemisphereLight(C('#ffe6cc'), C('#1c0e08'), .42));

  // ---------- the cup: a turned profile (foot, bowl, rolled lip, inside), a strap handle and a saucer ----------
  const SEG = small ? 72 : 112;
  const V2 = ([x, y]) => new T.Vector2(x, y);
  const spl = (pts, n) => new T.SplineCurve(pts.map(V2)).getSpacedPoints(n);
  const OUT = [[0, .16], [1.5, .16], [1.62, .05], [1.8, 0], [2.0, 0], [2.12, .08]].map(V2)
    .concat(spl([[2.16, .26], [2.6, .55], [3.25, 1.05], [3.85, 1.75], [4.28, 2.6], [4.52, 3.45], [4.63, 4.2], [4.66, 4.5]], 40))
    .concat([[4.65, 4.58], [4.6, 4.645], [4.53, 4.67], [4.46, 4.64], [4.42, 4.57]].map(V2));
  const IN = spl([[4.41, 4.5], [4.38, 4.1], [4.25, 3.35], [3.95, 2.55], [3.45, 1.8], [2.8, 1.18], [2.0, .82], [1.0, .66], [0, .62]], 44);
  const HC = 4.7;                                   // the print runs the full height of the cup
  const outerGeo = new T.LatheGeometry(OUT, SEG, Math.PI, Math.PI * 2);
  { const P = outerGeo.attributes.position, uv = outerGeo.attributes.uv; for (let i = 0; i < P.count; i++) uv.setY(i, cl(P.getY(i) / HC)); }
  const innerGeo = new T.LatheGeometry(IN, SEG, Math.PI, Math.PI * 2);
  const rOut = y => { for (let i = 7; i < OUT.length; i++) if (OUT[i].y >= y) { const a = OUT[i - 1], b = OUT[i]; return mix(a.x, b.x, (y - a.y) / Math.max(1e-6, b.y - a.y)); } return 4.66; };
  const rIn = y => { for (let i = IN.length - 1; i > 0; i--) if (IN[i - 1].y >= y) { const a = IN[i], b = IN[i - 1]; return mix(a.x, b.x, (y - a.y) / Math.max(1e-6, b.y - a.y)); } return 4.41; };
  const handleGeo = new T.TubeGeometry(new T.CatmullRomCurve3([[4.45, 3.85], [5.35, 4.02], [6.35, 3.6], [6.62, 2.62], [6.05, 1.76], [4.7, 1.45], [3.38, 1.3]].map(([x, y]) => new T.Vector3(x, y, 0))), 72, .34, 16, false);
  handleGeo.scale(1, 1, 1.45);
  const SAU = [[0, .12], [2.7, .12], [2.85, .03], [3.0, 0], [3.25, 0], [3.38, .08]].map(V2)
    .concat(spl([[3.4, .1], [5.2, .32], [6.6, .62], [7.4, .9], [7.72, 1.08]], 22))
    .concat([[7.68, 1.15], [7.6, 1.18], [7.52, 1.16]].map(V2))
    .concat(spl([[7.45, 1.12], [6.9, .9], [5.6, .58], [4.0, .43], [2.9, .38]], 22))
    .concat([[2.55, .36], [2.4, .34], [0, .34]].map(V2));
  const saucerGeo = new T.LatheGeometry(SAU, SEG, Math.PI, Math.PI * 2);
  const SAUCER_TOP = .34;

  // the print: the flame-and-bean mark and the name on the front, a thin ember line under the lip
  const FLAME = 'M50 9 C 61 22 77 34 77 57 C 77 75 65 89 50 89 C 35 89 23 75 23 57 C 23 43 33 33 38 21 C 42 31 46 35 50 37 C 53 28 53 19 50 9 Z';
  const CREASE = 'M50 48 C 44 56 56 62 50 68 C 45 73 54 77 50 81';
  const PW = small ? 1024 : 2048, PH = Math.round(PW / 5.6);
  const pc = document.createElement('canvas'); pc.width = PW; pc.height = PH;
  const printTex = new T.CanvasTexture(pc); printTex.encoding = T.sRGBEncoding; printTex.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy());
  const drawPrint = () => {
    const g = pc.getContext('2d'), W = PW, H = PH, Y = y => H * (1 - y / HC);
    g.fillStyle = '#efe5d8'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#e8743b'; g.fillRect(0, Y(4.43), W, H * .075 / HC);
    const sx = y => W / (2 * Math.PI * rOut(y)), sy = H / HC;
    const mark = (u, y, hgt) => {
      const k = hgt / 80; g.save(); g.translate(u * W, Y(y)); g.scale(sx(y) * k, sy * k); g.translate(-50, -49);
      const gr = g.createLinearGradient(0, 9, 0, 89); gr.addColorStop(0, '#ffb066'); gr.addColorStop(.6, '#ee7a3a'); gr.addColorStop(1, '#d8551f');
      g.fillStyle = gr; g.fill(new Path2D(FLAME));
      g.translate(50, 64); g.rotate(-18 * Math.PI / 180); g.translate(-50, -64);
      g.fillStyle = '#1e0f08'; g.beginPath(); g.ellipse(50, 64, 12.5, 17, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#ee7a3a'; g.lineWidth = 3.6; g.lineCap = 'round'; g.stroke(new Path2D(CREASE)); g.restore();
    };
    const word = (txt, u, y, size, track, font, color) => {
      g.save(); g.translate(u * W, Y(y)); g.scale(sx(y) / 100, sy / 100);
      g.font = `${font} ${size * 100}px Fraunces, Georgia, serif`; g.fillStyle = color; g.textBaseline = 'middle';
      const ch = [...txt], ws = ch.map(c => g.measureText(c).width), tot = ws.reduce((a, b) => a + b, 0) + track * 100 * (ch.length - 1);
      let x = -tot / 2; ch.forEach((c, i) => { g.fillText(c, x, 0); x += ws[i] + track * 100; }); g.restore();
    };
    mark(.5, 3.45, 1.5);
    word('EMBER ROAST', .5, 2.45, .34, .075, '700', '#2b1a12');
  };
  drawPrint();
  if (document.fonts && document.fonts.load) document.fonts.load('700 40px Fraunces').then(() => { drawPrint(); printTex.needsUpdate = true; wake(); }).catch(() => {});

  const glaze = new T.MeshPhysicalMaterial({ color: C('#efe5d8'), roughness: .3, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: 1.05 });
  const printed = new T.MeshPhysicalMaterial({ color: 0xffffff, map: printTex, roughness: .3, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: 1.05 });
  const shadowOf = m => { m.castShadow = true; m.receiveShadow = true; return m; };

  const carrier = new T.Group(); scene.add(carrier);           // lifts, drops and scales cup and saucer together
  const darkGlaze = new T.MeshPhysicalMaterial({ color: C('#3a2316'), roughness: .34, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.2 });
  const saucer = shadowOf(new T.Mesh(saucerGeo, darkGlaze)); carrier.add(saucer);
  const cupG = new T.Group(); cupG.position.y = SAUCER_TOP; carrier.add(cupG);
  const spinner = new T.Group(); cupG.add(spinner);            // the cup itself turns; the drink stays put
  const outer = shadowOf(new T.Mesh(outerGeo, printed)), inner = shadowOf(new T.Mesh(innerGeo, glaze)), handle = shadowOf(new T.Mesh(handleGeo, glaze));
  spinner.add(outer, inner, handle);
  const ground = new T.Mesh(new T.PlaneGeometry(80, 80), new T.ShadowMaterial({ opacity: .42 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  // soft contact shadow under the saucer (the shadow map alone looks too crisp at the foot)
  const blobTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(0,0,0,.75)'); gr.addColorStop(.55, 'rgba(0,0,0,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })();
  const contact = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, toneMapped: false }));
  contact.rotation.x = -Math.PI / 2; contact.position.y = .01; scene.add(contact);

  // ---------- the drink: a disc of liquid inside the cup, colored by the simulation ----------
  const LQ = {
    uDye: { value: null }, uTx: { value: 1 / 512 }, uMilky: { value: 0 }, uChoc: { value: 0 }, uArt: { value: 1 }, uL: { value: KEY.clone().normalize() },
    cEsp: { value: C('#2a1207') }, cCre: { value: C('#b8662a') }, cLat: { value: C('#b07a4c') }, cFoam: { value: C('#f8f0e3') }, cCoc: { value: C('#3a1a0b') }, cChoc: { value: C('#5e2e16') },
  };
  const liquidMat = new T.ShaderMaterial({ uniforms: LQ,
    vertexShader: 'varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform sampler2D uDye; uniform float uTx, uMilky, uChoc, uArt; uniform vec3 uL, cEsp, cCre, cLat, cFoam, cCoc, cChoc;
      varying vec2 vUv; varying vec3 vW;
      float foam(vec2 p){ return smoothstep(.1, .62, texture2D(uDye, p).r * uArt); }
      void main(){
        vec4 d = texture2D(uDye, vUv);
        float m = smoothstep(.1, .62, d.r * uArt), cr = clamp(d.g, 0., 1.);
        vec3 base = mix(cEsp, cCre, cr);
        base = mix(base, cLat * (.8 + .32 * cr), uMilky);
        base = mix(base, cChoc * (.82 + .3 * cr), uChoc);
        base *= 1. - .3 * smoothstep(.015, .16, d.r * uArt) * (1. - m);          // the thin darker line where foam meets crema
        vec3 col = mix(base, cFoam * (.92 + .08 * cr), m);
        col = mix(col, cCoc, smoothstep(.15, .7, d.b) * .94);
        float hx = foam(vUv + vec2(uTx, 0.)) - foam(vUv - vec2(uTx, 0.)), hy = foam(vUv + vec2(0., uTx)) - foam(vUv - vec2(0., uTx));
        vec3 n = normalize(vec3(-hx * 1.4, 1., hy * 1.4));
        vec3 V = normalize(cameraPosition - vW), H = normalize(uL + V);
        vec2 q = vUv - .5; float r = length(q) * 2.;
        float ndl = clamp(dot(n, uL), 0., 1.);
        float shade = 1. - .5 * smoothstep(.62, 1., r) * clamp(dot(q / max(r * .5, 1e-4), vec2(-.55, -.83)), 0., 1.);
        col *= (.6 + .48 * ndl) * (1. - .42 * smoothstep(.84, 1., r)) * shade;
        col += vec3(1., .92, .82) * pow(clamp(dot(n, H), 0., 1.), mix(160., 60., m)) * mix(.3, .05, m);
        col += vec3(1., .45, .16) * smoothstep(.9, .99, r) * clamp(dot(q / max(r * .5, 1e-4), vec2(.6, .8)), 0., 1.) * .16;
        gl_FragColor = vec4(col, 1.);
        #include <tonemapping_fragment>
        #include <encodings_fragment>
      }` });
  const liquid = new T.Mesh(new T.CircleGeometry(1, SEG), liquidMat);
  liquid.geometry.rotateX(-Math.PI / 2); cupG.add(liquid);
  const LV0 = .72, LV1 = 4.3;                                     // the drink's height inside the cup, empty to brim
  let level = 0;
  const setLevel = f => { level = f; const y = mix(LV0, LV1, f), r = rIn(y) * 1.012; liquid.position.y = y; liquid.scale.set(r, 1, r); liquid.visible = f > .004; };

  // the pour: a glossy stream from above
  const streamMat = new T.MeshStandardMaterial({ color: C('#4a200c'), roughness: .16, metalness: 0, envMapIntensity: 1.3 });
  const stream = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 18, 1, true), streamMat);
  stream.geometry.translate(0, .5, 0); stream.visible = false; cupG.add(stream);
  const SC = { esp: C('#4a200c'), milk: C('#f2e8da'), choc: C('#3a1608') };

  // steam: a few soft billboards
  const NOISE = `float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }`;
  const glow = { blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor, transparent: true, depthWrite: false, toneMapped: false };
  const steamU = { uTime: { value: 0 }, uAmt: { value: 0 } };
  const steam = new T.Group(); scene.add(steam);
  [[-.9, .3, 0], [.8, .0, 4.1], [0, .5, 8.3]].forEach(([x, z, seed], k) => {
    const m = new T.Mesh(new T.PlaneGeometry(5.2, 9), new T.ShaderMaterial(Object.assign({ uniforms: { uTime: steamU.uTime, uAmt: steamU.uAmt, uSeed: { value: seed } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float uTime, uAmt, uSeed; varying vec2 vUv; ${NOISE}
        float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++){ s += a * n(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
        void main(){
          float y = vUv.y, x = vUv.x - .5 + sin(y * 4. - uTime * .8 + uSeed) * .08 * y;
          float f = fbm(vec2(x * 3.4 + uSeed, y * 2.4 - uTime * .42));
          float a = smoothstep(.45, .8, f) * smoothstep(.05, .4, y) * (1. - smoothstep(.45, 1., y)) * (1. - smoothstep(.08, .36, abs(x))) * uAmt;
          gl_FragColor = vec4(vec3(1., .95, .88) * a * .26, a * .1);
        }` }, glow)));
    m.position.set(x, 5.6 + 4.5 + k * .3, z); m.renderOrder = 3; steam.add(m);
  });

  // embers rising through the whole opening
  const EN = small ? 70 : 150, eu = { uTime: { value: 0 }, uPx: { value: 300 }, uY0: { value: -10 }, uY1: { value: 30 } };
  const emberGeo = new T.BufferGeometry();
  {
    const pos = new Float32Array(EN * 3), seed = new Float32Array(EN * 4);
    for (let i = 0; i < EN; i++) { seed.set([1.1 + Math.random() * 2.2, Math.random(), .5 + Math.random() * 1.1, Math.random()], i * 4); pos.set([Math.random(), Math.random(), Math.random()], i * 3); }
    emberGeo.setAttribute('position', new T.BufferAttribute(pos, 3)); emberGeo.setAttribute('aSeed', new T.BufferAttribute(seed, 4));
  }
  const embers = new T.Points(emberGeo, new T.ShaderMaterial(Object.assign({ uniforms: Object.assign(eu, { uMin: { value: new T.Vector3() }, uSize: { value: new T.Vector3(1, 1, 1) } }),
    vertexShader: `attribute vec4 aSeed; uniform float uTime, uPx; uniform vec3 uMin, uSize; varying float vA; varying vec3 vC;
      void main(){
        float life = fract(position.y + uTime * aSeed.x / uSize.y);
        vec3 p = uMin + vec3(position.x, life, position.z) * uSize;
        p.x += sin(uTime * .55 + aSeed.y * 6.28) * 1.3 + sin(uTime * 1.7 + aSeed.y * 21.) * .35;
        p.z += cos(uTime * .45 + aSeed.y * 9.) * .9;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSeed.z * uPx / -mv.z;
        vA = smoothstep(0., .12, life) * (1. - smoothstep(.55, 1., life)) * (.5 + .5 * sin(uTime * (3. + aSeed.w * 5.) + aSeed.y * 40.));
        vC = mix(vec3(1., .82, .5), vec3(1., .36, .1), aSeed.w);
      }`,
    fragmentShader: 'varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - .5); float a = smoothstep(.5, .0, d); a *= a * vA; gl_FragColor = vec4(vC * a * 1.5, a * .5); }' }, glow)));
  embers.frustumCulled = false; embers.renderOrder = 4; scene.add(embers);

  // roasted beans: a few drifting in the air, a few on the table
  const beanGeo = (() => {
    const g = new T.SphereGeometry(1, 30, 22), P = g.attributes.position, v = new T.Vector3();
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i);
      let x = v.x * .6, y = v.y * .44, z = v.z * .84;
      if (y < 0) y *= .38;                                          // the flat face
      const s = .09 * Math.sin(v.z * 3.1), d = v.x * .6 - s;       // an S-shaped crease down it
      y += Math.exp(-(d * d) / .0045) * sm((-v.y - .1) / .45) * .17;
      P.setXYZ(i, x, y, z);
    }
    g.computeVertexNormals(); return g;
  })();
  const BEAN_FLY = [[-10.5, 9.5, -4, .75], [10.5, 10.5, -6, .7], [-11.5, 2.2, 2.5, .8], [11.2, 3.4, 1.5, .85], [-6.5, 14.5, -9, .6], [6.8, 15.5, -11, .55], [14.5, 7.5, -13, .6], [-15, 8, -12, .55], [3.5, 13, 5, .65]];
  const BEAN_REST = [[8.6, 3.2, .4], [-9.1, 2.2, 2.6], [6.4, 7.2, 4.9], [-6.1, 7.9, 1.2], [10.6, -1.5, 5.6]];
  const beanMat = new T.MeshStandardMaterial({ color: 0xffffff, roughness: .5, metalness: 0, envMapIntensity: .7 });
  const beans = new T.InstancedMesh(beanGeo, beanMat, BEAN_FLY.length), restB = new T.InstancedMesh(beanGeo, beanMat, BEAN_REST.length);
  for (let i = 0; i < BEAN_FLY.length; i++) beans.setColorAt(i, C('#3d1e0e').multiplyScalar(.7 + Math.random() * .45));
  for (let i = 0; i < BEAN_REST.length; i++) restB.setColorAt(i, C('#3d1e0e').multiplyScalar(.7 + Math.random() * .45));
  restB.castShadow = true; scene.add(beans, restB);
  const bm = new T.Matrix4(), bq = new T.Quaternion(), bs = new T.Vector3(), bp = new T.Vector3(), be = new T.Euler();
  const flySeed = BEAN_FLY.map(() => [Math.random() * 6.28, Math.random() * 6.28, .25 + Math.random() * .35]);
  BEAN_REST.forEach(([x, z, a], k) => { bp.set(x, .2, z); be.set(0, a, Math.PI * (k % 2)); bq.setFromEuler(be); bs.setScalar(.66); bm.compose(bp, bq, bs); restB.setMatrixAt(k, bm); });
  const placeBeans = t => {
    BEAN_FLY.forEach(([x, y, z, s], k) => { const [a, b, w] = flySeed[k];
      bp.set(x + Math.sin(t * .3 + a) * .5, y + Math.sin(t * .45 + b) * .7, z); be.set(-1.9 + Math.sin(t * w + a) * .55, a * 3 + t * w * .5, Math.sin(t * w * .8 + b) * .45); bq.setFromEuler(be); bs.setScalar(s); bm.compose(bp, bq, bs); beans.setMatrixAt(k, bm); });
    beans.instanceMatrix.needsUpdate = true;
  };

  // ---------- the fluid: a small stable-fluids solver on the GPU (velocity, pressure and three dyes: milk, crema, cocoa) ----------
  const SIM = small ? 96 : 128, DYE = small ? 384 : 512, ITER = small ? 14 : 20, STEP = 1 / 60;
  let fluid = R.capabilities.isWebGL2 ? (R.extensions.has('EXT_color_buffer_float') || R.extensions.has('EXT_color_buffer_half_float'))
    : (R.extensions.has('OES_texture_half_float') && R.extensions.has('OES_texture_half_float_linear'));
  const qScene = new T.Scene(), qCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new T.Mesh(new T.PlaneGeometry(2, 2));
  quad.frustumCulled = false; qScene.add(quad);
  const QV = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
  const pass = (fs, uniforms) => new T.ShaderMaterial({ vertexShader: QV, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
  const mkRT = (n, lin) => new T.WebGLRenderTarget(n, n, { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: lin ? T.LinearFilter : T.NearestFilter, magFilter: lin ? T.LinearFilter : T.NearestFilter,
    wrapS: T.ClampToEdgeWrapping, wrapT: T.ClampToEdgeWrapping, depthBuffer: false, stencilBuffer: false });
  const pair = (n, lin) => { const o = { r: mkRT(n, lin), w: mkRT(n, lin), swap() { const t = o.r; o.r = o.w; o.w = t; } }; return o; };
  const run = (mat, target) => { quad.material = mat; R.setRenderTarget(target); R.render(qScene, qCam); };
  let vel, dye, pres, divRT, curlRT;
  if (fluid) {
    vel = pair(SIM, true); dye = pair(DYE, true); pres = pair(SIM, false); divRT = mkRT(SIM, false); curlRT = mkRT(SIM, false);
    const ok = t => { R.setRenderTarget(t); const s = gl.checkFramebufferStatus(gl.FRAMEBUFFER); R.setRenderTarget(null); return s === gl.FRAMEBUFFER_COMPLETE; };
    fluid = ok(vel.r) && ok(dye.r);
  }
  const NB4 = `vec2 pl = vUv - vec2(uTx.x, 0.), pr = vUv + vec2(uTx.x, 0.), pb = vUv - vec2(0., uTx.y), pt = vUv + vec2(0., uTx.y);`;
  const WALL = 'bool wall(vec2 p){ return length(p - .5) > .49; }';
  const tx = new T.Vector2(1 / SIM, 1 / SIM);
  const M = fluid && {
    splat: pass(`uniform sampler2D uT; uniform vec2 uA, uB; uniform float uR, uSoft, uW, uShape, uNoise, uAmt, uAdd, uSeed, uCut; uniform vec4 uVal, uMask; varying vec2 vUv;
      float heart(vec2 p){ p.y -= .32 * (1. - smoothstep(0., .5, abs(p.x))) * smoothstep(.3, .9, p.y); float a = dot(p, p) - 1.; return a * a * a - p.x * p.x * p.y * p.y * p.y; }
      float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      void main(){
        vec4 b = texture2D(uT, vUv);
        vec2 pa = vUv - uA, ba = uB - uA;
        float d = length(pa - ba * clamp(dot(pa, ba) / max(dot(ba, ba), 1e-9), 0., 1.)), g;
        if (uShape < .5) g = exp(-d * d / uR);
        else if (uShape < 1.5) g = 1. - smoothstep(uR - uSoft, uR + uSoft, d);
        else if (uShape < 2.5) g = smoothstep(uR - uSoft, uR + uSoft, d) * (1. - smoothstep(uR + uW - uSoft, uR + uW + uSoft, d));
        else { float f = smoothstep(-.03, .03, heart((vUv - uA) / uR)); g = (uShape < 3.5 ? f * (1. - smoothstep(uW - .01, uW + .01, length(vUv - uB))) : 1. - f) * smoothstep(uCut - .01, uCut + .01, vUv.y); }
        if (uNoise > 0.) g *= step(1. - uNoise, h21(floor(vUv * 190.) + uSeed));
        g *= uAmt;
        gl_FragColor = uAdd > .5 ? b + uVal * g : mix(b, uVal, g * uMask);
      }`, { uT: { value: null }, uA: { value: new T.Vector2() }, uB: { value: new T.Vector2() }, uR: { value: .01 }, uSoft: { value: .004 }, uW: { value: 0 }, uShape: { value: 0 },
      uNoise: { value: 0 }, uAmt: { value: 1 }, uAdd: { value: 0 }, uSeed: { value: 0 }, uCut: { value: 0 }, uVal: { value: new T.Vector4() }, uMask: { value: new T.Vector4(1, 1, 1, 1) } }),
    init: pass(`uniform float uSeed; varying vec2 vUv; ${NOISE}
      void main(){ vec2 p = vUv * 6. + uSeed; float f = n(p) * .5 + n(p * 2.2 + 3.) * .3 + n(p * 4.7 + 9.) * .2; gl_FragColor = vec4(0., .45 + .55 * f, 0., 1.); }`, { uSeed: { value: 0 } }),
    zero: pass('void main(){ gl_FragColor = vec4(0.); }', {}),
    curl: pass(`uniform sampler2D uV; uniform vec2 uTx; varying vec2 vUv;
      void main(){ ${NB4} gl_FragColor = vec4(.5 * (texture2D(uV, pr).y - texture2D(uV, pl).y - texture2D(uV, pt).x + texture2D(uV, pb).x), 0., 0., 1.); }`, { uV: { value: null }, uTx: { value: tx } }),
    vort: pass(`uniform sampler2D uV, uC; uniform vec2 uTx; uniform float uK, uDt; varying vec2 vUv;
      void main(){ ${NB4}
        vec2 f = .5 * vec2(abs(texture2D(uC, pt).x) - abs(texture2D(uC, pb).x), abs(texture2D(uC, pr).x) - abs(texture2D(uC, pl).x));
        f /= length(f) + .0001; f *= uK * texture2D(uC, vUv).x; f.y *= -1.;
        gl_FragColor = vec4(clamp(texture2D(uV, vUv).xy + f * uDt, -1000., 1000.), 0., 1.); }`, { uV: { value: null }, uC: { value: null }, uTx: { value: tx }, uK: { value: 3 }, uDt: { value: STEP } }),
    div: pass(`uniform sampler2D uV; uniform vec2 uTx; varying vec2 vUv; ${WALL}
      void main(){ ${NB4} vec2 c = texture2D(uV, vUv).xy;
        float L = wall(pl) ? -c.x : texture2D(uV, pl).x, Rr = wall(pr) ? -c.x : texture2D(uV, pr).x, B = wall(pb) ? -c.y : texture2D(uV, pb).y, Tt = wall(pt) ? -c.y : texture2D(uV, pt).y;
        gl_FragColor = vec4(.5 * (Rr - L + Tt - B), 0., 0., 1.); }`, { uV: { value: null }, uTx: { value: tx } }),
    decay: pass('uniform sampler2D uP; uniform float uK; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(uP, vUv).x * uK, 0., 0., 1.); }', { uP: { value: null }, uK: { value: .8 } }),
    jac: pass(`uniform sampler2D uP, uD; uniform vec2 uTx; varying vec2 vUv; ${WALL}
      void main(){ ${NB4} float c = texture2D(uP, vUv).x;
        float L = wall(pl) ? c : texture2D(uP, pl).x, Rr = wall(pr) ? c : texture2D(uP, pr).x, B = wall(pb) ? c : texture2D(uP, pb).x, Tt = wall(pt) ? c : texture2D(uP, pt).x;
        gl_FragColor = vec4((L + Rr + B + Tt - texture2D(uD, vUv).x) * .25, 0., 0., 1.); }`, { uP: { value: null }, uD: { value: null }, uTx: { value: tx } }),
    grad: pass(`uniform sampler2D uP, uV; uniform vec2 uTx; varying vec2 vUv; ${WALL}
      void main(){ ${NB4} float c = texture2D(uP, vUv).x;
        float L = wall(pl) ? c : texture2D(uP, pl).x, Rr = wall(pr) ? c : texture2D(uP, pr).x, B = wall(pb) ? c : texture2D(uP, pb).x, Tt = wall(pt) ? c : texture2D(uP, pt).x;
        vec2 v = (texture2D(uV, vUv).xy - vec2(Rr - L, Tt - B)) * (1. - smoothstep(.465, .495, length(vUv - .5)));
        gl_FragColor = vec4(v, 0., 1.); }`, { uP: { value: null }, uV: { value: null }, uTx: { value: tx } }),
    adv: pass(`uniform sampler2D uV, uS; uniform vec2 uTx; uniform float uDt, uDiss; varying vec2 vUv;
      void main(){ vec2 p = vUv - uDt * texture2D(uV, vUv).xy * uTx; gl_FragColor = texture2D(uS, p) / (1. + uDiss * uDt); }`,
      { uV: { value: null }, uS: { value: null }, uTx: { value: tx }, uDt: { value: STEP }, uDiss: { value: 0 } }),
    swirl: pass(`uniform sampler2D uV; uniform float uW; varying vec2 vUv;
      void main(){ vec2 q = vUv - .5; float r = length(q); vec2 t = vec2(-q.y, q.x) / max(r, 1e-4);
        gl_FragColor = vec4(texture2D(uV, vUv).xy + t * uW * smoothstep(.22, .47, r) * (1. - smoothstep(.47, .5, r)), 0., 1.); }`, { uV: { value: null }, uW: { value: 0 } }),
  };
  const U = (m, o) => { for (const k in o) m.uniforms[k].value = o[k]; return m; };
  const splat = (field, o) => {
    const u = M.splat.uniforms, b = o.b || o.a;
    u.uT.value = field.r.texture; u.uA.value.set(o.a[0], o.a[1]); u.uB.value.set(b[0], b[1]);
    u.uR.value = o.r; u.uSoft.value = o.soft || .005; u.uW.value = o.w || 0; u.uShape.value = o.shape || 0; u.uNoise.value = o.noise || 0;
    u.uAmt.value = o.amt == null ? 1 : o.amt; u.uAdd.value = o.add ? 1 : 0; u.uCut.value = o.cut || 0; u.uSeed.value = Math.random() * 97;
    u.uVal.value.set(...o.val); u.uMask.value.set(...(o.mask || [1, 1, 1, 1]));
    run(M.splat, field.w); field.swap();
  };
  const MILK = [1, 0, 0, 0], BROWN = [0, 0, 0, 0], RCH = [1, 0, 0, 0], GCH = [0, 1, 0, 0], BCH = [0, 0, 1, 0];
  const paint = (a, b, r, val, mask, x) => splat(dye, Object.assign({ a, b, r, val, mask, shape: 1 }, x));
  const ring = (c, r, w, x) => splat(dye, Object.assign({ a: c, r, w, val: BROWN, mask: RCH, shape: 2, soft: .004 }, x));
  const push = (a, b, vx, vy, r) => splat(vel, { a, b, r, val: [vx * SIM, vy * SIM, 0, 0], add: true });   // adds speed (cup widths per second)
  const flow = (a, b, vx, vy, r) => splat(vel, { a, b, r, val: [vx * SIM, vy * SIM, 0, 0], mask: [1, 1, 0, 0] });   // sets the speed there
  const resetSim = () => {
    if (!fluid) return;
    U(M.init, { uSeed: Math.random() * 50 }); run(M.init, dye.r); run(M.init, dye.w);
    [vel.r, vel.w, pres.r, pres.w].forEach(t => run(M.zero, t));
    R.setRenderTarget(null);
  };
  let spinW = 0;
  const simStep = () => {
    run(U(M.curl, { uV: vel.r.texture }), curlRT);
    run(U(M.vort, { uV: vel.r.texture, uC: curlRT.texture }), vel.w); vel.swap();
    if (Math.abs(spinW) > .02) { run(U(M.swirl, { uV: vel.r.texture, uW: spinW * .5 * SIM * .04 }), vel.w); vel.swap(); }
    run(U(M.div, { uV: vel.r.texture }), divRT);
    run(U(M.decay, { uP: pres.r.texture }), pres.w); pres.swap();
    U(M.jac, { uD: divRT.texture }); for (let i = 0; i < ITER; i++) { M.jac.uniforms.uP.value = pres.r.texture; run(M.jac, pres.w); pres.swap(); }
    run(U(M.grad, { uP: pres.r.texture, uV: vel.r.texture }), vel.w); vel.swap();
    run(U(M.adv, { uV: vel.r.texture, uS: vel.r.texture, uDiss: 2.2 }), vel.w); vel.swap();
    run(U(M.adv, { uV: vel.r.texture, uS: dye.r.texture, uDiss: 0 }), dye.w); dye.swap();
  };

  // without float render targets the art is a still picture (no stirring)
  const stillArt = kind => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.fillStyle = 'rgb(0,175,0)'; g.fillRect(0, 0, 256, 256);
    if (kind !== 'crema') { g.fillStyle = kind === 'web' ? 'rgb(255,175,0)' : 'rgb(255,175,0)'; g.beginPath();
      g.moveTo(128, 196); g.bezierCurveTo(60, 160, 52, 96, 92, 82); g.bezierCurveTo(112, 76, 124, 88, 128, 104); g.bezierCurveTo(132, 88, 144, 76, 164, 82); g.bezierCurveTo(204, 96, 196, 160, 128, 196); g.fill(); }
    return new T.CanvasTexture(c);
  };

  // ---------- pouring: espresso, then milk, then the art (all in the cup's own top-down coordinates, v = away from you) ----------
  const ART = {
    heart: { esp: .95, milk: 1.95, end: 3.75 }, rosetta: { esp: .9, milk: 1.8, end: 4.4 }, tulip: { esp: .85, milk: 1.65, end: 3.75 },
    web: { esp: .95, milk: 1.95, end: 5.1 }, crema: { esp: 2.3, milk: 2.3, end: 3.4 },
  };
  let lastP = null;
  const from = p => { const a = lastP || p; lastP = p; return a; };
  const shift = (p, dv) => [p[0], p[1] + dv];
  const jitter = (c, s) => { if (Math.random() < .5) { const a = Math.random() * 6.283, r = Math.random() * .12; const p = [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]; push(p, p, -Math.sin(a) * s * .25, Math.cos(a) * s * .25, .0015); } };
  const art = {
    heart(a) {
      const c = [.5, .45];
      if (a < 1.3) { paint(c, c, .27 * Math.sqrt(a / 1.3), MILK, RCH, { amt: .4, soft: .008 }); flow(c, c, 0, .12, .002); return { p: c, rad: .2, col: 'milk' }; }
      if (a < 1.66) { const p = [.5, mix(.84, .2, eIO((a - 1.3) / .36))], p0 = from(p), hc = [.5, .445];
        splat(dye, { a: hc, b: c, r: .245, w: .3, shape: 3, cut: p[1], val: BROWN, mask: RCH, amt: .5 });
        splat(dye, { a: hc, r: .245, shape: 4, cut: p[1], val: MILK, mask: RCH, amt: .5 });
        flow(p0, p, 0, -.7 * Math.sin(Math.PI * cl((a - 1.3) / .36)), .0003); if (p[1] < .64 && p[1] > .27) paint(p0, p, .005, MILK, RCH, { amt: .6 }); return { p, rad: .07, col: 'milk' }; }
      if (a < 1.76) { const hc = [.5, .445]; splat(dye, { a: hc, b: c, r: .245, w: .34, shape: 3, cut: 0, val: BROWN, mask: RCH, amt: .5 }); splat(dye, { a: hc, r: .245, shape: 4, cut: 0, val: MILK, mask: RCH, amt: .25 }); }
      lastP = null; return null;
    },
    rosetta(a) {
      if (a < .3) { const c = [.5, .6]; paint(c, c, .085 * Math.sqrt(a / .3), MILK, RCH, { amt: .5 }); return { p: c, rad: .18, col: 'milk' }; }
      if (a < 1.95) { const s = (a - .3) / 1.65, p = [.5 + mix(.17, .055, s) * Math.sin(2 * Math.PI * 4.2 * (a - .3)), mix(.65, .28, s)], p0 = from(p);
        paint(shift(p0, .027), shift(p, .027), .008, BROWN, RCH, { amt: .85, soft: .003 });
        paint(p0, p, .024, MILK, RCH, { amt: .9 }); flow(p0, p, 0, .45, .0012); return { p, rad: .17, col: 'milk' }; }
      if (a < 2.12) { lastP = null; const c = [.5, .25]; paint(c, c, .05 * sm((a - 1.95) / .17), MILK, RCH, { amt: .6 }); return { p: c, rad: .12, col: 'milk' }; }
      if (a < 2.42) { const s2 = (a - 2.12) / .3, p = [.5, mix(.17, .76, eIO(s2))], p0 = from(p); flow(p0, p, 0, 1.9 * Math.sin(Math.PI * cl(s2)), .0005); paint(p0, p, .006, MILK, RCH, { amt: .55 }); return { p, rad: .07, col: 'milk' }; }
      lastP = null; return null;
    },
    tulip(a) {
      const blob = (c, r) => { ring(c, r, .018, { amt: .8 }); paint(c, c, r, MILK, RCH, { amt: .5 }); flow(c, c, 0, .1, .002); return { p: c, rad: .18, col: 'milk' }; };
      if (a < .55) { const c = [.5, .67]; paint(c, c, .175 * Math.sqrt(a / .55), MILK, RCH, { amt: .5 }); flow(c, c, 0, .1, .002); return { p: c, rad: .18, col: 'milk' }; }
      if (a < .62) return null;
      if (a < 1.12) return blob([.5, .52], .14 * Math.sqrt((a - .62) / .5));
      if (a < 1.2) return null;
      if (a < 1.6) return blob([.5, .37], .105 * Math.sqrt((a - 1.2) / .4));
      if (a < 1.9) { const p = [.5, mix(.22, .8, eIO((a - 1.6) / .3))], p0 = from(p); flow(p0, p, 0, .9, .00035); paint(p0, p, .005, MILK, RCH, { amt: .6 }); return { p, rad: .06, col: 'milk' }; }
      lastP = null; return null;
    },
    web(a) {
      const c = [.5, .5];
      if (a < .9) { paint(c, c, .31 * Math.sqrt(a / .9), MILK, RCH, { amt: .4, soft: .007 }); return { p: c, rad: .2, col: 'milk' }; }
      if (a < 2.0) { const s = (a - .9) / 1.1, th = s * Math.PI * 2 * 3.1, r = .035 + .25 * s, p = [.5 + r * Math.cos(th), .5 + r * Math.sin(th)], p0 = from(p);
        paint(p0, p, .011, [0, 0, 1, 0], BCH, { amt: 1, soft: .003 }); return { p, rad: .05, col: 'choc' }; }
      if (a < 2.1) { lastP = null; return null; }
      if (a < 2.98) { const k = Math.floor((a - 2.1) / .11), s = ((a - 2.1) % .11) / .11, ang = k * Math.PI / 4 + Math.PI / 8, out = k % 2 === 0;
        const r0 = out ? .03 : .34, r1 = out ? .34 : .03, rr = mix(r0, r1, s), p = [.5 + rr * Math.cos(ang), .5 + rr * Math.sin(ang)];
        if (s < .12) lastP = null; const p0 = from(p), dir = out ? 1 : -1;
        flow(p0, p, Math.cos(ang) * .9 * dir, Math.sin(ang) * .9 * dir, .00025); return null; }
      lastP = null; return null;
    },
  };
  const S = { i: 0, next: 0, state: 'wait', t: 0, pourT: 0, done: true, quiet: 0, scale: 1, stream: null };
  const pourTick = () => {
    const d = DR[S.i], k = ART[d.kind], t = S.pourT; S.pourT += STEP;
    let st = null;
    if (t < k.esp) {                                              // espresso: a thin dark stream, crema swirling round it
      const full = d.kind === 'crema' ? .64 : .34; setLevel(full * eOut(t / k.esp));
      const c = [.5 + Math.sin(t * 5.3) * .03, .5 + Math.cos(t * 4.1) * .03];
      if (fluid) { paint(c, c, .04, [0, d.kind === 'crema' ? 1 : .05, 0, 0], GCH, { amt: d.kind === 'crema' ? .12 : .25 }); jitter(c, d.kind === 'crema' ? 2.4 : .3); if (d.kind === 'crema' && Math.random() < .25) { const q = [.5 + (Math.random() - .5) * .5, .5 + (Math.random() - .5) * .5]; paint(q, q, .035, [0, .15, 0, 0], GCH, { amt: .2 }); } }
      st = { p: c, rad: .085, col: 'esp' };
    } else if (t < k.milk) {                                      // steamed milk from high: it dives under and turns the drink pale
      const s = (t - k.esp) / (k.milk - k.esp); setLevel(mix(.34, .84, sm(s)));
      LQ.uMilky.value = d.milky * sm(s); LQ.uChoc.value = d.choc * sm(s * 1.4);
      const c = [.5 + Math.sin(t * 3.7) * .02, .5];
      if (fluid) jitter(c, .25);
      st = { p: c, rad: .1, col: 'milk' };
    } else if (t < k.end) {
      const a = t - k.milk;
      if (d.kind !== 'crema') setLevel(mix(.84, .95, sm(a / 1.2)));
      if (fluid && art[d.kind]) st = art[d.kind](a);
      else if (!fluid) LQ.uArt.value = sm(a / 1.4);
    } else { S.done = true; S.quiet = 2.8; }
    S.stream = st;
  };
  const finishPour = () => { let n = 0; while (!S.done && n++ < 600) { pourTick(); if (fluid) simStep(); } R.setRenderTarget(null); if (fluid) LQ.uDye.value = dye.r.texture; S.stream = null; S.state = 'idle'; };
  const startDrink = i => {
    S.i = i; const d = DR[i]; S.scale = d.size; carrier.scale.setScalar(d.size);
    setLevel(0); LQ.uMilky.value = 0; LQ.uChoc.value = 0; LQ.uArt.value = fluid ? 1 : 0; lastP = null; spinW = 0; spinner.rotation.y = 0;
    if (fluid) { resetSim(); LQ.uDye.value = dye.r.texture; LQ.uTx.value = 1 / DYE; }
    else { if (LQ.uDye.value) LQ.uDye.value.dispose(); LQ.uDye.value = stillArt(d.kind); LQ.uTx.value = 1 / 256; }
    S.pourT = 0; S.done = false;
  };

  // ---------- layout: the canvas covers the whole opening; the cup is framed inside the slot ----------
  const cam = new T.PerspectiveCamera(25, 1, .5, 400);
  const TGT = new T.Vector3(0, 2.1, 0);
  let W = 1, H = 1, D = 60, EL = .6, wasEl = -1, dbgTop = false;
  const camAt = (dist, el, az) => { cam.position.set(TGT.x + dist * Math.sin(az) * Math.cos(el), TGT.y + dist * Math.sin(el), TGT.z + dist * Math.cos(az) * Math.cos(el)); cam.lookAt(TGT); cam.updateMatrixWorld(); };
  const PTS = [];
  for (let k = 0; k < 32; k++) { const a = k / 32 * Math.PI * 2; PTS.push(new T.Vector3(Math.cos(a) * 7.72, 1.12, Math.sin(a) * 7.72), new T.Vector3(Math.cos(a) * 4.66, SAUCER_TOP + 4.67, Math.sin(a) * 4.66)); }
  PTS.push(new T.Vector3(6.96, SAUCER_TOP + 2.7, 0), new T.Vector3(0, 0, 7.72));
  const pv = new T.Vector3();
  const bounds = () => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    PTS.forEach(p => { pv.copy(p).project(cam); const x = pv.x * W / 2, y = -pv.y * H / 2; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
    return { w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; };
  let slotC = [0, 0];
  const resize = () => {
    const hr = hero.getBoundingClientRect(), sr = slot.getBoundingClientRect();
    W = Math.max(1, Math.round(hr.width)); H = Math.max(1, Math.round(hr.height));
    R.setSize(W, H, false);
    const sw = Math.max(80, sr.width), sh = Math.max(80, sr.height), scx = sr.left - hr.left + sw / 2, scy = sr.top - hr.top + sh / 2;
    slotC = [scx, scy];
    hero.style.setProperty('--cx', (scx / W * 100).toFixed(1) + '%'); hero.style.setProperty('--cy', (scy / H * 100).toFixed(1) + '%');
    cam.fov = cl(2 * Math.atan(Math.tan(T.MathUtils.degToRad(8.5)) * H / sh) * 180 / Math.PI, 18, 80);   // the slot always spans about 17 degrees
    cam.aspect = W / H; cam.clearViewOffset(); cam.updateProjectionMatrix();
    D = 60; for (let k = 0; k < 3; k++) { camAt(D, EL, 0); const b = bounds(); D *= Math.max(b.w / (sw * .94), b.h / (sh * .9)); }
    camAt(D, EL, 0); const b = bounds();
    cam.setViewOffset(W, H, W / 2 + b.cx - scx, H / 2 + b.cy - scy, W, H); cam.updateProjectionMatrix();
    // where the embers live: the whole visible opening, a little beyond
    const worldH = 2 * D * Math.tan(T.MathUtils.degToRad(cam.fov / 2)), upp = worldH / H;
    const x0 = (0 - scx) * upp - 6, x1 = (W - scx) * upp + 6, y1 = scy * upp * 1.2 + 10, y0 = -(H - scy) * upp * 1.2 - 8;
    embers.material.uniforms.uMin.value.set(x0, y0, -12); embers.material.uniforms.uSize.value.set(x1 - x0, y1 - y0, 20);
    eu.uPx.value = .16 * R.getPixelRatio() * H / (2 * Math.tan(T.MathUtils.degToRad(cam.fov / 2)));
    wasEl = -1; wake();
  };

  // ---------- touch: spin the cup, or stir the foam ----------
  const ray = new T.Raycaster(), ndc = new T.Vector2(), plane = new T.Plane(new T.Vector3(0, 1, 0), 0), hitP = new T.Vector3();
  const pickTargets = [liquid, outer, inner, handle, saucer];
  let drag = null, poke = 0;
  const toNdc = e => { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, cam); };
  const liquidUV = () => {
    liquid.updateMatrixWorld(); const wy = new T.Vector3().setFromMatrixPosition(liquid.matrixWorld).y;
    plane.constant = -wy; if (!ray.ray.intersectPlane(plane, hitP)) return null;
    const l = cupG.worldToLocal(hitP.clone()), r = liquid.scale.x;
    return [l.x / (2 * r) + .5, -l.z / (2 * r) + .5];
  };
  const pending = [];
  slot.addEventListener('pointerdown', e => {
    if (e.button > 0 || S.state === 'lift' || S.state === 'drop' || S.state === 'wait') return;
    toNdc(e);
    const hit = ray.intersectObjects(pickTargets, false)[0];
    const stir = fluid && hit && hit.object === liquid && level > .3;
    drag = { stir, x: e.clientX, t: performance.now(), uv: stir ? liquidUV() : null, w: 0 };
    slot.classList.add('drag'); try { slot.setPointerCapture(e.pointerId); } catch (err) { /* fine */ }
    poke = 4; wake();
  });
  slot.addEventListener('pointermove', e => {
    if (!drag) return;
    const now = performance.now(), dt = Math.max(.008, (now - drag.t) / 1000); drag.t = now;
    if (drag.stir) { toNdc(e); const uv = liquidUV(); if (uv && drag.uv) { const du = uv[0] - drag.uv[0], dv = uv[1] - drag.uv[1];
        if (Math.hypot(du, dv) > .0005) pending.push([drag.uv, uv, cl(du / dt, -4, 4) * .9, cl(dv / dt, -4, 4) * .9]); } drag.uv = uv; }
    else { const da = (e.clientX - drag.x) / Math.max(120, slot.clientWidth) * 3.6; drag.x = e.clientX; spinner.rotation.y += da; drag.w = mix(drag.w, da / dt, .5); spinW = drag.w; }
    poke = 4; wake();
  });
  const up = () => { if (!drag) return; if (!drag.stir) spinW = cl(drag.w, -9, 9); drag = null; slot.classList.remove('drag'); };
  slot.addEventListener('pointerup', up); slot.addEventListener('pointercancel', up); slot.addEventListener('lostpointercapture', up);

  // ---------- picking a drink ----------
  pick = (i, again) => {
    if (i === cur && !again) return;
    cur = i; words(i); S.next = i;
    if (reduce) { startDrink(i); finishPour(); wake(); return; }
    if (S.state === 'wait') { startDrink(i); return; }
    if (S.state === 'lift') return;                                // already on its way out: the new drink comes down next
    S.t = S.state === 'drop' ? .42 * Math.pow(cl(carrier.position.y / 46), 1 / 2.2) : 0;   // a falling cup goes back up from where it is
    S.state = 'lift'; S.stream = null; wake();
  };

  // ---------- the frame ----------
  let raf = 0, last = 0, time = 0, acc = 0, vis = true;
  const wobble = { x: 0, z: 0 };
  const frame = now => {
    raf = 0;
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    if (!reduce) time += dt;
    S.t += dt;
    // the cup arriving and leaving
    let y = 0;
    if (S.state === 'wait') { y = 46; if (S.t > .35) { S.state = 'drop'; S.t = 0; } }
    if (S.state === 'lift') { y = 46 * eIn(S.t / .42); carrier.rotation.z = -.08 * cl(S.t / .42);
      if (S.t >= .42) { startDrink(S.next); S.state = 'drop'; S.t = 0; carrier.rotation.z = 0; } }
    if (S.state === 'drop') { const td = .58;
      if (S.t < td) y = 46 * (1 - eIn(S.t / td));
      else { const u = S.t - td; y = .5 * Math.exp(-9 * u) * Math.abs(Math.sin(12 * u)); wobble.x = .045 * Math.exp(-6 * u) * Math.sin(15 * u); wobble.z = .03 * Math.exp(-6 * u) * Math.cos(13 * u);
        if (u > .32) { S.state = 'pour'; S.t = 0; } } }
    if (S.state === 'pour' || S.state === 'idle') { wobble.x *= .9; wobble.z *= .9; }
    carrier.position.y = y; carrier.rotation.x = wobble.x; if (S.state !== 'lift') carrier.rotation.z = wobble.z;
    // pouring and the simulation (fixed steps, so every pour comes out the same)
    if (!drag && Math.abs(spinW) > .001) { spinner.rotation.y += spinW * dt; spinW *= Math.exp(-1.6 * dt); }
    poke = Math.max(0, poke - dt); S.quiet = Math.max(0, S.quiet - dt);
    const simOn = fluid && !S.freeze && (S.state === 'pour' || poke > 0 || S.quiet > 0 || Math.abs(spinW) > .02 || pending.length);
    if (S.state === 'pour' || simOn) {
      acc += dt; let n = 0;
      while (acc >= STEP && n < 3) {
        if (S.state === 'pour' && !S.done && !S.freeze) pourTick();
        while (pending.length) { const [a, b, vx, vy] = pending.shift(); push(a, b, vx, vy, .0016); }
        if (simOn) simStep();
        acc -= STEP; n++;
      }
      if (n === 3) acc = 0;
      if (S.state === 'pour' && S.done) { S.state = 'idle'; S.stream = null; }
      if (S.freeze) acc = 0;
      R.setRenderTarget(null);
      if (fluid) LQ.uDye.value = dye.r.texture;
    } else acc = 0;
    // the stream
    const st = S.state === 'pour' ? S.stream : null;
    stream.visible = !!st;
    if (st) { const r = liquid.scale.x; stream.position.set((st.p[0] - .5) * 2 * r, liquid.position.y - .02, -(st.p[1] - .5) * 2 * r);
      stream.scale.set(st.rad, 70, st.rad); streamMat.color.copy(SC[st.col]); }
    // steam once the cup is full, embers, beans, contact shadow
    const steamTo = (S.state === 'pour' || S.state === 'idle') && level > .6 ? (DR[S.i].kind === 'crema' ? .55 : 1) : 0;
    steamU.uAmt.value = mix(steamU.uAmt.value, steamTo, 1 - Math.exp(-dt * (steamTo ? 1.2 : 6)));
    steamU.uTime.value = time; eu.uTime.value = time;
    steam.position.set(carrier.position.x, carrier.position.y, carrier.position.z); steam.scale.setScalar(S.scale);
    steam.children.forEach(m => m.quaternion.copy(cam.quaternion));
    placeBeans(time);
    const lift = cl(1 - y / 14); contact.scale.setScalar(16.5 * S.scale * (1 + (1 - lift) * .6)); contact.material.opacity = .8 * lift;
    // camera: a slow drift, and it tips over the cup as you scroll away
    const hr = hero.getBoundingClientRect(), sp = cl(-hr.top / Math.max(1, hr.height));
    const el = EL + sp * .42 + Math.sin(time * .31) * .02, az = Math.sin(time * .23) * .085;
    if (dbgTop) camAt(D * .62, 1.5, 0); else camAt(D, el, az);
    R.render(scene, cam);
    const busy = !reduce || drag || poke > 0 || S.state !== 'idle' || Math.abs(spinW) > .02;
    if (vis && busy) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf && vis) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; vis = false; fail(); });
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) wake(); }, { rootMargin: '80px' }).observe(hero);
  if (window.ResizeObserver) new ResizeObserver(() => resize()).observe(hero); else addEventListener('resize', resize);

  // go: compile everything first so the first drop doesn't stutter
  startDrink(cur);
  if (fluid) { paint([.5, .5], [.5, .5], .01, MILK, RCH); ring([.5, .5], .1, .01); push([.5, .5], [.5, .5], 0, 0, .001); simStep(); resetSim(); LQ.uDye.value = dye.r.texture; }
  resize();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(resize);
  try { R.compile(scene, cam); } catch (e) { /* fine */ }
  if (reduce) { finishPour(); S.state = 'idle'; } else { S.state = 'wait'; S.t = 0; carrier.position.y = 46; }
  wake();

  // for screenshots and the poster image
  window.__er = {
    to: (i, t) => { cur = i; words(i); startDrink(i); carrier.position.y = 0; while (S.pourT < t && !S.done) { pourTick(); if (fluid) simStep(); } R.setRenderTarget(null); if (fluid) LQ.uDye.value = dye.r.texture; S.state = 'pour'; S.freeze = true; wake(); },
    top: on => { dbgTop = on; wake(); },
    go: i => pick(i), state: () => ({ state: S.state, i: S.i, level, fluid, done: S.done, pourT: S.pourT }),
    finish: () => { if (S.state === 'wait' || S.state === 'lift' || S.state === 'drop') { startDrink(S.next = cur); } carrier.position.y = 0; finishPour(); wake(); },
    stir: (a, b, n = 20) => { for (let k = 0; k < n; k++) { const s = k / n, s1 = (k + 1) / n, p0 = [mix(a[0], b[0], s), mix(a[1], b[1], s)], p1 = [mix(a[0], b[0], s1), mix(a[1], b[1], s1)];
      push(p0, p1, (b[0] - a[0]) * 2, (b[1] - a[1]) * 2, .0016); simStep(); } R.setRenderTarget(null); LQ.uDye.value = dye.r.texture; poke = 3; wake(); },
    snap: () => { R.render(scene, cam); return canvas.toDataURL('image/png'); },
  };
})();
