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
    card(9, 1.2, 0, 6, 3, 6); card(10, 3, 0, 1.5, 8, 2.2); card(4, 1, -4, -3, 7, 3); card(1.2, 9, -7, 0, 3, 4); card(1.2, 9, 7, 1, 2, 3.2); card(6, 1, 0, -5, 5, 1.2); card(2, 6, -2, 1, -8, 1.6); card(2, 6, 3, -1, -8, 1); }
  const scene = new T.Scene(); scene.environment = pm.fromScene(envS, .02).texture;
  const HV = 10, cam = new T.PerspectiveCamera(30, 1, .1, 200), D = HV / 2 / Math.tan(T.MathUtils.degToRad(15)); cam.position.set(0, 0, D);
  const key = new T.DirectionalLight(0xffffff, 1.2); key.position.set(-3, 5, 8); scene.add(key);
  scene.add(new T.HemisphereLight(0xffffff, 0x111111, .25));

  // ---------- the chrome ZS, from the logo file's own outline ----------
  const logo = new T.Group(); logo.rotation.order = 'YXZ'; scene.add(logo);
  const chrome = new T.MeshStandardMaterial({ color: 0xf2f2f4, metalness: 1, roughness: .2, envMapIntensity: 1.35 });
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
    const g = new T.ExtrudeGeometry(shapes, { depth: .5, bevelEnabled: true, bevelThickness: .09, bevelSize: .06, bevelSegments: small ? 3 : 6, curveSegments: 4 });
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
    // a stack of website pages: one for each page you need (the pricing slider sets how many)
    const win = i => cvTex(512, 320, (g, w, h) => {
      g.fillStyle = '#101012'; g.fillRect(0, 0, w, h); g.fillStyle = '#1c1c20'; g.fillRect(0, 0, w, 30);
      ['#ff5f57', '#febc2e', '#28c840'].forEach((c, k) => { g.fillStyle = c; g.beginPath(); g.arc(20 + k * 18, 15, 5.5, 0, 7); g.fill(); });
      g.fillStyle = '#2a2a30'; rr(g, 140, 9, 230, 12, 6); g.fill();
      g.fillStyle = '#fff'; g.font = '800 34px Inter Tight, sans-serif'; g.fillText(['Home', 'Services', 'Contact', 'About', 'Gallery', 'Pricing', 'Book'][i], 30, 92);
      g.fillStyle = 'rgba(255,255,255,.28)'; for (let k = 0; k < 3; k++) { rr(g, 30, 112 + k * 18, 260 - k * 50, 8, 4); g.fill(); }
      g.fillStyle = '#fff'; rr(g, 30, 178, 96, 28, 14); g.fill();
      g.fillStyle = 'rgba(255,255,255,.1)'; rr(g, 310, 60, 172, 150, 12); g.fill();
      for (let k = 0; k < 3; k++) { g.fillStyle = 'rgba(255,255,255,.08)'; rr(g, 30 + k * 154, 232, 140, 70, 10); g.fill(); }
      g.fillStyle = 'rgba(255,255,255,.5)'; g.font = '600 14px JetBrains Mono, monospace'; g.fillText('PAGE ' + String(i + 1).padStart(2, '0'), 400, 300);
    });
    const ps = [...Array(7)].map((_, i) => { const m = new T.Mesh(new T.PlaneGeometry(4.6, 2.875), panelMat(win(i))); m.userData.on = i === 0 ? 1 : 0; logo.add(m); return m; });
    let count = +(document.body.dataset.count || 1); addEventListener('zs:count', e => { count = e.detail; });
    sceneTick = (t, k) => { ps.forEach((m, i) => { const want = i < count ? 1 : 0; m.userData.on += (want - m.userData.on) * k(.86); const o = m.userData.on, c = (count - 1) / 2;
      m.position.set((i - c) * .38 * o, (i - c) * .16 * o + (1 - o) * -2.2, -i * .42); m.rotation.set(0, -.18, 0); m.scale.setScalar(.2 + .8 * o); m.material.opacity = o * sceneA; m.visible = o > .01; }); };
  }

  if (SCENE === 'coins') {
    // a stack of chrome coins: one for every customer you refer (the affiliates slider)
    const face = cvTex(256, 256, (g, w) => { g.fillStyle = '#d8d8dc'; g.fillRect(0, 0, w, w); g.strokeStyle = '#9a9aa2'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
      g.fillStyle = '#7a7a82'; g.font = '800 150px Inter Tight, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', 128, 138); });
    const geo = new T.CylinderGeometry(1.05, 1.05, .17, 64);
    const side = metal({ roughness: .18 }), cap = metal({ map: face, roughness: .3, metalness: .85 });
    const MAX = 24, cs = [...Array(MAX)].map((_, i) => { const m = new T.Mesh(geo, [side, cap, cap]); m.userData = { y: 6, r: Math.random() * 6, dx: (Math.random() - .5) * .14, dz: (Math.random() - .5) * .14 }; logo.add(m); return m; });
    let want = 8, n = 0; const r = document.getElementById('refs'); if (r) { want = Math.max(1, +r.value); r.addEventListener('input', () => { want = +r.value; n = want; }); }
    const drip = setInterval(() => { if (n < want) n++; else clearInterval(drip); }, 260);   // the coins drop in one by one
    sceneTick = (t, k) => { const shown = Math.min(MAX, n), h = .19;
      cs.forEach((m, i) => { const on = i < shown, ty = on ? -1.6 + i * h - (shown - 1) * h * .25 : 6; m.userData.y += (ty - m.userData.y) * k(on ? .84 : .9);
        m.position.set(m.userData.dx, m.userData.y, m.userData.dz); m.rotation.set(.0, m.userData.r + t * .15, 0); m.visible = m.userData.y < 5.5; });
      logo.children.forEach(() => {}); };
    logo.rotation.order = 'YXZ';
  }

  if (SCENE === 'docs') {
    // a fan of document pages that turns as you scroll
    const sheet = i => cvTex(400, 520, (g, w, h) => { g.fillStyle = '#ecebe6'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#111'; g.font = '800 30px Inter Tight, sans-serif'; g.fillText(['Terms', 'Refunds', 'Privacy', 'Copyright', 'Affiliates', 'Disclaimer'][i], 34, 62);
      g.fillStyle = 'rgba(0,0,0,.18)'; for (let k = 0; k < 15; k++) { const lw = (k % 5 === 4 ? .55 : .9) * (w - 68); g.fillRect(34, 96 + k * 25, lw, 7); }
      g.fillStyle = '#111'; g.font = '600 13px JetBrains Mono, monospace'; g.fillText('ZIMAN SITES · ' + String(i + 1).padStart(2, '0'), 34, h - 28); });
    const ds = [...Array(6)].map((_, i) => { const m = new T.Mesh(new T.PlaneGeometry(2.3, 3), new T.MeshBasicMaterial({ map: sheet(i), side: T.DoubleSide, transparent: true, toneMapped: false })); sceneMats.push(m.material); logo.add(m); return m; });
    sceneTick = (t, k, sp) => { const spread = .35 + .3 * Math.sin(t * .4) * (still() ? 0 : 1) + sp * 1.2;
      ds.forEach((m, i) => { const c = i - 2.5; m.position.set(c * .55 * (1 + spread * .3), Math.abs(c) * -.08, -Math.abs(c) * .1 + i * .01); m.rotation.set(0, 0, -c * .1 * (1 + spread)); }); };
  }

  if (SCENE === 'cloud') {
    // the demo sites floating in a slow swirl
    const shots = [...document.querySelectorAll('.show-list li')].map(li => li.dataset.shot);
    const ps = shots.map((sh, i) => { const m = new T.Mesh(new T.PlaneGeometry(2.6, 1.625), panelMat(loadTex(ASSETS + 'shots/' + sh))); logo.add(m); return m; });
    sceneTick = t => { const n = ps.length; ps.forEach((m, i) => { const a = i / n * Math.PI * 2 + t * (still() ? 0 : .12);
      m.position.set(Math.sin(a) * 2.3, Math.sin(a * 2 + i) * .55, Math.cos(a) * 1.4); m.rotation.set(0, a * .35, 0); m.renderOrder = Math.round(m.position.z * 10); }); };
  }

  if (SCENE === 'about') {
    // the founder's photo as a floating card, with three facts orbiting it
    const photo = new T.Mesh(new T.PlaneGeometry(2.4, 3), (() => { const m = new T.MeshBasicMaterial({ map: loadTex(ASSETS + 'ryder-ziman.jpg'), alphaMap: cvTex(240, 300, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; rr(g, 0, 0, w, h, 18); g.fill(); }), transparent: true, side: T.DoubleSide, toneMapped: false }); sceneMats.push(m); return m; })());
    logo.add(photo);
    const chip = (big, small) => cvTex(360, 160, (g, w, h) => { g.fillStyle = 'rgba(18,18,22,.92)'; rr(g, 0, 0, w, h, 30); g.fill(); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 3; rr(g, 2, 2, w - 4, h - 4, 28); g.stroke();
      g.fillStyle = '#fff'; g.font = '800 58px Inter Tight, sans-serif'; g.fillText(big, 26, 84); g.fillStyle = 'rgba(255,255,255,.6)'; g.font = '600 22px Inter Tight, sans-serif'; g.fillText(small, 28, 128); });
    const chips = [['Nov 12', 'Founded, 2026'], ['3', 'Rounds of refinement'], ['$284', 'Packages from']].map(([b, sm2]) => { const m = new T.Mesh(new T.PlaneGeometry(1.8, .8), new T.MeshBasicMaterial({ map: chip(b, sm2), transparent: true, side: T.DoubleSide, toneMapped: false })); sceneMats.push(m.material); logo.add(m); return m; });
    sceneTick = t => { const sp = still() ? 0 : t * .5; photo.rotation.set(0, Math.sin(sp * .6) * .18, 0);
      chips.forEach((m, i) => { const a = sp + i * 2.094; m.position.set(Math.cos(a) * 2.5, -.9 + i * .9, Math.sin(a) * 1.2 + .2); m.rotation.set(0, -logo.rotation.y, 0); m.renderOrder = Math.round(m.position.z * 10) + 20; }); };
  }

  if (SCENE === 'help') {
    // chat bubbles drifting in a loose cluster
    const bub = (txt, light) => cvTex(320, 220, (g, w, h) => { g.fillStyle = light ? '#f2f2f0' : '#1a1a1e'; rr(g, 0, 0, w, h - 30, 44); g.fill();
      g.beginPath(); g.moveTo(light ? 60 : w - 60, h - 31); g.lineTo(light ? 40 : w - 40, h); g.lineTo(light ? 100 : w - 100, h - 31); g.fill();
      g.fillStyle = light ? '#111' : '#fff'; g.font = '800 96px Inter Tight, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, (h - 30) / 2 + 6); });
    const defs = [['?', 1, -1.5, .6, 1.25], ['…', 0, 1.3, .95, 1], ['✓', 1, 1.5, -.85, .9], ['?', 0, -1.2, -.95, .85], ['$', 1, 0, -.1, .75], ['!', 0, -.1, 1.45, .65]];
    const bs = defs.map(([tx, li, x, y, sc]) => { const m = new T.Mesh(new T.PlaneGeometry(1.6 * sc, 1.1 * sc), new T.MeshBasicMaterial({ map: bub(tx, li), transparent: true, side: T.DoubleSide, toneMapped: false })); sceneMats.push(m.material); m.userData = { x, y }; logo.add(m); return m; });
    sceneTick = t => { const s2 = still() ? 0 : 1; bs.forEach((m, i) => { m.position.set(m.userData.x + Math.sin(t * .6 + i) * .12 * s2, m.userData.y + Math.sin(t * .9 + i * 1.7) * .14 * s2, Math.cos(t * .5 + i) * .4 * s2); m.rotation.set(0, Math.sin(t * .4 + i) * .25 * s2, Math.sin(t * .5 + i) * .05 * s2); }); };
  }

  if (SCENE === 'founder') {
    // Ryder's photo at the center; every demo site he built orbits around him (tilted ring), turning with time and the scroll
    const ph = new T.Mesh(new T.PlaneGeometry(2.2, 2.75), (() => { const m = new T.MeshBasicMaterial({ map: loadTex(ASSETS + 'ryder-ziman.jpg'), alphaMap: cvTex(220, 275, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; rr(g, 0, 0, w, h, 16); g.fill(); }), transparent: true, side: T.DoubleSide, toneMapped: false }); sceneMats.push(m); return m; })());
    logo.add(ph);
    const shots = ['joule.jpg?v=21', 'aurel.jpg?v=20', 'synthra.jpg?v=20', 'afterglow.jpg?v=20', 'ember-roast.jpg?v=20', 'deduction.jpg?v=20', 'ironpath.jpg?v=20'];
    const ring = new T.Group(); ring.rotation.set(.32, 0, -.1); logo.add(ring);
    const ps = shots.map(sh => { const m = new T.Mesh(new T.PlaneGeometry(1.5, .94), panelMat(loadTex(ASSETS + 'shots/' + sh))); ring.add(m); return m; });
    sceneTick = (t, k, sp) => { const a0 = (still() ? 0 : t * .22) + sp * 6; ph.rotation.set(0, Math.sin(t * .5) * (still() ? 0 : .12), 0);
      ps.forEach((m, i) => { const a = a0 + i / ps.length * Math.PI * 2; m.position.set(Math.sin(a) * 2.9, 0, Math.cos(a) * 1.7); m.rotation.set(0, a, 0); m.renderOrder = Math.round(Math.cos(a) * 10) + 10; });
      ph.renderOrder = 10; };
  }
  if (SCENE !== 'home') setTimeout(() => done('logo'), 50);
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
  const secs = [...document.querySelectorAll('[data-k]')], show = document.querySelector('.show');
  const narrow = () => innerWidth < 760;
  let Wc = 1, Hc = 1, WV = 1, keys = [];
  const parse = el => { try { const k = JSON.parse(el.dataset.k); if (narrow() && el.dataset.km) Object.assign(k, JSON.parse(el.dataset.km)); return k; } catch (e) { return {}; } };
  const measure = () => {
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
  if (window.ResizeObserver) new ResizeObserver(measureShow).observe(document.querySelector('.show-pin') || document.body);
  const showProg = () => { if (!show) return 0; const r = show.getBoundingClientRect(); return cl(-r.top / Math.max(1, r.height - innerHeight)); };

  let pmx = 0, pmy = 0, mx = 0, my = 0, last = 0, rot = 0;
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
    // the last section: its logo is placed from what is on screen right now (phone browsers change the screen height as
    // their address bar shows and hides, so anything worked out in advance can be off by the bar's height)
    // PHONES: the logo is pinned to the empty slot of whichever section is on screen, read live every frame, so it scrolls
    // with the page like a picture and fades as its section leaves. It never travels across text between sections.
    let phoneA = 1;
    if (narrow()) {
      const vh = window.visualViewport ? visualViewport.height : innerHeight, navB = (document.querySelector('.nav') || { offsetHeight: 0 }).offsetHeight;
      let best = null, bestV = 0;
      for (const el of lslots) { const r = el.getBoundingClientRect(); if (!r.height) continue;
        const v = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, navB)) / Math.min(r.height, vh - navB);
        if (v > bestV) { bestV = v; best = r; } }
      if (best) {
        const top = best.top, h = best.height, wpx = Math.min(best.width * .82, h * .8 * 600 / 335);
        S.X = (best.left + best.width / 2) / Wc * WV - WV / 2; S.Y = (.5 - (top + h / 2) / Hc) * HV; S.Wd = wpx / Hc * HV;
        phoneA = sm(bestV * 1.6); S.lo = 1;
      } else phoneA = 0;
      // the featured panel follows its own slot the same way
      const fs = document.querySelector('.fslot');
      if (fs && fs.offsetHeight) { const f = fs.getBoundingClientRect(), pw = Math.min(f.width * .9, f.height * .88 * 1.6);
        S.fx = (f.left + f.width / 2) / Wc - .5; S.fy = .5 - (f.top + f.height / 2) / Hc; S.fs = pw / Hc * HV / PW; }
    }
    const LK = keys[keys.length - 1], PK = keys[keys.length - 2];
    if (!narrow() && LK && PK && LK.k.slotEl) {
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
    const ls = S.Wd / 6 * mix(.6, 1, intro);                              // the extruded logo is 6 units wide at scale 1
    // past the last section's resting point (the footer coming into view) the logo scrolls up with the page, so it stays clear of the text
    const past = 0;
    logo.position.set(S.X, S.Y + past + (still() ? 0 : Math.sin(t * .9) * .08 * ls), 0); logo.scale.setScalar(ls);
    logo.rotation.set(S.lrx + my * .35, S.lry + mx * .6 + (still() ? 0 : Math.sin(t * .5) * .12) + (1 - intro) * -1.2, S.lrz);
    const lo = S.lo * phoneA * cl(1 - Math.max(S.ring, S.feat) * 2.2);   // never in the same frame as the demo panels
    logo.visible = lo > .02; chrome.opacity = lo; chrome.transparent = lo < .99;
    sceneA = lo; sceneMats.forEach(m => { m.transparent = true; if (SCENE !== 'pages') m.opacity = lo; });
    { const sp = Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); sceneTick(t, k, sp); }
    // showroom ring: turns with the scroll so each demo comes to the front in turn
    showP = showProg(); const target = showP * (N - 1);
    rot += (target - rot) * (reduce ? 1 : k(.88));
    const rs = showFit ? showFit.w / (PW * 1.08) : Math.min(1.45, WV / (narrow() ? 5 : 7.4)), open = S.ring;
    ring.visible = open > .01 || S.feat > .01;
    ring.position.set(0, (showFit ? showFit.y : 0) + mix(-HV, 0, sm(open)) * (1 - S.feat), -RAD * rs);
    ring.scale.setScalar(rs);
    panels.forEach((p, i) => {
      let a = (i - rot) / N * Math.PI * 2; a = Math.atan2(Math.sin(a), Math.cos(a));
      const front = Math.max(0, 1 - Math.abs(a) / (Math.PI * 2 / N));
      p.hold.rotation.set(0, a, 0); p.hold.position.set(0, 0, 0);
      p.mesh.position.set(0, (1 - front) * -.15, RAD);
      p.mesh.rotation.set(0, 0, 0); p.mesh.scale.setScalar(1 + front * .08);
      let op = cl(1 - Math.abs(a) / 2.2) * open;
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
