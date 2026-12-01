// Ziman Sites home page, v2 DRAFT: one 3D scene behind the whole page, carried by the scroll (like the Joule demo).
//   A chrome "ZS" (the real logo outline, extruded) opens the page; it turns and moves aside for each section;
//   in the showroom the seven demo sites stand in a ring that the scroll turns, one at a time; then Joule flies
//   up close as the featured build. Sections set the scene with data-k (see KEYS below); data-km overrides on phones.
(() => {
  const T = window.THREE, root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = v => { v = cl(v); return v * v * (3 - 2 * v); }, mix = (a, b, t) => a + (b - a) * t;
  const ASSETS = (document.querySelector('script[src*="zs-draft.js"]') || {}).src.replace(/zs-draft\.js.*$/, '');
  const DEMOS = [...document.querySelectorAll('.show-list li')].map(li => ({ shot: li.dataset.shot }));
  if (!T) { root.classList.add('zs-no3d'); return; }
  // loading: each piece reports in (fonts, the logo, every demo screenshot, the first frame); the page's loader shows the share done
  const need = new Set(['fonts', 'logo', 'frame', ...DEMOS.map((d, i) => 'tex' + i)]), total = need.size;
  const done = key => { if (!need.delete(key)) return; dispatchEvent(new CustomEvent('zs:progress', { detail: (total - need.size) / total })); };
  document.fonts && document.fonts.ready.then(() => done('fonts')); setTimeout(() => done('fonts'), 2500);
  const canvas = document.createElement('canvas'); canvas.className = 'zs-3d'; canvas.setAttribute('aria-hidden', 'true');
  let R; try { R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { R = null; }
  if (!R || !R.getContext()) { root.classList.add('zs-no3d'); return; }
  document.body.prepend(canvas);
  R.setPixelRatio(Math.min(devicePixelRatio || 1, fine ? 1.5 : 2)); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.setClearColor(0, 0);
  const small = !fine || Math.min(screen.width, screen.height) < 700;

  // ---------- a dark studio with long softboxes: what the chrome reflects ----------
  const pm = new T.PMREMGenerator(R), envS = new T.Scene();
  { const sky = new T.Mesh(new T.SphereGeometry(10, 32, 16), new T.MeshBasicMaterial({ side: T.BackSide, color: 0x050506 })); envS.add(sky);
    const card = (w, h, x, y, z, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ side: T.DoubleSide })); m.material.color.setRGB(k, k, k); m.position.set(x, y, z); m.lookAt(0, 0, 0); envS.add(m); };
    card(9, 1.2, 0, 6, 3, 6); card(10, 3, 0, 1.5, 8, 2.2); card(4, 1, -4, -3, 7, 3); card(1.2, 9, -7, 0, 3, 4); card(1.2, 9, 7, 1, 2, 3.2); card(6, 1, 0, -5, 5, 1.2); card(2, 6, -2, 1, -8, 1.6); card(2, 6, 3, -1, -8, 1);
    // polished chrome needs crisp, bright lines with deep black between them: thin strip lights all around the studio
    card(14, .22, 0, 3.2, 6, 14); card(14, .16, 0, -2.4, 7, 9); card(.2, 12, -4.5, 0, 7, 12); card(.16, 12, 5.2, 0, 6, 10);
    card(12, .3, 0, 7, -2, 8); card(.3, 10, -8, 1, -3, 7); card(.24, 10, 8.5, -1, -2, 6); card(10, .2, 0, -6.5, -1, 5);
    const flr = new T.Mesh(new T.CircleGeometry(9, 48), new T.MeshBasicMaterial({ color: 0x1c1c20 })); flr.rotation.x = -Math.PI / 2; flr.position.y = -7.5; envS.add(flr); }
  // the classic chrome look: what the letters mirror is a bright studio sky, a sharp light line with a dark horizon under it,
  // a darker floor, and tall soft strip lights all round, so every face and edge shows crisp light and dark bands
  const envTex = (() => { const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 1024; const g = cv.getContext('2d'), W = 2048, H = 1024;
    let gr = g.createLinearGradient(0, 0, 0, H);
    [[0, '#9a9aa2'], [.22, '#6e6e76'], [.42, '#4a4a52'], [.465, '#d8d8de'], [.485, '#ffffff'], [.5, '#08080a'], [.56, '#121215'], [.75, '#2c2c31'], [1, '#44444a']].forEach(([o, c]) => gr.addColorStop(o, c));
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    [[.04, .02, 1], [.17, .045, .9], [.3, .02, 1], [.42, .06, .75], [.55, .025, 1], [.66, .04, .9], [.78, .02, 1], [.9, .05, .8]].forEach(([x, w, a]) => { const sx = x * W, sw = w * W, l = g.createLinearGradient(sx - sw, 0, sx + sw, 0);
      l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(.5, `rgba(255,255,255,${a})`); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(sx - sw, H * .04, sw * 2, H * .43); });
    { const tp = g.createLinearGradient(0, 0, 0, H * .2); tp.addColorStop(0, 'rgba(255,255,255,.45)'); tp.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = tp; g.fillRect(0, 0, W, H * .2); }
    [[.18, .06], [.62, .045]].forEach(([x, w]) => { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(x * W, H * .52, w * W, H * .4); });
    const t = new T.CanvasTexture(cv); t.mapping = T.EquirectangularReflectionMapping; t.encoding = T.sRGBEncoding; return t; })();
  const scene = new T.Scene(); scene.environment = pm.fromEquirectangular(envTex).texture;
  const HV = 10, cam = new T.PerspectiveCamera(30, 1, .1, 200), D = HV / 2 / Math.tan(T.MathUtils.degToRad(15)); cam.position.set(0, 0, D);
  const key = new T.DirectionalLight(0xffffff, 1.2); key.position.set(-3, 5, 8); scene.add(key);
  scene.add(new T.HemisphereLight(0xffffff, 0x111111, .25));

  // ---------- the chrome ZS, from the logo file's own outline ----------
  const logo = new T.Group(); logo.rotation.order = 'YXZ'; scene.add(logo);
  const chrome = new T.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: .1, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.1 });   // mirror-polished chrome
  setTimeout(() => done('logo'), 6000);
  const SCENE = document.body.dataset.scene || 'home';
  if (SCENE === 'home') fetch(ASSETS + 'kz-logo.svg').then(r => r.text()).then(svg => {
    const d = (svg.match(/ d="([^"]+)"/) || [])[1]; if (!d) return;
    const shapes = d.split('M').filter(p => p.trim()).map(p => {
      const pts = p.replace(/Z/g, '').split('L').map(q => q.trim().split(',').map(Number)).filter(q => q.length === 2 && !isNaN(q[0]));
      const v = pts.map(([x, y]) => new T.Vector2((x - 300) / 100, (167.5 - y) / 100));
      if (T.ShapeUtils.isClockWise(v)) v.reverse();
      return new T.Shape(v);
    });
    const g = new T.ExtrudeGeometry(shapes, { depth: .5, bevelEnabled: true, bevelThickness: .13, bevelSize: .075, bevelSegments: small ? 5 : 12, curveSegments: 4 });   // rounder edges catch the light
    g.translate(0, 0, -.25); g.computeVertexNormals();
    logo.add(new T.Mesh(g, chrome)); done('logo');
  });

  // ---------- the showroom: the demo sites on curved glass panels, standing in a ring ----------
  const ring = new T.Group(); scene.add(ring);
  const N = DEMOS.length, PW = 4.3, PH = PW * .625, RAD = Math.max(5.2, N * PW / (2 * Math.PI) * 1.25);
  const rounded = (() => { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 320; const g = cv.getContext('2d'); g.fillStyle = '#fff';
    g.beginPath(); g.roundRect ? g.roundRect(0, 0, 512, 320, 22) : g.rect(0, 0, 512, 320); g.fill(); return new T.CanvasTexture(cv); })();
  const loader = new T.TextureLoader();
  const panels = DEMOS.map((d, i) => {
    const geo = new T.PlaneGeometry(PW, PH, 24, 1), P = geo.attributes.position;
    for (let k = 0; k < P.count; k++) { const x = P.getX(k), a = x / RAD; P.setX(k, Math.sin(a) * RAD); P.setZ(k, Math.cos(a) * RAD - RAD); }   // curved to the ring
    geo.computeVertexNormals();
    const m = new T.MeshBasicMaterial({ color: 0xffffff, alphaMap: rounded, transparent: true, side: T.DoubleSide, toneMapped: false });
    loader.load(ASSETS + 'shots/' + d.shot, t => { t.encoding = T.sRGBEncoding; t.anisotropy = 4; m.map = t; m.needsUpdate = true; done('tex' + i); }, undefined, () => done('tex' + i));
    const mesh = new T.Mesh(geo, m), hold = new T.Group(); hold.add(mesh); ring.add(hold); return { hold, mesh, m };
  });

  // ================= each page's own centerpiece (every page but Home) =================
  // All are about 6 units wide, like the logo, so the slot system sizes and places them the same way.
  let sceneTick = () => {};
  const sceneMats = [];
  const cvTex = (w, h, draw) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new T.CanvasTexture(cv); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const roundAlpha = (r = 22) => cvTex(512, 320, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; rr(g, 0, 0, w, h, r); g.fill(); });
  const panelMat = map => { const m = new T.MeshBasicMaterial({ map, alphaMap: roundAlpha(), transparent: true, side: T.DoubleSide, toneMapped: false }); sceneMats.push(m); return m; };
  const metal = (o = {}) => { const m = new T.MeshStandardMaterial({ color: 0xeeeef0, metalness: 1, roughness: .22, envMapIntensity: 1.3, ...o }); sceneMats.push(m); return m; };
  const loadTex = url => { const t = loader.load(url); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; };
  const L = (a, b, k) => a + (b - a) * k;

  if (SCENE === 'pages') {
    // Pricing: three chrome pillars, one per package. The package you pick (the page slider) rises, lights up and gets the ring.
    const H = [1.1, 2.1, 3.3], NM = ['Starter', 'Professional', 'Premium'], PR = ['$284', '$568', '$994'];
    const cols = H.map((h, i) => {
      const g = new T.Group(), m = new T.Mesh(new T.CylinderGeometry(.5, .5, 1, 64), metal({ roughness: .16 }));
      const lbl = new T.Mesh(new T.PlaneGeometry(1.5, .75), new T.MeshBasicMaterial({ map: cvTex(320, 160, (c, w) => { c.textAlign = 'center'; c.fillStyle = '#fff'; c.font = '800 58px Inter Tight, sans-serif'; c.fillText(PR[i], w / 2, 66); c.fillStyle = 'rgba(255,255,255,.62)'; c.font = '600 26px Inter Tight, sans-serif'; c.fillText(NM[i], w / 2, 118); }), transparent: true, toneMapped: false }));
      sceneMats.push(lbl.material); g.add(m, lbl); g.position.x = (i - 1) * 1.55; logo.add(g); g.userData = { h, cur: .1, m, lbl }; return g; });
    const halo = new T.Mesh(new T.TorusGeometry(.72, .03, 12, 80), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, toneMapped: false })); halo.rotation.x = Math.PI / 2; sceneMats.push(halo.material); logo.add(halo);
    const tierOf = n => n > 3 ? 2 : n > 1 ? 1 : 0; let tier = tierOf(+(document.body.dataset.count || 1));
    addEventListener('zs:count', e => { tier = tierOf(e.detail); });
    sceneTick = (t, k) => { cols.forEach((g, i) => { const on = i === tier, u = g.userData; u.cur += (u.h * (on ? 1.2 : .75) - u.cur) * k(.88);
        u.m.scale.set(on ? 1.1 : 1, u.cur, on ? 1.1 : 1); u.m.position.y = -1.7 + u.cur / 2; u.lbl.position.set(0, -1.7 + u.cur + .55, .2); u.lbl.material.opacity = (on ? 1 : .4) * sceneA; });
      halo.position.x += (cols[tier].position.x - halo.position.x) * k(.85); halo.position.y = -1.68; halo.material.opacity = sceneA * (.6 + .4 * Math.sin(t * 3)); };
  }

  if (SCENE === 'coins') {
    // Affiliates: you are the chrome node in the middle; every customer you refer is a node that links to you, and each
    // link sends a pulse of light back to the center (your 20%). The referrals slider sets how many nodes are linked.
    const chromeM = metal({ roughness: .14 }), dimM = metal({ color: 0x55575c, roughness: .4 });
    const core = new T.Mesh(new T.SphereGeometry(.62, 48, 32), chromeM); logo.add(core);
    const coreRing = new T.Mesh(new T.TorusGeometry(.9, .025, 12, 96), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, toneMapped: false })); sceneMats.push(coreRing.material); logo.add(coreRing);
    const MAX = 14, nodes = [], pulses = [];
    for (let i = 0; i < MAX; i++) { const a = i * 2.39996, r = 1.6 + (i % 3) * .45, m = new T.Mesh(new T.SphereGeometry(.2, 24, 16), dimM.clone()); sceneMats.push(m.material);
      m.userData = { a, r, y: Math.sin(i * 1.7) * .9, on: 0 }; logo.add(m); nodes.push(m);
      const lg = new T.BufferGeometry().setFromPoints([new T.Vector3(), new T.Vector3()]), line = new T.Line(lg, new T.LineBasicMaterial({ color: 0xffffff, transparent: true, toneMapped: false })); sceneMats.push(line.material); logo.add(line); m.userData.line = line;
      const pu = new T.Mesh(new T.SphereGeometry(.06, 12, 8), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, toneMapped: false })); sceneMats.push(pu.material); logo.add(pu); pulses.push(pu); }
    let want = 5; const rf = document.getElementById('refs'); if (rf) { want = +rf.value; rf.addEventListener('input', () => { want = +rf.value; }); }
    sceneTick = (t, k) => { const n = Math.min(MAX, Math.round(want * MAX / Math.max(10, +(rf && rf.max) || 10)) || want);
      coreRing.rotation.set(Math.PI / 2 + Math.sin(t * .6) * .3, t * .4, 0); coreRing.material.opacity = sceneA * .8;
      nodes.forEach((m, i) => { const u = m.userData, on = i < Math.min(MAX, want) ? 1 : 0; u.on += (on - u.on) * k(.9);
        const a = u.a + t * (still() ? 0 : .12), x = Math.cos(a) * u.r, z = Math.sin(a) * u.r * .6;
        m.position.set(x, u.y, z); m.scale.setScalar(.6 + .5 * u.on); m.material.color.setHex(u.on > .5 ? 0xeeeef0 : 0x55575c); m.material.opacity = sceneA * (.35 + .65 * u.on);
        const P = u.line.geometry.attributes.position; P.setXYZ(1, x, u.y, z); P.needsUpdate = true; u.line.material.opacity = sceneA * .5 * u.on;
        const f = (t * .6 + i * .37) % 1; pulses[i].position.set(x * (1 - f), u.y * (1 - f), z * (1 - f)); pulses[i].material.opacity = sceneA * u.on * Math.sin(f * Math.PI); }); };
  }
  if (SCENE === 'laptop') {
    // Portfolio: a chrome laptop; its screen cycles through the demo sites
    const shell = metal({ color: 0xcfd1d6, roughness: .28 }), dark = metal({ color: 0x1a1a1e, metalness: .6, roughness: .5 });
    const base = new T.Mesh(new T.BoxGeometry(4.8, .14, 3.1), shell); base.position.set(0, -1.25, .9); logo.add(base);
    const keys = new T.Mesh(new T.PlaneGeometry(4.2, 1.7), new T.MeshBasicMaterial({ map: cvTex(512, 208, (g, w, h) => { g.fillStyle = '#16161a'; g.fillRect(0, 0, w, h);
      for (let r = 0; r < 5; r++) for (let c = 0; c < 14; c++) { g.fillStyle = '#2a2a30'; rr(g, 8 + c * 35.5, 8 + r * 32, 30, 26, 4); g.fill(); } }), toneMapped: false }));
    keys.rotation.x = -Math.PI / 2; keys.position.set(0, -1.175, .55); sceneMats.push(keys.material); logo.add(keys);
    const lid = new T.Group(); lid.position.set(0, -1.2, -.6); lid.rotation.x = -.12; logo.add(lid);
    const back = new T.Mesh(new T.BoxGeometry(4.8, 3.05, .1), shell); back.position.set(0, 1.52, -.05); lid.add(back);
    const bez = new T.Mesh(new T.PlaneGeometry(4.66, 2.92), new T.MeshBasicMaterial({ color: 0x050506, toneMapped: false })); bez.position.set(0, 1.52, .01); sceneMats.push(bez.material); lid.add(bez);
    const shots = ['joule.jpg?v=21', 'aurel.jpg?v=20', 'synthra.jpg?v=20', 'afterglow.jpg?v=20', 'ember-roast.jpg?v=20', 'deduction.jpg?v=20', 'ironpath.jpg?v=22'].map(sh => loadTex(ASSETS + 'shots/' + sh));
    const scr = [0, 1].map(i => { const m = new T.Mesh(new T.PlaneGeometry(4.44, 2.775), new T.MeshBasicMaterial({ map: shots[i], transparent: true, toneMapped: false })); m.position.set(0, 1.55, .02 + i * .002); sceneMats.push(m.material); lid.add(m); return m; });
    let cur = 0, swapT = 0;
    sceneTick = (t, k, sp) => { if (t - swapT > 2.6) { swapT = t; cur = (cur + 1) % shots.length; scr[1].material.map = shots[cur]; scr[1].material.needsUpdate = true; scr[1].userData.f = 0; }
      const f = scr[1].userData.f = Math.min(1, (scr[1].userData.f || 0) + .04); scr[1].material.opacity = f * sceneA; if (f >= 1) { scr[0].material.map = scr[1].material.map; scr[0].material.needsUpdate = true; }
      scr[0].material.opacity = sceneA; lid.rotation.x = -.12 - sp * .4; };
  }

  if (SCENE === 'rings') {
    // About: three interlocking chrome rings, one for each round of refinement
    const mat = metal({ roughness: .16 });
    const rs = [0, 1, 2].map(i => { const m = new T.Mesh(new T.TorusGeometry(1.25, .16, 32, 120), mat); logo.add(m); return m; });
    sceneTick = t => { const s2 = still() ? 0 : 1;
      rs.forEach((m, i) => { const a = i / 3 * Math.PI * 2; m.position.set(Math.cos(a) * .8, Math.sin(a) * .8 - .1, 0);
        m.rotation.set(Math.PI / 2 * .6 + Math.sin(t * .5 + i) * .25 * s2, a + t * .35 * s2, i * .6); }); };
  }

  if (SCENE === 'question') {
    // Help: a chrome question mark that turns slowly
    const pts = [[-.95, .9], [-.85, 1.45], [-.4, 1.85], [.25, 1.88], [.78, 1.55], [.92, 1.02], [.62, .52], [.12, .18], [0, -.2], [0, -.55]].map(([x, y]) => new T.Vector3(x, y, 0));
    const tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 160, .27, 28, false), metal({ roughness: .14 }));
    const capA = new T.Mesh(new T.SphereGeometry(.27, 28, 18), tube.material); capA.position.copy(pts[0]);
    const capB = new T.Mesh(new T.SphereGeometry(.27, 28, 18), tube.material); capB.position.copy(pts[pts.length - 1]);
    const dot = new T.Mesh(new T.SphereGeometry(.34, 32, 20), tube.material); dot.position.set(0, -1.3, 0);
    const q = new T.Group(); q.add(tube, capA, capB, dot); q.position.y = -.25; q.scale.setScalar(1.2); logo.add(q);
    sceneTick = t => { q.rotation.y = still() ? 0 : Math.sin(t * .6) * .9; dot.position.y = -1.3 + (still() ? 0 : Math.abs(Math.sin(t * 1.6)) * .12); };
  }

  if (SCENE === 'shield') {
    // Legal: a chrome shield with a check mark
    const sh = new T.Shape(); sh.moveTo(0, 1.9); sh.bezierCurveTo(.7, 1.55, 1.25, 1.5, 1.6, 1.5); sh.bezierCurveTo(1.6, .3, 1.35, -1.1, 0, -1.95); sh.bezierCurveTo(-1.35, -1.1, -1.6, .3, -1.6, 1.5); sh.bezierCurveTo(-1.25, 1.5, -.7, 1.55, 0, 1.9);
    const body = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: .35, bevelEnabled: true, bevelThickness: .12, bevelSize: .1, bevelSegments: 6, curveSegments: 40 }), metal({ roughness: .18 }));
    body.geometry.translate(0, 0, -.175);
    // the check: a stroke of even thickness along two lines, with a clean mitred corner
    const ckP = [[-.8, .1], [-.24, -.5], [.86, .8]], hw = .16, ckL = [], ckR = [];
    const nrm = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; };
    const n1 = nrm(ckP[0], ckP[1]), n2 = nrm(ckP[1], ckP[2]), mn = [n1[0] + n2[0], n1[1] + n2[1]], ml = Math.hypot(...mn), md = hw / ((mn[0] * n1[0] + mn[1] * n1[1]) / ml);
    const off = (p, n, d) => [p[0] + n[0] * d, p[1] + n[1] * d], mid = (d) => [ckP[1][0] + mn[0] / ml * md * d, ckP[1][1] + mn[1] / ml * md * d];
    const outline = [off(ckP[0], n1, hw), mid(1), off(ckP[2], n2, hw), off(ckP[2], n2, -hw), mid(-1), off(ckP[0], n1, -hw)];
    const ck = new T.Shape(); outline.forEach(([x, y], i) => i ? ck.lineTo(x, y) : ck.moveTo(x, y)); ck.closePath();
    const check = new T.Mesh(new T.ExtrudeGeometry(ck, { depth: .22, bevelEnabled: true, bevelThickness: .05, bevelSize: .04, bevelSegments: 3 }), metal({ color: 0x1a1a1e, metalness: .7, roughness: .35 }));
    check.position.set(0, -.15, .2);
    const g = new T.Group(); g.add(body, check); logo.add(g);
    sceneTick = t => { g.rotation.y = still() ? 0 : Math.sin(t * .5) * .6; };
  }
  if (SCENE !== 'home') setTimeout(() => done('logo'), 50);
  if (SCENE === 'none') setTimeout(() => done('frame'), 60);       // pages with no 3D (the Ryder Ziman page) have no first frame to wait for
  let sceneA = 1;
  // a soft white glow under the front panel
  const glowTex = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(.35, 'rgba(255,255,255,.25)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new T.CanvasTexture(cv); })();
  const glow = new T.Sprite(new T.SpriteMaterial({ map: glowTex, transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: .0 }));
  glow.position.z = -3; scene.add(glow);
  // dust in the light
  const ND = small ? 140 : 260, dp = new Float32Array(ND * 3), dS = [];
  for (let i = 0; i < ND; i++) dS.push([(Math.random() - .5) * 26, (Math.random() - .5) * 14, (Math.random() - .5) * 12 - 2, .1 + Math.random() * .3]);
  const dG = new T.BufferGeometry(); dG.setAttribute('position', new T.BufferAttribute(dp, 3));
  const dust = new T.Points(dG, new T.PointsMaterial({ size: .045, color: 0xffffff, transparent: true, opacity: .5, depthWrite: false, blending: T.AdditiveBlending, map: glowTex }));
  scene.add(dust);

  // ---------- keyframes ----------
  // lx ly: logo position (screen fractions, +y up) · ls: logo width as a share of the screen height · lrx lry lrz: turn · lo: opacity
  // ring: 0..1 how far the showroom is open · feat: 0..1 the featured panel up close · fx fy fs fry frz: where it sits
  const D0 = { X: 0, Y: 0, Wd: 6, lx: 0, ly: 0, ls: .62, lrx: 0, lry: 0, lrz: 0, lo: 1, ring: 0, feat: 0, fx: .2, fy: 0, fs: 1.3, fry: -.35, frz: .04, dust: .5 };
  const lslots = [...document.querySelectorAll('.lslot')];
  const PHONE = !matchMedia('(hover: hover) and (pointer: fine)').matches;      // phones and tablets
  const regions = [...lslots, ...document.querySelectorAll('.show-slot, .fslot')];
  regions.forEach(el => { el.dataset.kind = el.classList.contains('show-slot') ? 'show' : el.classList.contains('fslot') ? 'feat' : 'logo'; });
  let host = null, hw = 0, hh = 0, bdH = 0, bdVH = 800, heroBox = null, sy = scrollY;
  if (PHONE) { canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none'; }
  const secs = [...document.querySelectorAll('[data-k]')], show = document.querySelector('.show');
  const narrow = () => innerWidth < 760;
  let Wc = 1, Hc = 1, WV = 1, keys = [];
  const parse = el => { try { const k = JSON.parse(el.dataset.k); if (narrow() && el.dataset.km) Object.assign(k, JSON.parse(el.dataset.km)); return k; } catch (e) { return {}; } };
  const measure = () => { if (PHONE && host) return;
    Wc = canvas.clientWidth || innerWidth; Hc = canvas.clientHeight || innerHeight; R.setSize(Wc, Hc, false); cam.aspect = Wc / Hc; cam.updateProjectionMatrix(); WV = HV * cam.aspect;
    keys = secs.map(el => { const r = el.getBoundingClientRect(), mode = el.dataset.at;
      const y = mode === 'last' ? document.documentElement.scrollHeight - innerHeight   // the very bottom of the page, where a visitor ends up
        : r.top + scrollY + (mode === 'top' ? 0 : mode === 'end' ? r.height - innerHeight : Math.max(0, r.height / 2 - innerHeight / 2));
      const k = { ...D0, ...parse(el) };
      // where the logo goes, in world units: from the section's own empty slot when it has one, otherwise from lx/ly/ls
      const slot = el.querySelector(':scope > .lslot, :scope > .wrap > .lslot');
      k.slotEl = slot && slot.offsetWidth ? slot : null;
      if (slot && slot.offsetWidth) {
        // only the part of the slot that is on screen at that scroll position, below the menu bar
        const s = slot.getBoundingClientRect(), navB = (document.querySelector('.nav') || { offsetHeight: 0 }).offsetHeight + 12;
        const top = Math.max(navB, s.top + scrollY - y), bot = Math.min(Hc - 12, s.bottom + scrollY - y), sh = Math.max(40, bot - top);
        const cx = s.left + s.width / 2, cy = top + sh / 2;
        const wpx = Math.min(s.width * .82, sh * .8 * 600 / 335);          // the logo is 600 by 335
        k.X = (cx / Wc - .5) * WV; k.Y = (.5 - cy / Hc) * HV; k.Wd = wpx / Hc * HV;
      } else { k.X = k.lx * WV; k.Y = k.ly * HV; k.Wd = k.ls * HV * Math.min(1, WV / 7.2); }
      // the featured panel: fills its own empty space when the section has one (phones)
      const fsl = el.querySelector(':scope > .fslot');
      if (fsl && fsl.offsetHeight) {
        const f = fsl.getBoundingClientRect(), navB = (document.querySelector('.nav') || { offsetHeight: 0 }).offsetHeight + 10;
        const top = Math.max(navB, f.top + scrollY - y), bot = Math.min(Hc, f.bottom + scrollY - y), fh = Math.max(60, bot - top);
        const pw = Math.min(f.width * .9, fh * .88 * 1.6);
        k.fx = (f.left + f.width / 2) / Wc - .5; k.fy = .5 - (top + fh / 2) / Hc; k.fs = pw / Hc * HV / PW;
      }
      return { y, k }; }).sort((a, b) => a.y - b.y);
  };
  const stateAt = y => {
    if (!keys.length) return D0; if (y <= keys[0].y) return keys[0].k;
    for (let i = 0; i < keys.length - 1; i++) if (y < keys[i + 1].y) { const a = keys[i], b = keys[i + 1], t = sm((y - a.y) / Math.max(1, b.y - a.y)), o = {}; for (const n in D0) o[n] = mix(a.k[n], b.k[n], t); return o; }
    return keys[keys.length - 1].k;
  };
  // phones change the screen height every time the address bar slides in or out while scrolling: re-measuring then made the
  // logo jump. Computers re-measure on any resize; phones and tablets only when the width changes (a turn) or the page asks.
  const touchDev = !matchMedia('(hover: hover) and (pointer: fine)').matches;
  let lastW = innerWidth;
  const onResize = fn => () => { if (touchDev && innerWidth === lastW) return; fn(); };
  addEventListener('resize', () => { if (touchDev && innerWidth !== lastW) setTimeout(() => { lastW = innerWidth; }, 0); });
  measure(); addEventListener('resize', onResize(measure)); addEventListener('load', measure); addEventListener('zs:remeasure', () => requestAnimationFrame(measure));
  if (window.ResizeObserver) new ResizeObserver(measure).observe(document.querySelector('main'));

  // the showroom's own progress: which demo is in front (the page shows its name, see zs-draft.html)
  let showP = 0;
  // the showroom's empty middle (between its heading and the demo's name): the front panel is sized and placed to fill it
  let showFit = null;
  const measureShow = () => { const sl = document.querySelector('.show-slot'); if (!sl || !sl.offsetHeight) { showFit = null; return; }
    const top = sl.offsetTop, h = sl.offsetHeight, w = sl.offsetWidth || Wc;
    const pw = Math.min(w * .86, h * .9 * 1.6, 980);                      // the panels are 16:10
    showFit = { y: (.5 - (top + h / 2) / Hc) * HV, w: pw / Hc * HV }; };
  measureShow(); addEventListener('resize', onResize(measureShow)); addEventListener('load', measureShow); addEventListener('zs:remeasure', () => requestAnimationFrame(measureShow));
  const showProg = () => { if (!show) return 0; const r = show.getBoundingClientRect(); return cl(-r.top / Math.max(1, r.height - innerHeight)); };

  let pmx = 0, pmy = 0, mx = 0, my = 0, last = 0, rot = 0;
  // the words the ZS must never touch (Home, computers)
  const avoidEls = [...document.querySelectorAll('main :is(h1,h2,h3,p,li,.chips span,.tag,.btn,form)')].filter(el => !el.closest('.show, .lslot, .fslot, .show-list'));
  let avX = 0, avY = 0, avW = 1, avoidInit = false; const avoidRange = document.createRange();
  if (fine && !reduce) addEventListener('pointermove', e => { pmx = e.clientX / innerWidth - .5; pmy = e.clientY / innerHeight - .5; }, { passive: true });
  let t0 = performance.now();
  addEventListener('zs:shown', () => { t0 = performance.now(); });   // the logo's entrance plays when the loader lifts
  const still = () => reduce || root.classList.contains('calm');
  function frame(now) {
    requestAnimationFrame(frame); if (document.hidden || root.classList.contains('no3d')) return;
    const dt = Math.min(.05, last ? (now - last) / 1000 : .016); last = now; const t = now / 1000, k = n => 1 - Math.pow(n, dt * 60);
    const S = { ...stateAt(scrollY) }; mx += (pmx - mx) * k(.93); my += (pmy - my) * k(.93);
    const intro = reduce ? 1 : sm((now - t0) / 1600);
    // logo
    let phoneA = 1;
    if (PHONE) {
      const vh = innerHeight; let best = null, bestV = 0;
      for (const el of regions) { const r = el.getBoundingClientRect(); if (!r.height || !el.offsetParent) continue;
        const v = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)) / Math.min(r.height, vh); if (v > bestV) { bestV = v; best = el; } }
      // HOME on phones: the chrome ZS is a huge backdrop behind the whole page, turning one full revolution from top to
      // bottom while the text cards glide over it. It is drawn on a fixed layer whose size never follows the address bar,
      // and only its turn follows the scroll, so it cannot jump or land on text. (The showroom still uses its own space.)
      // how much of the showroom / featured panel is on screen: the backdrop fades out before they arrive, and back in after
      // where the showroom starts and where the featured (Joule) section ends, live
      const showEl = document.querySelector('.show'), featEl = document.querySelector('.ch.feat');
      const showTop = showEl ? showEl.getBoundingClientRect().top : 1e9, featBot = featEl ? featEl.getBoundingClientRect().bottom : -1e9;
      // between those two the demo panels have the screen; outside them the ZS backdrop does. The backdrop fades out slowly
      // on the way in (fully gone exactly when the panels take over) and back in slowly after Joule, so it never blinks.
      const inZone = SCENE === 'home' && showTop < vh * .35 && featBot > vh * .65;
      const homeBd = (SCENE === 'home' || SCENE === 'rings') && !inZone;
      if (homeBd) {
        if (host !== 'bd') { host = 'bd'; document.body.prepend(canvas); canvas.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100lvh;z-index:1;pointer-events:none'; hw = 0; bdH = 0; }
        const H2 = innerWidth !== hw ? Math.max(innerHeight, (window.screen && screen.height) ? Math.min(screen.height, innerHeight * 1.3) : 0) : hh;
        if (innerWidth !== hw) { bdVH = H2; const hs0 = lslots[0] && lslots[0].getBoundingClientRect(); heroBox = hs0 && hs0.height ? { top: hs0.top + scrollY, h: hs0.height, w: hs0.width } : null; }
        if (innerWidth !== hw || H2 !== hh) { bdH = H2; hw = innerWidth; hh = H2; canvas.style.height = H2 + 'px'; R.setSize(hw, hh, false); Wc = hw; Hc = hh; cam.aspect = hw / hh; cam.updateProjectionMatrix(); WV = HV * cam.aspect; }
        const docH = Math.max(1, document.documentElement.scrollHeight - innerHeight), pr = Math.min(1, scrollY / docH);
        // ONE ZS the whole way: it starts in the hero's empty space (above "Ziman Sites") and glides from there into the
        // big backdrop as you scroll; it is never swapped for another one.
        sy += (scrollY - sy) * k(.55); if (Math.abs(scrollY - sy) < .3) sy = scrollY;
        const hb = heroBox, heroY = hb ? (.5 - (hb.top - sy + hb.h / 2) / Hc) * HV : HV * .16, heroW = hb ? Math.min(hb.w * .84, hb.h * .82 * 600 / 335) / Hc * HV : WV * .84;
        const g = sm(sy / (bdVH * .85));                                  // 0 at the top, 1 once you've scrolled most of a screen
        const bigW = WV * (.86 + .1 * Math.sin(pr * Math.PI * 6)) * 1.25;
        S.lo = 1; S.ring = 0; S.feat = 0; S.X = 0;
        S.Y = mix(heroY, HV * -.02, g); S.Wd = mix(heroW, bigW, g);
        S.lry = mix(-.35, pr * Math.PI * 2, g); S.lrx = mix(.12, .18 + .12 * Math.sin(pr * Math.PI * 4), g); S.lrz = mix(0, -.06 * Math.sin(pr * Math.PI * 3), g);
        const outA = sm((showTop - vh * .35) / (vh * 1.1)), backA = featBot < vh * .65 ? sm((vh * .65 - featBot) / (vh * 1.1)) : 0;
        const zoneA = showTop > vh * .35 ? outA : backA;                    // before the showroom: fading out; after Joule: fading in
        phoneA = mix(1, .6, g) * zoneA;
      } else {
      if (!best || bestV <= 0) return;                                   // nothing on screen to draw into
      if (host === 'bd') host = null;
      if (best !== host) { host = best; host.style.position = 'relative'; host.style.overflow = 'hidden'; host.appendChild(canvas); hw = 0; }
      if (host.clientWidth !== hw || host.clientHeight !== hh) { hw = host.clientWidth; hh = host.clientHeight; R.setSize(hw, hh, false); Wc = hw; Hc = hh; cam.aspect = hw / hh; cam.updateProjectionMatrix(); WV = HV * cam.aspect; }
      const kind = host.dataset.kind;
      if (kind === 'show') { S.lo = 0; S.ring = 1; S.feat = 0; showFit = { y: 0, w: Math.min(WV * .88, HV * .8 * 1.6) }; }
      else if (kind === 'feat') { const fr = host.getBoundingClientRect(), fp = Math.max(-1, Math.min(1, (fr.top + fr.height / 2 - vh / 2) / (vh * .6)));
        S.lo = 0; S.ring = 1; S.feat = 1; S.fx = 0; S.fy = 0; S.fs = Math.min(WV * .9, HV * .86 * 1.6) / PW * (1 - Math.abs(fp) * .12); S.fry = fp * -.55; S.frz = fp * .05; }
      else { S.lo = 1; S.ring = 0; S.feat = 0; S.X = 0; S.Y = 0; S.Wd = Math.min(WV * .84, HV * .8 * 600 / 335); }
      if (SCENE === 'pages') { const ls = Math.min(WV * .9 / 4.3, HV * .82 / 4.9); S.Wd = ls * 6; S.Y = -.5 * ls; S.X = 0; S.lrx = .06; S.lry = -.12; S.lrz = 0; }
      if (host.style) canvas.style.cssText = `position:absolute;left:0;top:0;width:${hw}px;height:${hh}px;z-index:0;pointer-events:none`;
      }
    }
    const LK = keys[keys.length - 1], PK = keys[keys.length - 2];
    if (!PHONE && LK && PK && LK.k.slotEl) {
      const w = sm((scrollY - PK.y) / Math.max(1, LK.y - PK.y));
      if (w > 0) {
        const r = LK.k.slotEl.getBoundingClientRect(), vh = (window.visualViewport ? visualViewport.height : innerHeight);
        const navB = (document.querySelector('.nav') || { offsetHeight: 0 }).offsetHeight + 12;
        const top = Math.max(navB, r.top), bot = Math.min(vh - 12, r.bottom), sh = bot - top;
        if (sh > 30) {
          const wpx = Math.min(r.width * .82, sh * .8 * 600 / 335);
          S.X = mix(S.X, (r.left + r.width / 2) / Wc * WV - WV / 2, w); S.Y = mix(S.Y, (.5 - (top + sh / 2) / Hc) * HV, w); S.Wd = mix(S.Wd, wpx / Hc * HV, w);
        } else S.Wd = mix(S.Wd, 0, w);
      }
    }
    // computers (Home): the ZS never touches the words. Each frame, the text on screen in the ZS's band is found; if the ZS would
    // overlap it, it moves into the free space beside the text and shrinks only as much as that space needs. Smoothed, so it glides.
    window.__zsBox = null;
    if (!PHONE && SCENE === 'home' && S.lo > .02) {
      const PAD = 22, f = Hc / HV, wpx = S.Wd * f, AR = 335 / 600 * 1.18, hpx = wpx * AR, cx = (S.X / WV + .5) * Wc, cy = (.5 - S.Y / HV) * Hc;
      const navB = (document.querySelector('.nav') || { offsetHeight: 0 }).offsetHeight + 8;
      const rects = [];
      for (const el of avoidEls) { let r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > Hc) continue;
        if (/^(H1|H2|H3|P)$/.test(el.tagName)) { avoidRange.selectNodeContents(el); const t = avoidRange.getBoundingClientRect(); if (t.width) r = t; }
        rects.push(r); }
      const hits = (x, y, w, h) => rects.some(r => r.right + PAD > x - w / 2 && r.left - PAD < x + w / 2 && r.bottom + PAD > y - h / 2 && r.top - PAD < y + h / 2);
      // free stretches along one axis, given the blocks in the ZS's band
      const gaps = (spans, lo, hi) => { spans.sort((p, q) => p[0] - q[0]); const out = []; let x = lo; for (const [l, r] of spans) { if (l > x) out.push([x, l]); x = Math.max(x, r); } if (hi > x) out.push([x, hi]); return out; };
      let nx = cx, ny = cy, nw = wpx;
      if (hits(cx, cy, wpx, hpx)) {
        let best = null, bs = -1e9;
        // beside the words: same height, slide left or right
        for (const [l, r] of gaps(rects.filter(r => r.bottom + PAD > cy - hpx / 2 && r.top - PAD < cy + hpx / 2).map(r => [r.left - PAD, r.right + PAD]), 16, Wc - 16)) {
          const w = Math.min(wpx, (r - l) * .96), x = cl(cx, l + w / 2, r - w / 2), sc = w - Math.abs(x - cx) * .3; if (sc > bs) { bs = sc; best = [x, cy, w]; } }
        // above or below the words: same column, slide up or down
        for (const [t, bo] of gaps(rects.filter(r => r.right + PAD > cx - wpx / 2 && r.left - PAD < cx + wpx / 2).map(r => [r.top - PAD, r.bottom + PAD]), navB, Hc - 12)) {
          const w = Math.min(wpx, (bo - t) * .96 / AR), y = cl(cy, t + w * AR / 2, bo - w * AR / 2), sc = w - Math.abs(y - cy) * .3; if (sc > bs) { bs = sc; best = [cx, y, w]; } }
        if (best) [nx, ny, nw] = best;
      }
      const kk = avoidInit ? k(.8) : 1; avoidInit = true; avX += (nx - cx - avX) * kk; avY += (ny - cy - avY) * kk; avW += (nw / Math.max(1, wpx) - avW) * kk;
      S.X = ((cx + avX) / Wc - .5) * WV; S.Y = (.5 - (cy + avY) / Hc) * HV; S.Wd *= Math.min(1, avW);
      S.lo *= cl((wpx * Math.min(1, avW) - 60) / 110);   // squeezed into almost no room: it fades out instead of shrinking to a dot
      window.__zsBox = [cx + avX, cy + avY, wpx * Math.min(1, avW), hpx * Math.min(1, avW)];
    }
    const ls = S.Wd / 6 * mix(.6, 1, intro);                              // the extruded logo is 6 units wide at scale 1
    // past the last section's resting point (the footer coming into view) the logo scrolls up with the page, so it stays clear of the text
    const past = 0;
    logo.position.set(S.X, S.Y + past + (still() ? 0 : Math.sin(t * .9) * .08 * ls), 0); logo.scale.setScalar(ls);
    logo.rotation.set(S.lrx + my * .35, S.lry + mx * .6 + (still() ? 0 : Math.sin(t * .5) * .12) + (1 - intro) * -1.2, S.lrz);
    const lo = S.lo * phoneA * cl(1 - Math.max(S.ring, S.feat) * 2.2);   // never in the same frame as the demo panels
    logo.visible = lo > .02; chrome.opacity = lo; chrome.transparent = lo < .99;
    sceneA = lo; sceneMats.forEach(m => { m.transparent = true; m.opacity = lo; });
    { const sp = Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); sceneTick(t, k, sp); }
    // showroom ring: turns with the scroll so each demo comes to the front in turn
    showP = showProg(); const target = showP * (N - 1);
    rot += (target - rot) * (reduce ? 1 : k(.88));
    const rs = showFit ? showFit.w / (PW * 1.08) : Math.min(1.45, WV / (narrow() ? 5 : 7.4)), open = S.ring;
    ring.visible = open > .01 || S.feat > .01;
    // computers: while the showroom is still scrolling into view, the panels move up WITH it (as if they were part of the page),
    // so they never slide across its heading; once it is pinned they hold still. Phones draw inside the section already.
    const enterY = !PHONE && show ? Math.max(0, show.getBoundingClientRect().top) / Hc * HV : 0;
    ring.position.set(0, (showFit ? showFit.y : 0) + (PHONE ? mix(-HV, 0, sm(open)) : -enterY) * (1 - S.feat), -RAD * rs);
    ring.scale.setScalar(rs);
    panels.forEach((p, i) => {
      let a = (i - rot) / N * Math.PI * 2; a = Math.atan2(Math.sin(a), Math.cos(a));
      const front = Math.max(0, 1 - Math.abs(a) / (Math.PI * 2 / N));
      p.hold.rotation.set(0, a, 0); p.hold.position.set(0, 0, 0);
      p.mesh.position.set(0, (1 - front) * -.15, RAD);
      p.mesh.rotation.set(0, 0, 0); p.mesh.scale.setScalar(1 + front * .08);
      let op = cl(1 - Math.abs(a) / 2.2) * (PHONE ? open : cl(open * 2.5));
      // the featured panel (the first one, Joule) leaves the ring and comes up close
      if (i === 0 && S.feat > 0) {
        const f = sm(S.feat); p.hold.rotation.y = mix(a, 0, f);
        // its target, given in screen terms, converted into the ring's own (scaled, pushed back) space
        const ry = ring.position.y, tz = (1.2 + RAD * rs) / rs;
        p.mesh.position.set(mix(0, S.fx * WV / rs, f), mix(p.mesh.position.y, (S.fy * HV - ry) / rs, f), mix(RAD, tz, f));
        p.mesh.rotation.set(0, S.fry * f, S.frz * f); p.mesh.scale.setScalar(mix(1, S.fs / rs, f)); op = Math.max(op * (1 - f), sm(f * 1.4));
      } else op *= cl(1 - S.feat * 3);
      p.m.opacity = op; p.mesh.visible = op > .01;
    });
    glow.visible = false;   // the floor glow under the showroom showed rings (banding): the panels float on black instead
    // dust drifting up through the light
    for (let i = 0; i < ND; i++) { const q = dS[i]; if (!reduce) { q[1] += q[3] * dt * .4; if (q[1] > 7) q[1] = -7; } dp[i * 3] = q[0] + Math.sin(t * .3 + i) * .2; dp[i * 3 + 1] = q[1]; dp[i * 3 + 2] = q[2]; }
    dG.attributes.position.needsUpdate = true; dust.material.opacity = S.dust;
    R.render(scene, cam); if (need.has('frame') && logo.children.length) done('frame');
  }
  canvas.classList.add('on'); requestAnimationFrame(frame);
  window.__zsShow = () => showP;
})();
