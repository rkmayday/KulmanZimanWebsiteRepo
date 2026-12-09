// Joule sample (a fictional sparkling energy drink). One 3D scene sits behind the whole page:
//   the opening is a "charging dock": a row of cans, the front one floating between two glowing rings.
//   Arrows, the color dial, dragging or the arrow keys change the flavor. One scroll then flies that can
//   up close (the headline lands next to it), and the rest of the page carries it on: it turns under the
//   light for each benefit, floats in front of the big line while the other cans fly past, and finally all
//   six line up in the range. Everything after the opening is keyed to the scroll position, so it is exact
//   and reversible. Without WebGL, flat can shapes stand in; with reduced motion only the dock is shown.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = v => { v = cl(v); return v * v * (3 - 2 * v); };
  const mix = (a, b, t) => a + (b - a) * t, wrapN = (v, n) => ((v % n) + n) % n;

  const F = [
    { name: 'Dragon Fruit', short: ['DRAGON', 'FRUIT'], c: '#ff2e8a', d: '#2a0316', ink: '#1a0410', note: 'Pink pitaya and wild strawberry. Juicy, a little tart, gone too fast.' },
    { name: 'Blood Orange', short: ['BLOOD', 'ORANGE'], c: '#ff4a1f', d: '#2b0802', ink: '#1f0602', note: 'Blood orange with a pinch of chili. Sweet first, then a warm kick.' },
    { name: 'Pineapple Ginger', short: ['PINEAPPLE', 'GINGER'], c: '#ffae12', d: '#2b1b00', ink: '#231502', note: 'Ripe pineapple and fresh ginger root. Tropical, with a bite.' },
    { name: 'Yuzu Basil', short: ['YUZU', 'BASIL'], c: '#b6ec1f', d: '#172200', ink: '#142002', note: 'Japanese yuzu and garden basil. Zesty, green and wide awake.' },
    { name: 'Honeydew Mint', short: ['HONEYDEW', 'MINT'], c: '#2fe3a8', d: '#00241a', ink: '#03231a', note: 'Cool honeydew melon and spearmint. A cold breeze in a can.' },
    { name: 'Blueberry Lavender', short: ['BLUEBERRY', 'LAVENDER'], c: '#6b6dff', d: '#0c0b33', ink: '#f4f4ff', note: 'Wild blueberry with a touch of lavender. Smooth, deep, a little floral.' },
  ];
  const N = 12;                                   // two cans of each flavor, so the row never runs out
  const stage = $('.jl-stage'), pin = stage && $('.pin', stage), ui = $('.jl-ui');
  if (!stage) return;
  if (reduce) { const cp = $('.jl-copy', stage); cp && stage.append(cp); }   // reduced motion: the headline sits under the dock, not on top of it
  let pos = 0, tgt = 0, fl = -1, chargeAt = performance.now(), gl = false;

  // ---------- the flavor: text, accent color, dial ----------
  const setFlavor = f => {
    if (f === fl) return;
    const first = fl < 0; fl = f; const d = F[f];
    $$('[data-fl=name]').forEach(e => { e.textContent = d.name; });
    $$('[data-fl=note]').forEach(e => { e.textContent = d.note; });
    $$('[data-fl=num]').forEach(e => { e.textContent = '0' + (f + 1); });
    root.style.setProperty('--acc', d.c);
    $$('.jl-dot').forEach((b, i) => b.setAttribute('aria-pressed', String(i === f)));
    const nm = $('.jl-name'); if (nm && !first) { nm.classList.remove('swap'); void nm.offsetWidth; nm.classList.add('swap'); }
    if (!first) chargeAt = performance.now();
    if (!gl) { root.style.setProperty('--c1', d.c); root.style.setProperty('--c2', d.d); }
  };
  const go = k => { tgt = k; if (!gl || reduce) pos = tgt; setFlavor(wrapN(Math.round(tgt), N) % 6); };
  const nearest = idx => { const b = Math.round(tgt); return b + wrapN(idx - wrapN(b, N) + N / 2, N) - N / 2; };
  $('.jl-arrow.prev').addEventListener('click', () => go(Math.round(tgt) - 1));
  $('.jl-arrow.next').addEventListener('click', () => go(Math.round(tgt) + 1));
  $$('.jl-dot').forEach((b, f) => b.addEventListener('click', () => { const b0 = Math.round(tgt); go(b0 + wrapN(f - wrapN(b0, 6) + 3, 6) - 3); }));
  addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input,textarea') || scrollY > innerHeight * .3) return;
    if (e.key === 'ArrowLeft') go(Math.round(tgt) - 1); else if (e.key === 'ArrowRight') go(Math.round(tgt) + 1);
  });
  setFlavor(0);

  // the range: tapping a can picks that flavor (this is a demo, so nothing is bought)
  const toast = msg => { let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600); };
  let hoverF = -1;
  $$('.rg-slot').forEach(s => {
    const f = +s.dataset.f;
    s.addEventListener('click', () => { const sel = wrapN(Math.round(tgt), N); go(nearest(sel % 6 === f ? sel : f)); if (window.jlCart) window.jlCart.add(f); else toast(F[f].name + ' 12-pack added. This is a sample site, so nothing was bought.'); });
    s.addEventListener('pointerenter', () => { hoverF = f; }); s.addEventListener('pointerleave', () => { if (hoverF === f) hoverF = -1; });
    s.addEventListener('focus', () => { hoverF = f; }); s.addEventListener('blur', () => { if (hoverF === f) hoverF = -1; });
  });
  // benefit rail: jump to a benefit
  const bns = $$('.bn'), rail = $('.jl-rail'), railBtns = rail ? $$('button', rail) : [];
  railBtns.forEach((b, i) => b.addEventListener('click', () => {
    const r = bns[i].getBoundingClientRect(); scrollTo({ top: scrollY + r.top + r.height / 2 - innerHeight / 2, behavior: reduce ? 'instant' : 'smooth' });
  }));

  const fail = () => { root.classList.add('jl-no3d'); };
  if (!window.THREE) { fail(); return; }
  const T = THREE;
  const canvas = document.createElement('canvas'); canvas.className = 'jl-3d'; canvas.setAttribute('aria-hidden', 'true');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let R;
  try { R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { R = null; }
  if (!R || !R.getContext()) { fail(); return; }
  gl = true;
  (reduce ? pin : document.body).prepend(canvas);
  R.setPixelRatio(Math.min(devicePixelRatio || 1, fine ? 1.5 : 2));
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12;
  R.setClearColor(0x000000, 0);
  const small = Math.min(screen.width, screen.height) < 700 || !fine;

  // ---------- studio reflections ----------
  const C = hex => new T.Color(hex).convertSRGBToLinear();
  const pm = new T.PMREMGenerator(R);
  const envS = new T.Scene();
  { const sky = new T.Mesh(new T.SphereGeometry(10, 32, 16), new T.MeshBasicMaterial({ side: T.BackSide, vertexColors: true }));
    const g = sky.geometry, P = g.attributes.position, col = [];
    for (let i = 0; i < P.count; i++) { const y = P.getY(i) / 10, c = C('#060608').lerp(C('#3a3b42'), sm((y + .2) / 1.1)); col.push(c.r, c.g, c.b); }
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); envS.add(sky);
    const card = (w, h, x, y, z, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ side: T.DoubleSide })); m.material.color.setRGB(k, k, k); m.position.set(x, y, z); m.lookAt(0, 0, 0); envS.add(m); };
    card(7, 2.2, 0, 7, 2, 5);          // softbox overhead
    card(1.6, 8, -7, 1, 3, 3.4);       // strip lights left and right: the long highlights down the can
    card(1.6, 8, 7, 1, 3, 3.4);
    card(1, 7, -3, 0, -7, 1.6);        // back kicks
    card(1, 7, 3, 0, -7, 1.6);
    card(6, 1.4, 0, -6, 4, .35); }     // faint floor bounce
  const scene = new T.Scene(); scene.environment = pm.fromScene(envS, .035).texture;
  const cam = new T.PerspectiveCamera(24, 1, .1, 200);
  const HV = 10, D = HV / 2 / Math.tan(T.MathUtils.degToRad(12));       // the camera sees 10 units top to bottom at z = 0
  cam.position.set(0, 0, D);

  const key = new T.DirectionalLight(0xffffff, .4); key.position.set(-4, 5, 9); scene.add(key);
  const spot = new T.SpotLight(0xffffff, 0, 40, .2, .7, 1); spot.position.set(0, 9, 10); scene.add(spot); scene.add(spot.target);
  const rimL = new T.DirectionalLight(0xffffff, 2.4); rimL.position.set(-7, 2, -6); scene.add(rimL);
  const rimR = new T.DirectionalLight(0xffffff, 2.4); rimR.position.set(7, 3, -6); scene.add(rimR);
  const hemi = new T.HemisphereLight(0xffffff, 0x222228, .22); scene.add(hemi);

  // ---------- the can: one turned profile (base dome, body, neck, rim, lid) and a pull tab ----------
  const prof = [[0, -1.41], [.2, -1.425], [.34, -1.46], [.43, -1.52], [.47, -1.552], [.505, -1.55], [.545, -1.515], [.572, -1.45], [.58, -1.36],
    [.58, 1.18], [.577, 1.25], [.56, 1.33], [.53, 1.41], [.505, 1.47], [.497, 1.5], [.5, 1.525], [.503, 1.548], [.495, 1.562], [.478, 1.562], [.468, 1.545],
    [.465, 1.51]].map(([x, y]) => new T.Vector2(x, y));
  const YB = -1.36, YT = 1.18;                    // where the printed label starts and ends
  const canGeo = new T.LatheGeometry(prof, small ? 56 : 80, -Math.PI / 2, Math.PI * 2);
  { const P = canGeo.attributes.position, uv = canGeo.attributes.uv; for (let i = 0; i < P.count; i++) uv.setY(i, cl((P.getY(i) - YB) / (YT - YB))); }
  // the lid: rim wall down into the countersink, a raised bead, then the flat panel (bare, brushed aluminum)
  const lidGeo = new T.LatheGeometry([[.465, 1.51], [.458, 1.49], [.448, 1.474], [.436, 1.468], [.424, 1.472], [.414, 1.482], [.404, 1.486], [.392, 1.482], [.37, 1.479], [.2, 1.481], [0, 1.483]].map(([x, y]) => new T.Vector2(x, y)), small ? 56 : 80, -Math.PI / 2, Math.PI * 2);
  // the drinking opening: a scored teardrop on the front half of the lid
  const openGeo = (() => { const tear = (k, w) => { const s = new T.Shape(); s.moveTo(0, .17 * k); s.bezierCurveTo(.15 * k, .15 * k, .16 * k, .03 * k, .1 * k, -.02 * k); s.lineTo(-.1 * k, -.02 * k); s.bezierCurveTo(-.16 * k, .03 * k, -.15 * k, .15 * k, 0, .17 * k); return s; };
    const o = tear(1), h = new T.Path(tear(.88).getPoints(40)); o.holes.push(h);
    const g = new T.ExtrudeGeometry(o, { depth: .006, bevelEnabled: false, curveSegments: 16 }); g.rotateX(-Math.PI / 2); g.translate(0, 1.48, .2); return g; })();
  const rivetGeo = new T.SphereGeometry(.034, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); rivetGeo.scale(1, .45, 1); rivetGeo.translate(0, 1.483, 0);
  const tabGeo = (() => { const s = new T.Shape();
    s.moveTo(-.075, .1); s.bezierCurveTo(-.08, .16, .08, .16, .075, .1); s.lineTo(.1, -.13); s.bezierCurveTo(.11, -.3, -.11, -.3, -.1, -.13); s.closePath();
    const hole = new T.Path(); hole.absellipse(0, -.17, .062, .05, 0, Math.PI * 2, true); s.holes.push(hole);
    const slot = new T.Path(); slot.absellipse(0, .03, .035, .022, 0, Math.PI * 2, true); s.holes.push(slot);
    const g = new T.ExtrudeGeometry(s, { depth: .012, bevelEnabled: true, bevelThickness: .004, bevelSize: .004, bevelSegments: 2, curveSegments: 14 }); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI); g.translate(0, 1.486, -.03); return g; })();
  const alu = new T.MeshStandardMaterial({ color: 0xe4e6ea, metalness: 1, roughness: .3 });
  const lidMat = new T.MeshStandardMaterial({ color: 0xdfe2e6, metalness: 1, roughness: .42, envMapIntensity: 1.25 });
  const scoreMat = new T.MeshStandardMaterial({ color: 0x9a9ea6, metalness: 1, roughness: .3 });

  // printed label: the color (map) and how shiny each part is (roughness in green, metal in blue, shared by every flavor)
  const LW = small ? 1024 : 1536, LH = Math.round(LW * .703);
  const KIND = { anod: [.3, 1], silver: [.36, 1], alu: [.3, 1], white: [.62, 0] };
  const drawLabel = (d, orm) => {
    const cv = document.createElement('canvas'); cv.width = LW; cv.height = LH; const g = cv.getContext('2d'), W = LW, H = LH;
    const col = k => orm ? `rgb(255,${Math.round((KIND[k] || KIND.anod)[0] * 255)},${Math.round((KIND[k] || KIND.anod)[1] * 255)})`
      : ({ anod: d.c, silver: '#eef0f4', alu: '#c9ccd2', dark: d.ink, white: '#f7f6f1', black: '#121215' })[k];
    g.fillStyle = col('anod'); g.fillRect(0, 0, W, H);
    if (!orm) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(0,0,0,.22)'); gr.addColorStop(.45, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.3)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
    g.fillStyle = col('alu'); g.fillRect(0, 0, W, H * .02); g.fillRect(0, H * .98, W, H * .02);
    // front: the name in bare metal, running up the can
    g.save(); g.translate(W * .25 - H * .015, H * .5); g.rotate(-Math.PI / 2);
    g.font = '900 100px Unbounded'; const fs = 100 * H * .86 / g.measureText('JOULE').width;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.save(); g.scale(1, 1.32); g.font = `900 ${fs}px Unbounded`; g.fillStyle = col('silver'); g.fillText('JOULE', 0, 0); g.restore();
    g.font = `600 ${H * .026}px Inter`; g.fillStyle = col('dark'); g.fillText('SPARKLING ENERGY   ·   355 ML   ·   12 FL OZ', 0, fs * .86);
    g.fillText('ALL BUZZ  ·  NO CRASH', 0, -fs * .86);
    g.restore();
    // side: the flavor, the numbers, and a round "all buzz, no crash" stamp
    const x2 = W * .625, pw = W * .19;
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = col('dark');
    g.font = '800 100px Unbounded'; const mw = Math.max(...d.short.map(s => g.measureText(s).width)); const f2 = Math.min(H * .085, 100 * pw / mw);
    g.font = `800 ${f2}px Unbounded`; d.short.forEach((s, i) => g.fillText(s, x2, H * .2 + i * f2 * 1.08));
    g.fillRect(x2 - pw / 2, H * .2 + f2 * 1.55, pw, H * .004);
    g.font = `700 ${H * .03}px Inter`;
    ['120 MG CAFFEINE', '2 G SUGAR  ·  15 CAL', '63 KJ A CAN'].forEach((s, i) => g.fillText(s, x2, H * .2 + f2 * 1.55 + H * (.065 + i * .047)));
    const sx = x2, sy = H * .74, sr = H * .115;
    g.lineWidth = H * .006; g.strokeStyle = col('dark'); g.beginPath(); g.arc(sx, sy, sr, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(sx, sy, sr * .64, 0, Math.PI * 2); g.stroke();
    g.font = `700 ${H * .022}px Inter`; const ring = 'ALL BUZZ · NO CRASH · ALL BUZZ · NO CRASH · ';
    [...ring].forEach((ch, i) => { g.save(); g.translate(sx, sy); g.rotate(i / ring.length * Math.PI * 2); g.fillText(ch, 0, -sr * .74); g.restore(); });
    g.beginPath(); const b = sr * .5; g.moveTo(sx + b * .15, sy - b); g.lineTo(sx - b * .45, sy + b * .12); g.lineTo(sx - b * .02, sy + b * .12); g.lineTo(sx - b * .15, sy + b); g.lineTo(sx + b * .45, sy - b * .12); g.lineTo(sx + b * .02, sy - b * .12); g.closePath(); g.fill();
    // back: a real nutrition panel
    const bx = W * .765, bw = W * .2, by = H * .07, bh = H * .72, pad = bw * .07;
    g.fillStyle = col('white'); g.beginPath(); g.roundRect ? g.roundRect(bx, by, bw, bh, H * .012) : g.rect(bx, by, bw, bh); g.fill();
    g.fillRect(bx + bw * .1, H * .815, bw * .8, H * .12);
    if (!orm) {
      g.fillStyle = col('black'); let y = by + pad; const L = bx + pad, Rr = bx + bw - pad, u = H * .021;
      const rule = t => { g.fillRect(L, y, Rr - L, t); y += t + u * .7; };
      const row = (a, v, wgt = 500, sz = 1, indent = 0) => { y += u * sz; g.font = `${wgt} ${u * sz}px Inter`; g.textAlign = 'left'; g.fillText(a, L + indent, y); if (v) { g.textAlign = 'right'; g.fillText(v, Rr, y); } y += u * .45; };
      g.textBaseline = 'alphabetic';
      row('Nutrition Facts', '', 800, 1.6); rule(H * .002);
      row('1 serving per container'); row('Serving size', '355 mL', 700); rule(H * .009);
      row('Amount per serving', '', 600, .8); row('Calories', '15', 800, 1.7); row('Energy', '63 kJ', 700, 1.05); rule(H * .005);
      row('Total Fat 0g', ''); row('Sodium 90mg', ''); row('Total Carbohydrate 4g', ''); row('Total Sugars 2g', '', 500, 1, u); row('Incl. 0g Added Sugars', '', 500, 1, u * 2); row('Protein 0g', ''); rule(H * .009);
      row('Niacin', '100%'); row('Vitamin B6', '100%'); row('Vitamin B12', '100%'); row('Magnesium', '10%'); row('Potassium', '4%'); rule(H * .002);
      row('Caffeine', '120 mg', 700);
      // barcode
      let x = bx + bw * .16; const x9 = bx + bw * .84, rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
      while (x < x9) { const w = (1 + Math.floor(rnd() * 3)) * H * .0028; if (rnd() > .4) g.fillRect(x, H * .83, w, H * .075); x += w + H * .0028; }
      g.font = `500 ${u * .8}px Inter`; g.textAlign = 'center'; g.fillText('0 81234 56789 0', bx + bw / 2, H * .925);
    }
    const t = new T.CanvasTexture(cv); t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); if (!orm) t.encoding = T.sRGBEncoding; return t;
  };

  // ---------- glows ----------
  const soft = (stops, s = 128) => { const cv = document.createElement('canvas'); cv.width = cv.height = s; const g = cv.getContext('2d'), r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    stops.forEach(([o, c]) => r.addColorStop(o, c)); g.fillStyle = r; g.fillRect(0, 0, s, s); return new T.CanvasTexture(cv); };
  const glowTex = soft([[0, 'rgba(255,255,255,1)'], [.25, 'rgba(255,255,255,.45)'], [1, 'rgba(255,255,255,0)']]);
  const dotTex = soft([[0, 'rgba(255,255,255,1)'], [.35, 'rgba(255,255,255,.7)'], [1, 'rgba(255,255,255,0)']], 32);
  const beamTex = (() => { const cv = document.createElement('canvas'); cv.width = 4; cv.height = 128; const g = cv.getContext('2d'), gr = g.createLinearGradient(0, 128, 0, 0);
    gr.addColorStop(0, '#fff'); gr.addColorStop(.25, '#777'); gr.addColorStop(.75, '#333'); gr.addColorStop(1, '#000'); g.fillStyle = gr; g.fillRect(0, 0, 4, 128); return new T.CanvasTexture(cv); })();
  const addGlow = (o = 1) => new T.SpriteMaterial({ map: glowTex, color: 0xffffff, transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false });
  const basic = () => new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });

  // ---------- the dock: a ring above, a pedestal below, light and fizz between them ----------
  const dock = new T.Group(); scene.add(dock);
  const ring = new T.Group(); dock.add(ring);
  const ringMetal = new T.Mesh(new T.TorusGeometry(.98, .07, 20, 120), new T.MeshStandardMaterial({ color: 0xbfc3ca, metalness: 1, roughness: .2 }));
  const ringLight = new T.Mesh(new T.TorusGeometry(.98, .028, 12, 120), basic()); ringLight.position.y = -.07;
  const ringHalo = new T.Sprite(addGlow(.9)); ringHalo.scale.set(3.6, 1.3, 1); ringHalo.position.y = -.1;
  ring.add(ringMetal, ringLight, ringHalo); ringMetal.rotation.x = ringLight.rotation.x = Math.PI / 2 - .32;
  const ped = new T.Group(); dock.add(ped);
  const pedBody = new T.Mesh(new T.CylinderGeometry(1.02, 1.12, .3, 96), new T.MeshStandardMaterial({ color: 0x24262c, metalness: .9, roughness: .38 }));
  const pedRing = new T.Mesh(new T.TorusGeometry(.93, .024, 10, 120), basic()); pedRing.rotation.x = Math.PI / 2; pedRing.position.y = .16;
  const pedDisc = new T.Mesh(new T.CircleGeometry(.9, 64), new T.MeshBasicMaterial({ map: glowTex, transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }));
  pedDisc.rotation.x = -Math.PI / 2; pedDisc.position.y = .155;
  const pedHalo = new T.Sprite(addGlow(.7)); pedHalo.scale.set(4.6, 1.4, 1); pedHalo.position.y = .2;
  ped.add(pedBody, pedRing, pedDisc, pedHalo); ped.rotation.x = .26;
  const beam = new T.Mesh(new T.CylinderGeometry(.82, .95, 1, 64, 1, true), new T.MeshBasicMaterial({ color: 0xffffff, alphaMap: beamTex, transparent: true, opacity: .2, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
  dock.add(beam);
  const charge = new T.Group(); scene.add(charge);
  const chargeRing = new T.Mesh(new T.TorusGeometry(.615, .012, 8, 96), basic()); chargeRing.rotation.x = Math.PI / 2 - .1;
  const chargeHalo = new T.Sprite(addGlow(.8)); chargeHalo.scale.set(2.2, .5, 1);
  charge.add(chargeRing, chargeHalo);
  const NF = small ? 40 : 70, fz = new Float32Array(NF * 3), fzS = [];
  for (let i = 0; i < NF; i++) fzS.push({ a: Math.random() * 6.28, r: .15 + Math.random() * .7, y: Math.random(), v: .12 + Math.random() * .25 });
  const fzGeo = new T.BufferGeometry(); fzGeo.setAttribute('position', new T.BufferAttribute(fz, 3));
  const fizz = new T.Points(fzGeo, new T.PointsMaterial({ map: dotTex, size: .07, color: 0xffffff, transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }));
  scene.add(fizz);

  // ---------- layout: where things sit on screen, measured from the page ----------
  let Wc = 1, Hc = 1, WV = 1, ppw = 1, navh = 102, heroY = 0, heroS = 1, A = null, slots = [], lastW = 0, lastH = 0;
  const absTop = el => el.getBoundingClientRect().top + scrollY;
  const nc = $('#nocrash'), rng = $('#range'), ncBig = $('.nc-big');
  const narrow = () => Wc < 760 || Wc / Hc < .8;
  const toWorld = (px, py) => [(px / Wc - .5) * WV, (.5 - py / Hc) * HV];
  const measure = () => {
    Wc = canvas.clientWidth || innerWidth; Hc = canvas.clientHeight || innerHeight;
    R.setSize(Wc, Hc, false); cam.aspect = Wc / Hc; cam.updateProjectionMatrix();
    WV = HV * cam.aspect; ppw = Hc / HV;
    navh = parseFloat(getComputedStyle($('.nav')).height) || 102;
    const pinH = pin.offsetHeight || (innerHeight - navh);
    const pinTop = reduce ? 0 : navh;                 // reduced motion: the canvas sits inside the opening itself
    let canPx = pinH * (narrow() ? .3 : .34);
    const cy = pinH * .44;
    // short windows: a smaller can, so the flavor name under it never runs into the flavor dots
    const dl = $('.jl-dial'), nm = $('.jl-name');
    if (dl && nm && pin) { const room = dl.getBoundingClientRect().top - pin.getBoundingClientRect().top - 10 - nm.offsetHeight - 30 - cy; canPx = Math.max(pinH * .2, Math.min(canPx, room * 3.1 / 2.5)); }
    heroS = canPx / (3.1 * ppw);
    heroY = toWorld(0, pinTop + cy)[1];
    pin.style.setProperty('--cy', cy + 'px'); pin.style.setProperty('--cw', (1.16 * heroS * ppw) + 'px'); pin.style.setProperty('--ch', canPx + 'px');
    pin.style.setProperty('--nt', (cy + 2.5 * heroS * ppw + 30) + 'px');
    if (reduce) return;
    const vh = innerHeight;
    const stopY = +stage.dataset.stopY || (absTop(stage) + pinH);
    A = { stop: stopY, b: bns.map(b => absTop(b) + b.offsetHeight / 2 - vh / 2), s: absTop(nc) + nc.offsetHeight / 2 - vh / 2, ncTop: absTop(nc), ncH: nc.offsetHeight, l: absTop(rng) - navh };
    for (let i = 1; i < A.b.length; i++) A.b[i] = Math.max(A.b[i], A.b[i - 1] + 1);
    A.b[0] = Math.max(A.b[0], A.stop + 1); A.s = Math.max(A.s, A.b[3] + 1); A.l = Math.max(A.l, A.s + 1);
    const sec = rng.getBoundingClientRect();
    slots = $$('.rg-slot').map(s => { const r = $('.rg-can', s).getBoundingClientRect(); const [x, y] = toWorld(r.left + r.width / 2, navh + (r.top - sec.top) + r.height / 2);
      return { x, y, s: Math.min(r.height * .92 / (3.1 * ppw), r.width * .74 / (1.16 * ppw)) }; });
  };

  // ---------- keyframes ----------
  const SPIN = [.35, -3.93, -8.64, -12.22];      // which side of the label faces you for each benefit (front, nutrition panel, flavor side, front)
  const HUE = [-.03, .05, -.07, .1];
  const KF = () => {
    const n = narrow();
    const base = { spread: 0, dock: 0, fx: 0, fy: 0, fs: 1, frx: 0, fry: 0, frz: 0, bg: 1, hue: 0, light: 0, flyW: 0, lineup: 0, key: 1.15 };
    const hero = { ...base, spread: 1, dock: 1, fy: heroY / HV, fs: heroS, frx: .06, bg: 0, key: .35 };
    const focus = n ? { ...base, fy: .13, fs: 1.15, frx: .3, fry: .2, frz: -.36 } : { ...base, fx: .21, fy: -.02, fs: 2.3, frx: .32, fry: .2, frz: -.46 };
    const ben = SPIN.map((s, i) => n ? { ...base, fy: .16, fs: .82, frx: .08, fry: s, frz: .03, hue: HUE[i] } : { ...base, fx: .22, fy: -.02, fs: 1.45, frx: .1, fry: s, frz: .03, hue: HUE[i] });
    const stmt = { ...base, fs: n ? 1.15 : 1.6, frx: -.26, fry: SPIN[3] - 1, frz: .2, light: 1, flyW: 1, hue: .02 };
    const line = { ...base, lineup: 1, bg: .3, key: .9 };
    return { hero, focus, ben, stmt, line };
  };
  let K = null;
  const lerpS = (a, b, t) => { const o = {}; for (const k in a) o[k] = mix(a[k], b[k], t); return o; };
  const stateAt = y => {
    if (reduce || !A) return K.hero;
    if (y < A.stop) { const p = parseFloat(stage.style.getPropertyValue('--p')) || 0; return lerpS(K.hero, K.focus, sm(p / .7)); }
    // phones (Dec 9): after the stop the can scrolls up and away with the headline, instead of standing still while the
    // text slid up through it; it comes back in for the first "why" card
    if (narrow()) { const out = Math.min(A.stop + Hc * .8, (A.stop + A.b[0]) / 2 + Hc * .2), d = Math.min(y, out) - A.stop;
      if (y < out) return { ...K.focus, fy: K.focus.fy + d / Hc };
      const pts = [[out, { ...K.focus, fy: K.focus.fy + (out - A.stop) / Hc }], ...A.b.map((v, i) => [v, K.ben[i]]), [A.s, K.stmt], [A.l, K.line]];
      for (let i = 0; i < pts.length - 1; i++) if (y < pts[i + 1][0]) return lerpS(pts[i][1], pts[i + 1][1], sm((y - pts[i][0]) / (pts[i + 1][0] - pts[i][0])));
      return K.line; }
    const pts = [[A.stop, K.focus], ...A.b.map((v, i) => [v, K.ben[i]]), [A.s, K.stmt], [A.l, K.line]];
    for (let i = 0; i < pts.length - 1; i++) if (y < pts[i + 1][0]) return lerpS(pts[i][1], pts[i + 1][1], sm((y - pts[i][0]) / (pts[i + 1][0] - pts[i][0])));
    return K.line;
  };

  // ---------- build the cans once the fonts are ready (the label is drawn with them) ----------
  const cans = [], mats = [];
  let ready = false, t0 = 0, shotMode = false;
  const build = () => {
    const orm = drawLabel(F[0], true);
    F.forEach(d => mats.push(new T.MeshStandardMaterial({ map: drawLabel(d, false), roughnessMap: orm, metalnessMap: orm, metalness: 1, roughness: 1 })));
    for (let i = 0; i < N; i++) {
      const g = new T.Group(), m = i < 6 ? mats[i] : mats[i % 6].clone();
      const body = new T.Mesh(canGeo, m), tab = new T.Mesh(tabGeo, alu);
      g.add(body, tab, new T.Mesh(lidGeo, lidMat), new T.Mesh(openGeo, scoreMat), new T.Mesh(rivetGeo, alu)); g.rotation.order = 'ZXY'; scene.add(g); cans.push({ g, m, f: i % 6, i });
    }
    measure(); K = KF(); ready = true; t0 = performance.now(); canvas.classList.add('on');
  };
  Promise.race([Promise.all([document.fonts.load('900 100px Unbounded'), document.fonts.load('800 100px Unbounded'), document.fonts.load('700 20px Inter')]), new Promise(r => setTimeout(r, 2500))]).then(build, build);

  const remeasure = () => { if (!ready) return; measure(); K = KF(); };
  addEventListener('resize', () => { const w = innerWidth, h = innerHeight; if (w !== lastW || Math.abs(h - lastH) > (fine ? 0 : 160)) { lastW = w; lastH = h; remeasure(); } });
  addEventListener('load', remeasure);
  if (window.ResizeObserver) new ResizeObserver(remeasure).observe($('main'));
  lastW = innerWidth; lastH = innerHeight;

  // ---------- dragging the row (computers and phones; a sideways drag turns it, scrolling still scrolls) ----------
  let drag = null, dive = 0;
  pin.addEventListener('pointerdown', e => {
    if (dive > .15 || e.button > 0 || e.target.closest('button,a')) return;
    drag = { x: e.clientX, y: e.clientY, t: tgt, on: false, id: e.pointerId };
  });
  addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.on) { if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) { if (Math.abs(dy) > 10) drag = null; return; } drag.on = true; }
    tgt = drag.t - dx / (2.6 * heroS * ppw); setFlavor(wrapN(Math.round(tgt), N) % 6);
  });
  const endDrag = () => { if (drag && drag.on) go(Math.round(tgt)); drag = null; };
  addEventListener('pointerup', endDrag); addEventListener('pointercancel', endDrag);

  let tmx = 0, tmy = 0, mx = 0, my = 0;
  if (fine && !reduce) addEventListener('pointermove', e => { tmx = e.clientX / innerWidth - .5; tmy = e.clientY / innerHeight - .5; }, { passive: true });

  // ---------- every frame ----------
  const cur = new T.Color(F[0].c), curD = new T.Color(F[0].d), tgtC = new T.Color(), tgtD = new T.Color(), tmpC = new T.Color(), lit = new T.Color();
  const v = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1 };
  const pose = () => ({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1 });
  const lp = (a, b, t) => { for (const k in a) a[k] = mix(a[k], b[k], t); return a; };
  const FLYZ = [-8, -3, 2, -5, 3, -10, 0, -6, 4, -2, -7];
  const bgEl = $('.jl-bg') || root;
  let last = 0, cleared = false, lastCss = '', lastPct = -1, railI = -1, railOn = false;
  function frame(now) {
    requestAnimationFrame(frame);
    if (!ready || document.hidden || shotMode) return;
    const dt = Math.min(.05, last ? (now - last) / 1000 : .016); last = now;
    const t = now / 1000, k = n => 1 - Math.pow(n, dt * 60);
    const y = scrollY;
    if (!drag || !drag.on) pos += (tgt - pos) * (reduce ? 1 : k(.88));
    const sel = wrapN(Math.round(pos), N);
    if (!drag) setFlavor(sel % 6);
    mx += (tmx - mx) * k(.93); my += (tmy - my) * k(.93);
    tgtC.set(F[fl].c); tgtD.set(F[fl].d); cur.lerp(tgtC, k(.9)); curD.lerp(tgtD, k(.9));
    const S = stateAt(y); dive = 1 - S.spread;
    ui && ui.classList.toggle('gone', dive > .25);
    // the page around the cans
    lit.copy(cur).offsetHSL(S.hue, 0, 0);
    const css = `#${lit.getHexString()}|#${curD.getHexString()}|${S.bg.toFixed(3)}|${S.light.toFixed(3)}`;
    // written on the backdrop itself (its only user), not on <html>: a variable on the root restyles the whole page every frame
    if (css !== lastCss) { lastCss = css; const [a, b, c, d] = css.split('|'), bs = bgEl.style; bs.setProperty('--c1', a); bs.setProperty('--c2', b); bs.setProperty('--bgm', c); bs.setProperty('--lt', d); }
    if (A) {
      const kk = sm((y - (A.s - innerHeight * .6)) / (innerHeight * .6)); ncBig.style.setProperty('--k', kk.toFixed(3));
      const on = y > A.b[0] - innerHeight * .5 && y < A.b[3] + innerHeight * .45; if (on !== railOn) { railOn = on; rail.classList.toggle('on', on); }
      let ri = 0; A.b.forEach((b, i) => { if (y > b - innerHeight * .5) ri = i; }); if (ri !== railI) { railI = ri; railBtns.forEach((b, i) => b.setAttribute('aria-current', String(i === ri))); }
    }
    // charge read-out: fills up each time the flavor changes
    const ch = sm((now - chargeAt) / 1100), pct = Math.round(ch * 100);
    if (pct !== lastPct) { lastPct = pct; const p = $('.jl-pct'); if (p) p.textContent = pct + '%'; pin.style.setProperty('--chg', ch.toFixed(3)); }
    // past the range: the cans have scrolled away, nothing left to draw
    const after = A && !reduce ? Math.max(0, y - A.l) : 0;
    if (after > Hc * 1.4) { if (!cleared) { R.clear(); cleared = true; } return; }
    cleared = false;
    const intro = (now - t0) / 1000;
    const flyP = A ? cl((y - (A.ncTop - innerHeight)) / (A.ncH + innerHeight * .4)) : 0;
    let other = 0;
    for (const c of cans) {
      const xo = wrapN(c.i - pos + N / 2, N) - N / 2, ax = Math.abs(xo), isSel = c.i === sel;
      const e = reduce ? 1 : sm((intro - ax * .1) / 1.1);
      const S2 = (narrow() ? 3.3 : 2.6) * heroS;
      // in the row
      const h = pose();
      h.x = xo * S2; h.y = heroY - ax * .06 * heroS + Math.sin(t * 1.3 + c.i * 1.7) * .05 * heroS * (reduce ? 0 : 1) - (1 - e) * HV * .9;
      h.z = narrow() ? -ax * .7 : -ax * 1.1 - ax * ax * .1; h.s = heroS * (1 - Math.min(ax, 3) * .03);
      h.rx = .06; h.ry = -xo * .34 + (ax < 1 ? (1 - ax) * (reduce ? 0 : .42 * Math.sin(t * .55)) : 0); h.rz = -Math.sign(xo) * Math.min(1, ax) * .1;
      let p;
      if (isSel) {
        p = lp(h, { x: S.fx * WV, y: S.fy * HV, z: 0, s: S.fs, rx: S.frx - my * .25 * dive, ry: S.fry + mx * .5 * dive, rz: S.frz }, dive);
      } else {
        const sg = Math.sign(xo) || 1;
        const away = { x: sg * (WV * .62 + ax * S2), y: heroY, z: -2, s: heroS, rx: h.rx, ry: h.ry, rz: h.rz };
        if (S.flyW > 0) {
          const kq = other++, s = flyP * 1.9 - kq * .085, s1 = cl(s), z = FLYZ[kq % FLYZ.length];
          const fp = { x: mix(-.75, .8, s1) * WV * (1 + z * .04), y: mix(-.8, .85, s1) * HV + Math.sin(s1 * 3.1) * .8, z, s: narrow() ? .9 : 1.15, rx: s * 3 + kq, ry: s * 4, rz: .7 - s * 2.4 };
          lp(away, fp, S.flyW);
        }
        p = lp(h, away, dive);
      }
      if (S.lineup > 0 && slots.length) {
        const holder = sel % 6 === c.f ? sel : c.f, sl = slots[c.f], hov = hoverF === c.f ? 1 : 0;
        c.h = (c.h || 0) + (hov - (c.h || 0)) * k(.85);
        const lpz = c.i === holder ? { x: sl.x, y: sl.y + c.h * .25 * sl.s, z: 0, s: sl.s * (1 + c.h * .06), rx: .04, ry: c.h * Math.sin(t * 2) * .6 + (c.f - 2.5) * -.08, rz: 0 }
          : { x: sl.x, y: sl.y - HV * 1.2, z: 0, s: sl.s, rx: 0, ry: 0, rz: 0 };
        lp(p, lpz, S.lineup);
        p.y += after * HV / Hc;
      }
      c.g.position.set(p.x, p.y, p.z); c.g.scale.setScalar(p.s); c.g.rotation.set(p.rx, p.ry, p.rz);
      // side cans in the row stay dark, only their edges catch the colored light
      c.m.envMapIntensity = mix(isSel || S.lineup > .5 ? 1 : .22, mix(.22, 1, 1 - Math.min(1, ax)), S.spread * (isSel ? 0 : 1)) ;
      if (isSel) { v.x = p.x; v.y = p.y; v.s = p.s; }
    }
    // the dock follows the opening and leaves with it
    const dk = S.dock, de = reduce ? 1 : sm((intro - .2) / 1.2);
    dock.visible = beam.visible = dk > .005;
    const top = heroY + (1.55 + .78) * heroS, bot = heroY - (1.55 + .62) * heroS;
    ring.position.set(0, top + (1 - dk) * HV * .75, -.2); ring.scale.setScalar(heroS * mix(.7, 1, de));
    ped.position.set(0, bot - (1 - dk) * HV * .75, -.2); ped.scale.setScalar(heroS * mix(.8, 1, de));
    const gap = ring.position.y - ped.position.y; beam.position.set(0, ped.position.y + gap / 2, -.2); beam.scale.set(heroS, gap, heroS);
    tmpC.copy(cur).multiplyScalar(1.4);
    ringLight.material.color.copy(tmpC).multiplyScalar(de); pedRing.material.color.copy(tmpC).multiplyScalar(de);
    ringHalo.material.color.copy(cur); ringHalo.material.opacity = .75 * dk * de; pedHalo.material.color.copy(cur); pedHalo.material.opacity = .55 * dk * de;
    pedDisc.material.color.copy(cur); pedDisc.material.opacity = .9 * dk * de;
    beam.material.color.copy(cur); beam.material.opacity = (.16 + .05 * Math.sin(t * 2.2)) * dk * de;
    // fizz rising through the light
    fizz.visible = dk > .01; fizz.material.color.copy(cur).lerp(new T.Color(1, 1, 1), .5); fizz.material.opacity = .85 * dk * de; fizz.material.size = .07 * heroS;
    for (let i = 0; i < NF; i++) { const q = fzS[i]; if (!reduce) q.y = (q.y + q.v * dt * .35) % 1; const yy = ped.position.y + .2 * heroS + q.y * (gap - .3 * heroS), w = Math.sin(q.y * Math.PI);
      fz[i * 3] = Math.cos(q.a + t * .3) * q.r * heroS * w; fz[i * 3 + 1] = yy; fz[i * 3 + 2] = Math.sin(q.a + t * .3) * q.r * heroS * .6 * w + .1; }
    fzGeo.attributes.position.needsUpdate = true;
    // the charge line sweeping up the can when a flavor is picked
    const ce = (now - chargeAt) / 1000 / 1.1, cOn = ce < 1 && dk > .3;
    charge.visible = cOn;
    if (cOn) { const ee = sm(ce); charge.position.set(v.x, v.y + mix(-1.5, 1.45, ee) * v.s, .05); charge.scale.setScalar(v.s * 1.02);
      chargeRing.material.color.copy(cur).multiplyScalar(1.6 * Math.sin(Math.PI * ee)); chargeHalo.material.color.copy(cur); chargeHalo.material.opacity = Math.sin(Math.PI * ee) * .9; }
    // lights
    rimL.color.copy(lit); rimR.color.copy(lit);
    key.intensity = S.key; spot.intensity = 2.6 * dk; spot.target.position.set(v.x, v.y, 0);
    R.render(scene, cam);
  }
  requestAnimationFrame(frame);

  // product photos for the shop pages: /samples/joule?render renders one can alone on a clear background (used once, offline, by clients/joule/render-cans.js)
  if (/[?&]render\b/.test(location.search)) window.__jlRender = (f, ry = .35, rx = .04, rz = 0, w = 600, h = 1500) => {
    shotMode = true; R.setPixelRatio(1); R.setSize(w, h, false); canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    cam.aspect = w / h; cam.updateProjectionMatrix();
    dock.visible = beam.visible = fizz.visible = charge.visible = false;
    cans.forEach(c => { c.g.visible = c.i === f; });
    const c = cans[f], s = HV * .9 / 3.2; c.g.position.set(0, 0, 0); c.g.scale.setScalar(s); c.g.rotation.set(rx, ry, rz); c.m.envMapIntensity = 1;
    lit.set(F[f].c); rimL.color.copy(lit); rimR.color.copy(lit); key.intensity = 1.15; spot.intensity = 0;
    R.render(scene, cam); return canvas.toDataURL('image/png');
  };
})();
