// Cirrus Dairy sample, the opening in real 3D (three.js r128). One scroll tips a glass milk bottle and pours a round,
// falling stream into a glass: the milk inside the bottle stays level with the ground as it tips (a clipping plane), the
// stream follows a real arc, the milk in the glass rises with ripples where the stream lands, and drops splash out.
// Studio reflections run over the glass. The giant FRESH behind it (HTML) fills as the glass does.
// Our own code. Without WebGL the flat SVG version in the page runs instead; reduced motion shows the poured glass.
(() => {
  'use strict';
  const T = window.THREE, stage = document.querySelector('.stage'), pin = stage && stage.querySelector('.pin');
  if (!T || !pin) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = v => { v = cl(v); return v * v * (3 - 2 * v); }, mix = (a, b, t) => a + (b - a) * t;

  const canvas = document.createElement('canvas'); canvas.id = 'cr3d'; canvas.setAttribute('aria-hidden', 'true');
  let R; try { R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { R = null; }
  if (!R || !R.getContext()) return;
  document.documentElement.classList.add('cr-3d');
  pin.insertBefore(canvas, pin.querySelector('#pour'));
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.08; R.setClearColor(0, 0);
  R.localClippingEnabled = true;
  const C = h => new T.Color(h).convertSRGBToLinear();

  // ---------- a bright studio for the glass to reflect: a pale blue room with tall softboxes ----------
  const scene = new T.Scene();
  (() => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
    const sky = g.createLinearGradient(0, 0, 0, 512); sky.addColorStop(0, '#dfeaff'); sky.addColorStop(.5, '#3d7df0'); sky.addColorStop(1, '#0b2a6b');
    g.fillStyle = sky; g.fillRect(0, 0, 1024, 512);
    const box = (x, w, y, h, a) => { const s = g.createLinearGradient(x, 0, x + w, 0); s.addColorStop(0, 'rgba(255,255,255,0)'); s.addColorStop(.5, `rgba(255,255,255,${a})`); s.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(x, y, w, h); };
    box(120, 150, 60, 360, 1); box(380, 50, 90, 300, .8); box(640, 110, 60, 360, .95); box(880, 60, 100, 280, .7);
    g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(300, 10, 420, 46);
    const t = new T.CanvasTexture(c); t.mapping = T.EquirectangularReflectionMapping; t.encoding = T.sRGBEncoding;
    const pm = new T.PMREMGenerator(R); scene.environment = pm.fromEquirectangular(t).texture; t.dispose(); pm.dispose();
  })();
  scene.add(new T.HemisphereLight(0xffffff, C('#1d4fb8'), .55));
  const key = new T.DirectionalLight(0xffffff, 1.5); key.position.set(-4, 7, 6); scene.add(key);
  const rim = new T.DirectionalLight(C('#cfe3ff'), 1.4); rim.position.set(6, 3, -5); scene.add(rim);

  const cam = new T.PerspectiveCamera(24, 1, .1, 200), HV = 10, D = HV / 2 / Math.tan(T.MathUtils.degToRad(12));
  cam.position.set(0, 1.5, D); cam.lookAt(0, 0, 0);
  const world = new T.Group(); scene.add(world);

  // ---------- materials ----------
  const glassMat = side => new T.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: .04, transmission: 1, transparent: true,
    clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 2.2, side, depthWrite: false });
  const milkMat = (clip) => new T.MeshPhysicalMaterial({ color: C('#fbfaf5'), roughness: .32, clearcoat: .55, clearcoatRoughness: .25, envMapIntensity: .9,
    emissive: C('#ffffff'), emissiveIntensity: .05, clippingPlanes: clip || null });
  const MILK = milkMat();

  // ---------- the bottle: a classic glass milk bottle (radius, height), base at y = 0 ----------
  const V = a => a.map(([x, y]) => new T.Vector2(x, y));
  const BOUT = V([[0, 0], [.5, 0], [.585, .03], [.615, .12], [.62, .3], [.62, 1.95], [.6, 2.16], [.52, 2.4], [.39, 2.64], [.3, 2.84], [.285, 3.0], [.29, 3.12],
    [.315, 3.15], [.315, 3.26], [.28, 3.3], [.24, 3.29]]);
  const BIN = V([[0, .1], [.52, .1], [.57, .18], [.575, .35], [.575, 1.95], [.555, 2.15], [.48, 2.38], [.35, 2.62], [.255, 2.83], [.24, 3.0], [.24, 3.22]]);
  const bottle = new T.Group(), body = new T.Group(); bottle.add(body); body.position.y = -1.6; world.add(bottle);
  const bGeo = new T.LatheGeometry(BOUT, 96);
  const bBack = new T.Mesh(bGeo, glassMat(T.BackSide)), bFront = new T.Mesh(bGeo, glassMat(T.FrontSide));
  bBack.renderOrder = 2; bFront.renderOrder = 4; body.add(bBack, bFront);
  // milk inside: cut by a level plane in world space, so it stays flat as the bottle tips; its inside faces read as the surface
  const level = new T.Plane(new T.Vector3(0, -1, 0), 0);
  const mGeo = new T.LatheGeometry(BIN.concat([new T.Vector2(0, 3.22)]), 64);
  const BMILK = milkMat([level]); body.add(new T.Mesh(mGeo, BMILK));
  const surf = new T.Mesh(mGeo, new T.MeshBasicMaterial({ color: C('#f3f1ea'), side: T.BackSide, clippingPlanes: [level] })); body.add(surf);
  // label, drawn once the display font is in
  const lc = document.createElement('canvas'); lc.width = 2048; lc.height = 512; const lg = lc.getContext('2d');
  const lt = new T.CanvasTexture(lc); lt.encoding = T.sRGBEncoding; lt.anisotropy = 8;
  let labBg = '#0b2a6b', labTx = 'WHOLE MILK';
  const drawLabel = () => { lg.fillStyle = labBg; lg.fillRect(0, 0, 2048, 512);
    for (const cx of [512, 1536]) { lg.fillStyle = '#fff'; lg.textAlign = 'center'; lg.font = '400 230px Anton, Impact, sans-serif'; lg.fillText('CIRRUS', cx, 300);
      lg.fillStyle = '#bfe0ff'; lg.font = '500 52px "DM Mono", monospace'; lg.fillText(labTx + '  ·  1 QT', cx, 410); }
    lg.fillStyle = 'rgba(255,255,255,.85)'; lg.fillRect(0, 18, 2048, 8); lg.fillRect(0, 486, 2048, 8); lt.needsUpdate = true; };
  drawLabel(); if (document.fonts) document.fonts.load('400 100px Anton').then(drawLabel, () => {}); document.fonts && document.fonts.ready.then(drawLabel);
  const label = new T.Mesh(new T.CylinderGeometry(.628, .628, .95, 96, 1, true), new T.MeshPhysicalMaterial({ map: lt, roughness: .42, clearcoat: .6, clearcoatRoughness: .2, envMapIntensity: .8 }));
  label.position.y = 1.2; label.rotation.y = -Math.PI / 2 + .34; body.add(label);
  // cap with ridges
  const CAP = []; for (let k = 0; k <= 24; k++) { const y = 3.12 + .26 * k / 24; CAP.push(new T.Vector2(.335 + (k % 2 ? .008 : 0), y)); }
  CAP.push(new T.Vector2(.32, 3.4), new T.Vector2(0, 3.4)); CAP.unshift(new T.Vector2(.30, 3.12));
  const CAPM = new T.MeshPhysicalMaterial({ color: C('#0b2a6b'), roughness: .3, clearcoat: .8, clearcoatRoughness: .15 }); body.add(new T.Mesh(new T.LatheGeometry(CAP, 64), CAPM));

  // the milk that is left: sample points through the inside, weighted by the slice they stand for
  const samples = [];
  for (let i = 0; i < BIN.length - 1; i++) { const a = BIN[i], b = BIN[i + 1];
    for (let s = 0; s < 3; s++) { const y = mix(a.y, b.y, (s + .5) / 3), r = mix(a.x, b.x, (s + .5) / 3), w = r * r * (b.y - a.y) / 3;
      for (let k = 0; k < 8; k++) { const ang = k / 8 * Math.PI * 2; for (const rr of [.15, .55, .9]) samples.push([Math.cos(ang) * r * rr, y, Math.sin(ang) * r * rr, w]); } } }
  const tmpV = new T.Vector3(), ws = new Float32Array(samples.length);
  const levelFor = frac => {                      // the world height where `frac` of the bottle's milk lies below
    body.updateMatrixWorld(true); let lo = 1e9, hi = -1e9, tot = 0;
    samples.forEach((s, i) => { tmpV.set(s[0], s[1], s[2]).applyMatrix4(body.matrixWorld); ws[i] = tmpV.y; lo = Math.min(lo, tmpV.y); hi = Math.max(hi, tmpV.y); tot += s[3]; });
    if (frac >= .999) return hi + 1; if (frac <= .001) return lo - 1;
    let a = lo, b = hi; for (let it = 0; it < 18; it++) { const m = (a + b) / 2; let acc = 0; samples.forEach((s, i) => { if (ws[i] < m) acc += s[3]; }); if (acc / tot < frac) a = m; else b = m; }
    return (a + b) / 2; };

  // ---------- the glass (radius, height), base at y = 0 ----------
  const GO = V([[0, 0], [.8, 0], [.85, .03], [.87, .1], [1.0, 2.6], [.985, 2.63], [.955, 2.62], [.83, .3], [.79, .24], [0, .24]]);
  const gGeo = new T.LatheGeometry(GO, 96);
  const glass = new T.Group(); world.add(glass);
  const gBack = new T.Mesh(gGeo, glassMat(T.BackSide)), gFront = new T.Mesh(gGeo, glassMat(T.FrontSide));
  gBack.renderOrder = 2; gFront.renderOrder = 4; glass.add(gBack, gFront);
  const Y0 = .25, YT = 2.58, rIn = y => .785 + (.955 - .785) * (y - Y0) / (2.62 - Y0) - .012;
  const gWall = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 80, 1, true), MILK); glass.add(gWall);
  gWall.visible = false;
  const RINGS = 18, SEGS = 72, sGeo = new T.BufferGeometry(), sPos = new Float32Array((1 + RINGS * SEGS) * 3), sIdx = [];
  for (let r = 0; r < RINGS; r++) for (let s = 0; s < SEGS; s++) { const a = 1 + r * SEGS + s, b = 1 + r * SEGS + (s + 1) % SEGS;
    if (r === 0) sIdx.push(0, b, a); else { const c = 1 + (r - 1) * SEGS + s, d = 1 + (r - 1) * SEGS + (s + 1) % SEGS; sIdx.push(c, d, b, c, b, a); } }
  sGeo.setIndex(sIdx); sGeo.setAttribute('position', new T.BufferAttribute(sPos, 3));
  const gTop = new T.Mesh(sGeo, MILK); glass.add(gTop); gTop.visible = false;

  // ---------- the stream and the splashes ----------
  let stream = null;
  const STREAM = new T.MeshPhysicalMaterial({ color: C('#fdfcf8'), roughness: .22, clearcoat: .8, clearcoatRoughness: .12, envMapIntensity: 1.1, emissive: C('#ffffff'), emissiveIntensity: .06 });
  const NDROP = 70, drops = new T.InstancedMesh(new T.SphereGeometry(1, 14, 10), STREAM, NDROP); drops.frustumCulled = false; world.add(drops);
  const dropState = []; for (let i = 0; i < NDROP; i++) dropState.push({ on: false });
  const M4 = new T.Matrix4(), Q = new T.Quaternion(), SC = new T.Vector3();
  // soft contact shadows
  const sc = document.createElement('canvas'); sc.width = sc.height = 128; const sg = sc.getContext('2d');
  const rg = sg.createRadialGradient(64, 64, 0, 64, 64, 64); rg.addColorStop(0, 'rgba(4,22,70,.55)'); rg.addColorStop(.55, 'rgba(4,22,70,.22)'); rg.addColorStop(1, 'rgba(4,22,70,0)');
  sg.fillStyle = rg; sg.fillRect(0, 0, 128, 128); const st = new T.CanvasTexture(sc);
  const shadow = () => { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 1; world.add(m); return m; };
  const bSh = shadow(), gSh = shadow();

  // ---------- size ----------
  let W = 1, H = 1, aspect = 1, phone = false, S = 1, VW = 10;
  const size = () => { const r = pin.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height); aspect = W / H; phone = W < 720;
    R.setSize(W, H, false); cam.aspect = aspect; cam.updateProjectionMatrix(); VW = HV * aspect;
    S = phone ? Math.min(.8, VW / 6.2) : Math.min(1.45, VW / 12.5); };
  size(); addEventListener('resize', () => { size(); lastSig = ''; frame(performance.now()); });

  // ---------- the scroll timeline ----------
  const P = () => parseFloat(stage.style.getPropertyValue('--p')) || (document.documentElement.classList.contains('no-stage') ? 1 : 0);
  const Iv = () => { const v = stage.style.getPropertyValue('--i'); return v === '' ? 1 : parseFloat(v); };
  let lastT = 0, agit = 0, slosh = 0, gxPrev = null, mx = 0, tmx = 0, lastFill = 0;
  // ---------- pick a milk: the glass empties, the bottle comes back with that milk and pours it ----------
  const FLAV = { whole: ['#fbfaf5', '#0b2a6b', 'WHOLE MILK'], two: ['#f5f8fc', '#2f8fe0', '2% MILK'], cream: ['#fbefcf', '#d99613', 'CREAM TOP'], choc: ['#6b3e22', '#4a2712', 'CHOCOLATE MILK'] };
  let rp = null, flav = 'whole';
  const setFlavor = k => { const [milk, brand, name] = FLAV[k]; flav = k;
    for (const m of [MILK, STREAM, BMILK]) { m.color.copy(C(milk)); m.emissive.copy(C(milk)); }
    surf.material.color.copy(C(milk)).multiplyScalar(.93); CAPM.color.copy(C(brand)); labBg = brand; labTx = name; drawLabel(); };
  document.querySelectorAll('[data-flav]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.flav; document.querySelectorAll('[data-flav]').forEach(x => x.setAttribute('aria-pressed', x === b));
    if (reduce) { setFlavor(k); requestAnimationFrame(frame); return; }
    if (rp) return;
    rp = { t0: performance.now(), f0: lastFill, k, set: false }; }));
  // ---------- grab the glass: drag it and the milk sloshes; tap it and the milk ripples ----------
  let drag = null, dragX = 0, dragV = 0;
  const glassAt = (cx, cy) => { const r = pin.getBoundingClientRect(); tmpV.set(0, 1.3, 0); glass.localToWorld(tmpV); tmpV.project(cam);
    const sx = (tmpV.x + 1) / 2 * W, sy = (1 - tmpV.y) / 2 * H, rad = 1.25 * glass.scale.x / HV * H;
    return Math.abs(cx - r.left - sx) < rad && Math.abs(cy - r.top - sy) < rad * 1.4; };
  const canGrab = () => !reduce && !rp && P() > .74;
  pin.addEventListener('pointerdown', e => { if (!canGrab() || e.target.closest('a, button') || !glassAt(e.clientX, e.clientY)) return;
    e.preventDefault(); drag = { x0: e.clientX, d0: dragX, moved: false, id: e.pointerId }; try { pin.setPointerCapture(e.pointerId); } catch (er) {} pin.style.cursor = 'grabbing'; });
  pin.addEventListener('pointermove', e => {
    if (drag) { const dx = e.clientX - drag.x0; if (Math.abs(dx) > 4) drag.moved = true; dragX = cl(drag.d0 + dx * VW / W, -2.2 * S, 2.2 * S); return; }
    if (e.pointerType === 'mouse') pin.style.cursor = canGrab() && glassAt(e.clientX, e.clientY) && !e.target.closest('a, button') ? 'grab' : ''; });
  const drop = () => { if (!drag) return; if (!drag.moved) { agit = 1; clink = performance.now(); } drag = null; pin.style.cursor = ''; };
  pin.addEventListener('pointerup', drop); pin.addEventListener('pointercancel', drop);
  let clink = 0;
  if (fine) addEventListener('pointermove', e => { tmx = e.clientX / innerWidth - .5; }, { passive: true });
  const copy = pin.querySelector('.cr-copy'), up = new T.Vector3(), mouth = new T.Vector3();
  function frame(t) {
    const dt = lastT ? Math.min(.05, (t - lastT) / 1000) : .016; lastT = t;
    const p = reduce ? 1 : P(), i = reduce ? 1 : Iv();
    // a replay (a milk was picked): the bottle's own timeline runs on the clock; the page around it stays put
    let pp = p, enter = 1, drain = -1;
    if (rp) { const q = (t - rp.t0) / 3800;
      if (q >= 1 || p < .7) { rp = null; } else {
        if (q < .16) { drain = rp.f0 * (1 - sm(q / .16)); pp = 0; } else { if (!rp.set) { setFlavor(rp.k); rp.set = true; } pp = mix(0, .8, (q - .16) / .84); }
        enter = sm((q - .08) / .24); } }
    if (!drag) { dragV += -dragX * 70 * dt; dragV *= Math.pow(.015, dt); dragX += dragV * dt; }
    mx += (tmx - mx) * Math.min(1, dt * 3); world.rotation.y = mx * .18;
    const floor = phone ? -2.2 : -3.35;
    // the glass
    const away = sm((p - .66) / .14);
    const gx = (phone ? mix(.95 * S, 0, away) : mix(1.55 * S, VW / 2 - 2.3 * S, away)) + dragX;
    const gy = phone ? mix(floor, .1, away) : floor, gS = phone ? S * (1 - .28 * away) : S;
    if (gxPrev !== null && dt > 0) slosh += ((gx - gxPrev) / dt) * .004; gxPrev = gx; slosh *= Math.pow(.02, dt);
    glass.position.set(gx, gy, 0); glass.scale.setScalar(gS); glass.rotation.z = -slosh * .4;
    gSh.position.set(gx, gy + .002, 0); gSh.scale.set(2.9 * gS, 1.3 * gS, 1);
    // the bottle: stands left of the glass, lifts and tips, pours, then tips back and leaves
    const tip = sm((pp - .03) / .2), back = sm((pp - .63) / .09), leave = sm((pp - .68) / .12);
    const angD = -(118 * tip * (1 - back)) + Math.sin(t / 900) * 2 * (1 - tip), ang = T.MathUtils.degToRad(angD);
    bottle.scale.setScalar(S); bottle.rotation.set(0, -.32 * (1 - tip), ang);
    up.set(0, 1, 0).applyQuaternion(bottle.quaternion);          // the bottle's long axis in world space
    const mouthL = 1.72 * S;                                     // pivot (y = 1.6 on the body) to the lip (3.32)
    const startX = gx - (phone ? 2.15 : 2.55) * S, startY = floor + 1.6 * S;
    // where the mouth must be so the stream lands in the middle of the glass
    const v0 = 1.25 * S, g = 9.8 * S;
    const surfLocal = mix(Y0, YT * .93, drain >= 0 ? drain : .9 * sm((pp - .25) / .4));
    const mty = gy + (2.6 + .95) * gS, impactY = gy + surfLocal * gS;
    const vx = up.x * v0, vy = up.y * v0, vz = up.z * v0, tf = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * g * (mty - impactY)))) / g;
    const mtx = gx - .18 * gS - vx * tf;
    let px = mix(startX, mtx - up.x * mouthL, tip), py = mix(startY, mty - up.y * mouthL, tip);
    if (back > 0) { px = mix(px, startX - .4 * S, back); py = mix(py, startY, back); }
    if (rp) py += (leave + (1 - enter)) * HV * .9; else px -= leave * (VW * .55 + 2 * S);   // a replay comes in and leaves from above, clear of the headline py += (1 - sm(i)) * 1.2;
    bottle.position.set(px, py, -up.z * mouthL * tip); bottle.visible = leave < .999 && enter > .001;
    bSh.position.set(px, floor + .002, 0); const lift = cl((py - startY) / (1.2 * S)); bSh.scale.set(2.4 * S * (1 - .4 * lift), 1.1 * S * (1 - .4 * lift), 1); bSh.material.opacity = (1 - lift) * (1 - leave);
    // milk left in the bottle
    const poured = sm((pp - .25) / .4);
    level.constant = levelFor(1 - .8 * poured - (1 - tip) * 0 - .06);
    // the stream
    bottle.updateMatrixWorld(true); mouth.set(0, 3.3, 0).applyMatrix4(body.matrixWorld);
    const grow = sm((pp - .2) / .06), cut = sm((pp - .62) / .06), on = pp > .2 && pp < .69 && leave === 0 && grow > .001 && cut < .999;
    const ty = gy + surfLocal * gS;
    if (stream) { world.remove(stream); stream.geometry.dispose(); stream = null; }
    let impactX = gx;
    if (on) {
      const pts = [], N = 26, ttot = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * g * (mouth.y - ty)))) / g;
      for (let k = 0; k <= N; k++) { const tt = ttot * mix(cut, grow, k / N) ; const w = Math.sin(t / 90 + k) * .012 * S * (k / N);
        pts.push(new T.Vector3(mouth.x + vx * tt + w, mouth.y + vy * tt - g * tt * tt / 2, mouth.z + vz * tt + w * .6)); }
      impactX = pts[N].x;
      const curve = new T.CatmullRomCurve3(pts), geo = new T.TubeGeometry(curve, 48, .075 * S * (1 - cut * .4), 14, false);
      // thicker at the lip, thinning as it falls and speeds up
      const pos = geo.attributes.position, ring = 15;
      for (let s = 0; s <= 48; s++) { const c = curve.getPointAt(s / 48), f = 1.35 - .5 * (s / 48) + Math.sin(t / 70 + s * .7) * .05;
        for (let k = 0; k < ring; k++) { const id = s * ring + k; pos.setXYZ(id, c.x + (pos.getX(id) - c.x) * f, c.y + (pos.getY(id) - c.y) * f, c.z + (pos.getZ(id) - c.z) * f); } }
      geo.computeVertexNormals();
      stream = new T.Mesh(geo, STREAM); world.add(stream);
      agit = Math.min(1, agit + dt * 3);
      if (!reduce && grow > .9 && cut < .85) for (let n = 0; n < 2; n++) { const d = dropState.find(o => !o.on); if (!d || Math.random() > .55) break;
        const a = Math.random() * Math.PI * 2, sp = (.8 + Math.random() * 1.6) * S;
        Object.assign(d, { on: true, x: impactX, y: ty, z: 0, vx: Math.cos(a) * sp * .45, vz: Math.sin(a) * sp * .45, vy: (1.6 + Math.random() * 2.2) * S, r: (.025 + Math.random() * .04) * S }); }
    } else agit *= Math.pow(.2, dt);
    dropState.forEach((d, k) => { if (d.on) { d.vy -= g * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; if (d.vy < 0 && d.y < ty) d.on = false; }
      SC.setScalar(d.on ? d.r : 0); M4.compose(tmpV.set(d.x || 0, d.y || 0, d.z || 0), Q, SC); drops.setMatrixAt(k, M4); });
    drops.instanceMatrix.needsUpdate = true;
    // the milk in the glass
    const fill = drain >= 0 ? drain : .9 * poured, h = mix(Y0, YT * .93, fill); if (!rp || rp.set) lastFill = fill;
    const showMilk = fill > .004; gWall.visible = gTop.visible = showMilk;
    let amp = 0;
    if (showMilk) {
      // the wall is only rebuilt when the level actually moved (it was rebuilt, and re-sent to the GPU, every frame)
      if (gWall.__h !== h) { gWall.__h = h; gWall.geometry.dispose(); gWall.geometry = new T.CylinderGeometry(rIn(h), rIn(Y0), h - Y0, 80, 1, true); gWall.position.y = (h + Y0) / 2; }
      amp = (.035 * agit + Math.min(.08, Math.abs(slosh) * .6)); const lx = (impactX - gx) / gS, rTop = rIn(h);
      sPos[0] = 0; sPos[1] = h + Math.sin(t / 120) * amp * .5; sPos[2] = 0;
      for (let r = 0; r < RINGS; r++) for (let s = 0; s < SEGS; s++) { const rr = rTop * (r + 1) / RINGS, a = s / SEGS * Math.PI * 2, x = Math.cos(a) * rr, z = Math.sin(a) * rr;
        const d = Math.hypot(x - lx, z), edge = r === RINGS - 1 ? .2 : 1;
        const y = h + edge * (Math.sin(d * 16 - t / 70) * amp * Math.exp(-d * 1.8) + Math.sin(x * 3 + t / 300) * amp * .25) + slosh * x * .5;
        const o = (1 + r * SEGS + s) * 3; sPos[o] = x; sPos[o + 1] = y; sPos[o + 2] = z; }
      sGeo.attributes.position.needsUpdate = true; sGeo.computeVertexNormals();
    }
    // the page around it: the word fills, the headline comes in
    // (each value is only written when it changed: an unchanged one still restyled the whole opening every frame)
    setV('--wf', (rp ? 1 : fill / .9).toFixed(4));
    setV('--wy', phone ? '30%' : '40%'); setV('--wd', phone ? '21%' : '34%'); setV('--ws', phone ? '.1' : '.26');
    setV('--k', away.toFixed(4));
    const hh = sm((p - .66) / .12); setV('--h', hh.toFixed(4)); copy && copy.classList.toggle('live', hh > .6);
    const op = String(Math.min(1, i * 1.4)); if (op !== lastOp) { lastOp = op; canvas.style.opacity = op; }
    // nothing moved (e.g. the glass sits still under the headline): the last picture is still right, skip the GPU work
    const sig = [p, i, pp, px, py, ang, gx, gy, gS, glass.rotation.z, h, amp, world.rotation.y, W, H, flav, on ? t : 0, dropState.some(d => d.on) ? t : 0, rp ? t : 0].map(v => typeof v === 'number' ? Math.round(v * 1e5) : v).join();
    if (sig === lastSig) return;
    lastSig = sig;
    R.render(scene, cam);
  }
  let lastSig = '', lastOp = '';
  const said = {}, setV = (k, v) => { if (said[k] !== v) { said[k] = v; pin.style.setProperty(k, v); } };
  let vis = true, raf = 0;
  const loop = t => { frame(t); raf = vis && !document.hidden && !reduce ? requestAnimationFrame(loop) : 0; };
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(loop); }).observe(stage);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && vis && !raf) raf = requestAnimationFrame(loop); });
  raf = requestAnimationFrame(loop);
  if (reduce) addEventListener('resize', () => requestAnimationFrame(frame));
})();
