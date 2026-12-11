// Ziman Sites home page v3 DRAFT (Dec 2): dark navy. ONE fixed 3D layer of blocks carries the whole page.
//   Top: the ZS logo is built out of hundreds of blocks that fly in and snap into place, breathe like water, and catch a
//   light that sweeps across them. Tap it: the blocks under your finger burst toward you and spring back.
//   Scroll: the ZS breaks apart and the blocks become a blank browser window (a blank page); further on, more blocks fly
//   in and build a website inside it. Then they drift away as dust behind the work and the pricing, and come back
//   together as the ZS above "Let's build yours". Nothing follows the mouse.
//   Where each shape sits comes from an empty slot in the page (.zh-logo-slot, .zh-win-slot, .zh-end-slot), so it fits
//   every screen. Phones get fewer, bigger blocks; "reduce motion" keeps everything still; no WebGL shows the flat logo.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t;
  root.classList.toggle('zh-fine', FINE);
  // this page is always dark (the settings' white theme is for the other pages)
  const dark = () => { if (root.classList.contains('light')) root.classList.remove('light'); };
  new MutationObserver(dark).observe(root, { attributes: true, attributeFilter: ['class'] }); dark();

  // ---------- the hero's last word changes ----------
  const rs = $$('.zh-rot > span'); let ri = 0;
  if (rs.length > 1 && !reduce) setInterval(() => { const a = rs[ri]; ri = (ri + 1) % rs.length; const b = rs[ri];
    a.className = 'out'; b.className = ''; setTimeout(() => { a.className = 'pre'; }, 760); }, 2700);

  // ---------- the story text and the row of demos follow the scroll ----------
  const story = $('.zh-story'), work = $('.zh-work'), track = $('.zh-track'), wbar = $('.zh-wbar i');
  let workOver = 0, lastQ = '', lastTx = '', stops = [0];
  const restAt = p => { const n = stops.length - 1; if (n < 1) return p * workOver; const f = Math.min(n - 1e-9, p * n), i = Math.floor(f), t = f - i;
    const e = t < .28 ? 0 : t > .72 ? 1 : (u => u * u * (3 - 2 * u))((t - .28) / .44); return stops[i] + (stops[i + 1] - stops[i]) * e; };
  const wpin = $('.zh-wpin'), RUN = FINE ? 1 : 1.3;   // phones scroll a little further per card
  const measureWork = () => {
    if (!work || !track) return;
    if (!FINE) { work.style.height = ''; return; }   // phones: the row is a native swipe (Ryder, Dec 2: the scripted row lagged)
    // short windows: shrink the cards until the whole row, words and "Open live demo" included, fits the pinned screen (Ryder, Dec 9)
    if (wpin) { track.style.removeProperty('--ch'); work.classList.remove('zh-tight');
      const over = () => Math.max(...[...track.querySelectorAll('.zh-card')].map(c => c.getBoundingClientRect().bottom)) - wpin.getBoundingClientRect().bottom + 8;
      const fit = min => { for (let i = 0; i < 10; i++) { const o = over(); if (o <= 0) return true;
        const ch = parseFloat(getComputedStyle(track.querySelector('.zh-shot')).height); if (ch <= min) return false;
        track.style.setProperty('--ch', Math.max(min, ch - 2 * o - 1) + 'px'); } return over() <= 0; };   // the row is centred: shrinking by o only gains o/2
      if (!fit(190)) { work.classList.add('zh-tight'); track.style.removeProperty('--ch'); fit(120); } }   // very short windows: the one-line description steps aside first
    const last = track.lastElementChild, pad = parseFloat(getComputedStyle(track).paddingLeft) || 22;
    workOver = Math.max(0, last.offsetLeft + last.offsetWidth + pad - innerWidth);
    // the row rests with one whole card in view, so no words sit cut off at the screen's edge (Ryder, Dec 9)
    stops = [0]; [...track.children].forEach(c => { const s = Math.min(workOver, Math.max(0, c.offsetLeft + c.offsetWidth / 2 - innerWidth / 2));
      if (s - stops[stops.length - 1] > 40) stops.push(s); });
    if (workOver - stops[stops.length - 1] > 40) stops.push(workOver); else stops[stops.length - 1] = workOver;
    const ph = wpin ? wpin.offsetHeight : innerHeight;   // the pinned screen is 100svh: it stays put while a phone's address bar slides
    work.style.height = Math.round(ph + workOver * RUN + ph * .15) + 'px';
  };
  const ui = () => {
    const vh = innerHeight;
    if (story) { const r = story.getBoundingClientRect(), q = clamp(-r.top / Math.max(1, r.height - vh));
      story.classList.toggle('b', q > .46); const qs = q.toFixed(3); if (qs !== lastQ) { lastQ = qs; story.style.setProperty('--q', qs); } }
    if (work && track && FINE) {
      const r = work.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, workOver * RUN));
      const tx = (-p * workOver).toFixed(1); if (tx !== lastTx) { lastTx = tx; track.style.transform = `translate3d(${tx}px,0,0)`; if (wbar) wbar.style.transform = `scaleX(${p.toFixed(3)})`; }
    }
  };
  if (!FINE && track && wbar) { const bar = () => { const m = track.scrollWidth - track.clientWidth; wbar.style.transform = `scaleX(${m > 0 ? Math.min(1, track.scrollLeft / m).toFixed(3) : 0})`; };
    track.addEventListener('scroll', bar, { passive: true }); bar(); }
  // a card's words only show while the whole card is on screen: no words cut off at the edge (Ryder, Dec 9)
  const metas = track ? [...track.querySelectorAll('.zh-meta')] : [];
  const edge = () => { const W = innerWidth; metas.forEach(m => { const r = m.getBoundingClientRect(); m.classList.toggle('zh-cut', r.left < -2 || r.right > W + 2); }); };
  if (track) track.addEventListener('scroll', () => requestAnimationFrame(edge), { passive: true });
  addEventListener('resize', () => requestAnimationFrame(edge));
  let uq = 0; addEventListener('scroll', () => { if (!uq) uq = requestAnimationFrame(() => { uq = 0; ui(); edge(); }); }, { passive: true });
  const more = $('.zh-more'), mn = $('.zh-n');
  if (more && mn) {
    let ct = 0;
    const fan = on => { if (more.classList.contains('open') === on) return; more.classList.toggle('open', on); clearInterval(ct);
      if (on && !reduce) { let n = 1; mn.textContent = n; ct = setInterval(() => { mn.textContent = ++n; if (n >= 21) clearInterval(ct); }, 30); } else mn.textContent = 21; };
    if (FINE) { const card = more.closest('.zh-card'); card.addEventListener('mouseenter', () => fan(true)); card.addEventListener('mouseleave', () => fan(false)); }
    else new IntersectionObserver(es => es.forEach(e => fan(e.intersectionRatio > .6)), { threshold: [0, .6, 1] }).observe(more);
  }
  // the demo pictures load and decode soon after the page has loaded, never in the middle of the row's scroll (Ryder, Dec 2: the row lagged on phones)
  addEventListener('load', () => setTimeout(() => $$('.zh-work img').forEach(im => { im.loading = 'eager'; if (im.decode) im.decode().catch(() => {}); }), 700));
  // the chip above the headline says how to play with the ZS (Ryder, Dec 3: the old hint at the bottom of the hero was cut off)
  const hint = $('.zh-chip span'); if (hint && FINE) hint.textContent = 'Hover over the ZS';
  const relayout = () => { measureWork(); ui(); edge(); };
  addEventListener('resize', relayout); addEventListener('load', relayout); addEventListener('zs:remeasure', relayout);
  document.fonts && document.fonts.ready.then(relayout); relayout();

  // ---------- the 3D ----------
  const report = () => dispatchEvent(new CustomEvent('zs:progress', { detail: 1 }));   // tells the page's loader we are ready
  const T = window.THREE, cv = $('.zh-gl');
  let R = null;
  // phones get their own home without 3D (Dec 4, zs-home-m.js): no WebGL is started there at all
  const PHONE = matchMedia('(max-width:760px)').matches;
  if (T && cv && !PHONE) try { R = new T.WebGLRenderer({ canvas: cv, antialias: FINE && (devicePixelRatio || 1) < 1.5, alpha: true, powerPreference: 'high-performance' }); } catch (e) { R = null; }
  const pathEl = $('.zh-fallback path');
  if (!R || !pathEl || !window.Path2D) { root.classList.add('zh-no3d'); addEventListener('DOMContentLoaded', () => setTimeout(report, 0)); return; }

  // Dec 11 (Ryder: "the whole site is still so laggy"): a computer that can't keep up draws at fewer pixels. While the
  // scene runs, if 40% or more of the last 40 frames took longer than 21 ms it steps down (1.25 > 1 > .8 pixels per CSS
  // pixel); still slow at the last step, the page goes light (html.zs-lite: no glass blur behind the cards, which the
  // browser redraws every frame over the moving 3D). Both are remembered on this device
  const QD = [FINE ? 1.25 : 1.2, 1, .8];
  let qL = 0, qN = 0, qBad = 0, qPrev = 0, qFrom = performance.now() + 2500;
  try { qL = Math.min(QD.length - 1, Math.max(0, +localStorage.getItem('zs-q3d-home') || 0)); } catch (e) {}
  const qTick = now => {
    const d = now - qPrev; qPrev = now;
    if (now < qFrom || d > 250) { qN = qBad = 0; return; }
    qN++; if (d > 21) qBad++;
    if (qN < 40) return;
    const slow = qBad >= qN * .4; qN = qBad = 0; if (!slow) return;
    qFrom = now + 500;
    if (qL < QD.length - 1) { qL++; R.setPixelRatio(Math.min(devicePixelRatio || 1, QD[qL])); measure(); try { localStorage.setItem('zs-q3d-home', String(qL)); } catch (e) {} }
    else if (!root.classList.contains('zs-lite')) { root.classList.add('zs-lite'); try { localStorage.setItem('zs-lite', '1'); } catch (e) {} }
  };
  R.setPixelRatio(Math.min(devicePixelRatio || 1, QD[qL]));   // Dec 9: lighter on retina Macs (hover lag)   // phones: 1.3x is sharp enough and far lighter (Ryder, Dec 2: laggy on phone)
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12;
  const scene = new T.Scene(), FOV = 32, CAMZ = 24, TANF = Math.tan(FOV / 2 * Math.PI / 180);
  const cam = new T.PerspectiveCamera(FOV, 1, .1, 140); cam.position.set(0, 0, CAMZ);
  scene.add(new T.HemisphereLight(0x9aa8d6, 0x02040e, .55));
  const key = new T.DirectionalLight(0xffffff, 1.55); key.position.set(9, 13, 6); scene.add(key);
  const rimA = new T.PointLight(0x3a5fe0, 1.7, 44, 1.5); rimA.position.set(-12, 3, 6); scene.add(rimA);
  const rimB = new T.PointLight(0x1a3090, 1.6, 44, 1.5); rimB.position.set(12, -5, 5); scene.add(rimB);
  const sweep = new T.PointLight(0xd6e2ff, 2.4, 15, 1.7); sweep.position.set(0, 1, 6); scene.add(sweep);

  // ---------- the logo, as a grid of blocks (from the real outline) ----------
  const LW = 12, COLS = FINE ? 70 : 44, LAYERS = FINE ? 3 : 2;
  const logo = (() => {
    const k = 2, c = document.createElement('canvas'); c.width = 600 * k; c.height = 335 * k;
    const g = c.getContext('2d'); g.scale(k, k); g.fill(new Path2D(pathEl.getAttribute('d')));
    const px = g.getImageData(0, 0, c.width, c.height).data, cs = 600 / COLS, rows = Math.floor(335 / cs), y0 = (335 - rows * cs) / 2, out = [];
    for (let r = 0; r < rows; r++) for (let q = 0; q < COLS; q++) { let n = 0;
      for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const x = ((q + (a + .5) / 3) * cs * k) | 0, y = ((y0 + (r + (b + .5) / 3) * cs) * k) | 0; if (px[(y * c.width + x) * 4 + 3] > 120) n++; }
      if (n >= 5) out.push([q, r]); }
    return { cells: out, u: cs / 600 * LW, rows, cols: COLS };
  })();
  const U = logo.u, LH = logo.rows * U, N = logo.cells.length * LAYERS;

  // ---------- the browser window: frame and toolbar (the blank page), then the site that gets built inside it ----------
  const WC = FINE ? 64 : 38, WR = Math.round(WC * .6), WW = WC * U, WH = WR * U, TB = FINE ? 3 : 2;   // toolbar rows under the top edge
  // [x0, y0, x1, y1, type] as shares of the page area under the toolbar
  const RECTS = [[.04, .06, .13, .12, 'nlogo'], [.6, .08, .65, .1, 'nlink'], [.68, .08, .73, .1, 'nlink'], [.76, .08, .81, .1, 'nlink'], [.85, .05, .96, .13, 'nbtn'],
    [.04, .22, .5, .3, 'head'], [.04, .33, .42, .41, 'head'], [.04, .47, .46, .5, 'sub'], [.04, .54, .36, .57, 'sub'], [.04, .63, .2, .71, 'btn'],
    [.55, .2, .96, .72, 'img'], [.04, .79, .32, .88, 'card'], [.36, .79, .64, .88, 'card'], [.68, .79, .96, .88, 'card'],
    [.04, .91, .24, .94, 'ctext'], [.36, .91, .56, .94, 'ctext'], [.68, .91, .88, .94, 'ctext']];
  const frameCells = [], siteCells = [];
  { const IW = WC - 2, IH = WR - 2 - TB, grid = new Map();
    for (let r = 0; r < WR; r++) for (let q = 0; q < WC; q++) {
      if (q === 0 || q === WC - 1 || r === 0 || r === WR - 1) frameCells.push([q, r, 'frame']);
      else if (r <= TB) { const mid = r === Math.ceil(TB / 2);
        frameCells.push([q, r, mid && (q === 2 || q === 4 || q === 6) ? 'dot' : mid && q >= Math.round(WC * .2) && q <= Math.round(WC * .62) ? 'addr' : 'bar']); } }
    RECTS.forEach(([x0, y0, x1, y1, t]) => { const q0 = Math.round(x0 * IW), q1 = Math.max(q0 + 1, Math.round(x1 * IW)), r0 = Math.round(y0 * IH), r1 = Math.max(r0 + 1, Math.round(y1 * IH));
      for (let r = r0; r < r1; r++) for (let q = q0; q < q1; q++) grid.set((r + 1 + TB) * WC + q + 1, [q + 1, r + 1 + TB, t]); });
    grid.forEach(v => siteCells.push(v)); }

  // ---------- colors (sRGB, made linear for the renderer) ----------
  const col = h => new T.Color(h).convertSRGBToLinear();
  const P = { frame: col('#9db2f2'), bar: col('#1f3690'), dot: col('#f2f5ff'), addr: col('#3a59c4'), head: col('#eef3ff'), sub: col('#6f86c8'), btn: col('#5d84ff'),
    img0: col('#1a3184'), img1: col('#4b74f0'), sun: col('#dfe8ff'), card: col('#243f9e'), ctext: col('#9fb2e6'), nlogo: col('#eef3ff'), nlink: col('#8ea3dc'), nbtn: col('#5d84ff'),
    spark: col('#eef3ff'), glint: col('#c4d3ff'), logo: ['#17266a', '#1b2c78', '#203384', '#13205a', '#263c92'].map(col), dust: ['#0d1940', '#122352', '#0a1433', '#1a3170', '#7f97e0'].map(col) };

  // ---------- every block knows where it is in each scene ----------
  const rnd = (() => { let s = 1234567; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const LP = new Float32Array(N * 3), LC = new Float32Array(N * 3),   // logo: local position, color
    WP = new Float32Array(N * 3), WCo = new Float32Array(N * 3), WIN = new Int8Array(N),   // window (blank page): 1 = part of it
    BP = new Float32Array(N * 3), BC = new Float32Array(N * 3), BLT = new Int8Array(N),    // the built site: 1 = part of it
    DN = new Float32Array(N * 3), DC = new Float32Array(N * 3), DS = new Float32Array(N), DV = new Uint8Array(N),   // dust: x, y as shares of the view, depth; color; size
    DLY = new Float32Array(N * 4), SW = new Float32Array(N * 3), TU = new Float32Array(N * 3), DR = new Float32Array(N * 3),
    OFF = new Float32Array(N * 3), VEL = new Float32Array(N * 3), GLO = new Float32Array(N), CUR = new Float32Array(N * 3);
  const xs = [];
  logo.cells.forEach(([q, r], ci) => { for (let l = 0; l < LAYERS; l++) { const i = ci * LAYERS + l;
    LP[i * 3] = (q + .5) * U - LW / 2; LP[i * 3 + 1] = LH / 2 - (r + .5) * U; LP[i * 3 + 2] = (l - (LAYERS - 1) / 2) * U;
    const c = rnd() < .045 && l === LAYERS - 1 ? P.glint : P.logo[(rnd() * P.logo.length) | 0], lift = l === LAYERS - 1 ? 1.08 : .85;
    LC[i * 3] = c.r * lift; LC[i * 3 + 1] = c.g * lift; LC[i * 3 + 2] = c.b * lift; xs.push([i, (q + rnd() * 6) / COLS]); } });
  for (let i = 0; i < N; i++) {
    DN[i * 3] = (rnd() * 2 - 1) * 1.15; DN[i * 3 + 1] = (rnd() * 2 - 1) * 1.15; DN[i * 3 + 2] = -22 + rnd() * 19; DV[i] = rnd() < (FINE ? .26 : .34) ? 1 : 0;
    const c = P.dust[rnd() < .03 ? 4 : (rnd() * 4) | 0]; DC[i * 3] = c.r; DC[i * 3 + 1] = c.g; DC[i * 3 + 2] = c.b; DS[i] = .04 + rnd() * .1;
    for (let k = 0; k < 4; k++) DLY[i * 4 + k] = rnd();
    const a = rnd() * 6.283, b = rnd() * 2 - 1, m = Math.sqrt(1 - b * b); SW[i * 3] = Math.cos(a) * m * 1.25; SW[i * 3 + 1] = b; SW[i * 3 + 2] = .15 + Math.abs(Math.sin(a) * m) * .45;
    TU[i * 3] = (rnd() * 2 - 1) * 3; TU[i * 3 + 1] = (rnd() * 2 - 1) * 3; TU[i * 3 + 2] = (rnd() * 2 - 1) * 2.4;
    DR[i * 3] = rnd() * 6.3; DR[i * 3 + 1] = rnd() * 6.3; DR[i * 3 + 2] = (rnd() * 2 - 1) * .5; }
  // the build sweeps left to right: delays follow each block's place in the logo
  xs.forEach(([i, x]) => { DLY[i * 4] = clamp(x * .85 + DLY[i * 4] * .15); DLY[i * 4 + 1] = clamp(x * .55 + DLY[i * 4 + 1] * .45); });
  const setW = (arr, ca, i, q, r, z, c) => { arr[i * 3] = (q + .5) * U - WW / 2; arr[i * 3 + 1] = WH / 2 - (r + .5) * U; arr[i * 3 + 2] = z; ca[i * 3] = c.r; ca[i * 3 + 1] = c.g; ca[i * 3 + 2] = c.b; };
  const siteColor = (q, r, t) => { if (t !== 'img') return P[t];
    const fx = (q - Math.round(.55 * (WC - 2))) / Math.max(1, Math.round(.41 * (WC - 2))), c = P.img0.clone().lerp(P.img1, clamp(fx));
    const sx = q / WC - .83, sy = (r / WR - .4) * (WR / WC); return sx * sx + sy * sy < .0042 ? P.sun : c; };
  { // the window frame takes an even spread of blocks from across the logo (left ones go left); the site's blocks come in from the dust
    const order = xs.slice().sort((a, b) => a[1] - b[1]).map(v => v[0]);
    const fr = frameCells.map(c => [c, (c[0] + rnd() * 3) / WC]).sort((a, b) => a[1] - b[1]).map(v => v[0]);
    const fl = FINE ? 2 : 1, need = Math.min(order.length, fr.length * fl), step = order.length / need, used = new Set();
    for (let k = 0; k < need; k++) { const i = order[Math.floor(k * step)], c = fr[Math.floor(k / fl)], z = fl === 2 ? (k % 2 ? -.5 : .5) * U : 0;
      used.add(i); WIN[i] = 1; BLT[i] = 1; setW(WP, WCo, i, c[0], c[1], z, P[c[2]]); setW(BP, BC, i, c[0], c[1], z, P[c[2]]); }
    const free = order.filter(i => !used.has(i)).sort(() => rnd() - .5);
    siteCells.slice(0, free.length).forEach((c, k) => { const i = free[k]; BLT[i] = 1; setW(BP, BC, i, c[0], c[1], -.35 * U, siteColor(c[0], c[1], c[2])); }); }

  // ---------- the blocks ----------
  const geo = new T.BoxGeometry(1, 1, 1), mat = new T.MeshStandardMaterial({ color: 0xffffff, roughness: .34, metalness: .28 });
  const mesh = new T.InstancedMesh(geo, mat, N); mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.instanceColor = new T.InstancedBufferAttribute(new Float32Array(N * 3), 3); mesh.instanceColor.setUsage(T.DynamicDrawUsage);
  mesh.frustumCulled = false; scene.add(mesh);
  // fine glowing dust in the air
  const NP = FINE ? 700 : 320, pp = new Float32Array(NP * 3);
  for (let i = 0; i < NP; i++) { pp[i * 3] = (rnd() * 2 - 1) * 26; pp[i * 3 + 1] = (rnd() * 2 - 1) * 16; pp[i * 3 + 2] = -18 + rnd() * 26; }
  const pgeo = new T.BufferGeometry(); pgeo.setAttribute('position', new T.BufferAttribute(pp, 3));
  const motes = new T.Points(pgeo, new T.PointsMaterial({ color: 0x8fa8ff, size: .055, transparent: true, opacity: .55, depthWrite: false, blending: T.AdditiveBlending }));
  scene.add(motes);

  // ---------- sizes, and where each shape goes on the page ----------
  const slots = { L: $('.zh-logo-slot'), W: $('.zh-win-slot'), E: $('.zh-end-slot') };
  let CW = 0, CH = 0, WPP = 1, halfH0 = 1, M = {};
  const docTop = el => el.getBoundingClientRect().top + scrollY;
  const measure = () => {
    CW = innerWidth; CH = cv.clientHeight || innerHeight;
    R.setSize(CW, CH, false); cam.aspect = CW / CH; cam.updateProjectionMatrix();
    halfH0 = CAMZ * Math.tan(FOV / 2 * Math.PI / 180); WPP = halfH0 * 2 / CH;   // world units per pixel at the logo's depth
    const vh = innerHeight, maxS = Math.max(0, document.documentElement.scrollHeight - vh);
    const box = el => { const r = el.getBoundingClientRect(); return { w: r.width, h: r.height, cx: r.left + r.width / 2, top: r.top + scrollY, cyIn: 0 }; };
    const L = box(slots.L), E = box(slots.E), W = box(slots.W);
    const pin = $('.zh-pin'), sTop = docTop(story), sLen = Math.max(1, story.offsetHeight - vh);
    W.off = slots.W.getBoundingClientRect().top - pin.getBoundingClientRect().top;      // the window's place inside the pinned screen
    const fit = (b, w, h, m) => Math.max(.1, Math.min(b.w * m / w, b.h * m / h)) * WPP;
    M = { vh, maxS, sTop, sLen, L, E, W,
      sL: fit(L, LW, LH, FINE ? .92 : .86), sE: fit(E, LW, LH, .9), sW: fit(W, WW, WH, FINE ? .9 : .94),
      eAnchor: Math.min(maxS, E.top + E.h / 2 - vh * .44) };
  };
  // a shape's centre on screen at scroll position y (pixels from the top of the canvas)
  const cyL = y => M.L.top + M.L.h / 2 - y, cyE = y => M.E.top + M.E.h / 2 - y;
  const cyW = y => { const pinTop = y < M.sTop ? M.sTop - y : y > M.sTop + M.sLen ? M.sTop + M.sLen - y : 0; return pinTop + M.W.off + M.W.h / 2; };

  // ---------- tap the ZS: the blocks under your finger burst toward you and spring back ----------
  const ray = new T.Raycaster(), plane = new T.Plane(new T.Vector3(0, 0, 1), 0), hit = new T.Vector3(), ndc = new T.Vector2();
  let lastTapT = 0;
  const tap = e => {
    if (reduce || e.button > 0 || (e.target.closest && e.target.closest('a,button,input,textarea,select,label,.stp,.setp,.drawer,.nav'))) return;
    if (!e.target.closest || !e.target.closest('.zh-hero,.zh-end')) return;
    const r = cv.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, cam); if (!ray.ray.intersectPlane(plane, hit)) return;
    const RAD = (FINE ? 1.7 : 2.1) * Math.max(.6, sNow / .9);
    for (let i = 0; i < N; i++) { const dx = CUR[i * 3] - hit.x, dy = CUR[i * 3 + 1] - hit.y, d = Math.hypot(dx, dy); if (d > RAD) continue;
      const f = 1 - d / RAD, inv = 1 / Math.max(.001, d);
      VEL[i * 3] += dx * inv * f * 9 + (rnd() - .5) * 2.5; VEL[i * 3 + 1] += dy * inv * f * 9 + (rnd() - .5) * 2.5; VEL[i * 3 + 2] += f * (10 + rnd() * 5);
      GLO[i] = Math.max(GLO[i], f); }
    lastTapT = performance.now();
  };
  addEventListener('pointerdown', tap, { passive: true });
  let hvX = 0, hvY = 0, hvNew = false; const hvPrev = new T.Vector3(), hvMove = new T.Vector3(); let hvHas = false;
  if (FINE && !reduce) addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return;
    if (!e.target.closest || !e.target.closest('.zh-hero,.zh-end')) { hvHas = false; return; }
    hvX = e.clientX; hvY = e.clientY; hvNew = true; }, { passive: true });
  const hover = () => {   // once a frame: push the blocks near the pointer away from it and toward you, more for a faster move
    if (!hvNew) return; hvNew = false;
    const r = cv.getBoundingClientRect(); ndc.set((hvX - r.left) / r.width * 2 - 1, -((hvY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, cam); if (!ray.ray.intersectPlane(plane, hit)) return;
    if (!hvHas) { hvPrev.copy(hit); hvHas = true; return; }
    hvMove.subVectors(hit, hvPrev); const mv = hvMove.length(); hvPrev.copy(hit); if (mv < .002) return;
    const RAD = 1.2 * Math.max(.6, sNow / .9), pw = clamp(mv * 2.4, .22, 1.3), mx = hvMove.x / mv, my = hvMove.y / mv;
    for (let i = 0; i < N; i++) { const dx = CUR[i * 3] - hit.x, dy = CUR[i * 3 + 1] - hit.y, d = Math.hypot(dx, dy); if (d > RAD) continue;
      const f = (1 - d / RAD) * pw, inv = 1 / Math.max(.001, d);
      VEL[i * 3] += (dx * inv * 4.5 + mx * 3) * f; VEL[i * 3 + 1] += (dy * inv * 4.5 + my * 3) * f; VEL[i * 3 + 2] += f * (6 + rnd() * 3);
      GLO[i] = Math.max(GLO[i], f * .8); }
  };

  // ---------- the scenes in order down the page ----------
  // each frame every block sits between two scenes (A to B) at its own point of the change (staggered), so they move as a swarm
  const eIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const eBack = t => { const c1 = 1.25, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
  let intro = reduce ? 1 : 0, introT0 = 0, introOn = false, t = 0, last = 0, sy = scrollY, sNow = 1, first = true, running = false;
  const startIntro = () => { if (introOn) return; introOn = true; introT0 = performance.now() + 120; };
  addEventListener('zs:shown', startIntro);
  if (!root.classList.contains('loading')) setTimeout(startIntro, 250);
  const q = new T.Quaternion(), eu = new T.Euler(), m4 = new T.Matrix4(), vp = new T.Vector3(), vs = new T.Vector3();
  const st = { L: {}, W: {}, E: {} };
  const place = (o, x, cy, s, rx, ry) => { o.x = x; o.y = (CH / 2 - cy) * WPP; o.s = s; o.rx = rx; o.ry = ry; o.cx = Math.cos(rx); o.sx = Math.sin(rx); o.cy = Math.cos(ry); o.sy = Math.sin(ry); };
  const out = [0, 0, 0];
  const tf = (o, A, i, wave) => {   // local position -> world, through scene o's turn and size
    const x = A[i * 3], y = A[i * 3 + 1], z = A[i * 3 + 2] + wave;
    const y1 = y * o.cx - z * o.sx, z1 = y * o.sx + z * o.cx, x2 = x * o.cy + z1 * o.sy, z2 = -x * o.sy + z1 * o.cy;
    out[0] = o.x + x2 * o.s; out[1] = o.y + y1 * o.s; out[2] = z2 * o.s; return out; };
  const dustAt = i => {
    const z = DN[i * 3 + 2], hh = (CAMZ - z) * TANF, hw = hh * CW / CH;
    const ph = DLY[i * 4] * 6.283, sp = .12 + DLY[i * 4 + 3] * .14;
    const y = DN[i * 3 + 1] + (reduce ? 0 : Math.sin(t * sp + ph) * .045) + sy / Math.max(1, M.vh) * .012 * (1 + (z + 22) / 19);
    const x = DN[i * 3] + (reduce ? 0 : Math.sin(t * sp * .8 + ph * 1.7) * .03);
    out[0] = x * hw; out[1] = y * hh; out[2] = z; return out; };
  const segs = y => {   // which change is happening at scroll y, and how far along
    const vh = M.vh, a1 = vh * .1, b1 = Math.max(a1 + 1, M.sTop), a2 = M.sTop + M.sLen * .3, b2 = M.sTop + M.sLen * .62,
      a3 = M.sTop + M.sLen + vh * .02, b3 = a3 + vh * .7, b4 = Math.max(b3 + 2, M.eAnchor), a4 = Math.max(b3 + 1, b4 - vh * .95);
    if (y >= a4) return ['D', 'E', clamp((y - a4) / (b4 - a4)), 3];
    if (y >= a3) return ['B', 'D', clamp((y - a3) / (b3 - a3)), 2];
    if (y >= a2) return ['W', 'B', clamp((y - a2) / (b2 - a2)), 1];
    return ['L', 'W', clamp((y - a1) / (b1 - a1)), 0];
  };
  const posOf = (k, i, o3) => {   // where block i sits in scene k (world), and its color and size
    if (k === 'L' || k === 'E') { const o = st[k], w = reduce ? 0 : .3 * U * Math.sin(t * 1.7 + LP[i * 3] * .9 + LP[i * 3 + 1] * .6); tf(o, LP, i, w);
      o3.c = LC; o3.s = U * o.s * .86; o3.rx = o.rx; o3.ry = o.ry; o3.rz = 0; return; }
    if ((k === 'W' && WIN[i]) || (k === 'B' && BLT[i])) { const o = st.W; tf(o, k === 'W' ? WP : BP, i, 0); o3.c = k === 'W' ? WCo : BC; o3.s = U * o.s * .86; o3.rx = o.rx; o3.ry = o.ry; o3.rz = 0; return; }
    dustAt(i); o3.c = DC; o3.s = DV[i] ? DS[i] : .0001; o3.rx = DR[i * 3] + t * DR[i * 3 + 2]; o3.ry = DR[i * 3 + 1] + t * DR[i * 3 + 2] * .7; o3.rz = 0;
  };
  const A = { p: [0, 0, 0] }, B = { p: [0, 0, 0] };
  // blocks that are hidden dust in both scenes (and untouched) stay hidden: written once, then skipped (most of them, below the hero)
  const QUIET = new Uint8Array(N), dustK = (k, i) => k === 'D' || (k === 'W' && !WIN[i]) || (k === 'B' && !BLT[i]);
  const frame = now => {
    running = false;
    const dt = Math.min(.05, last ? (now - last) / 1000 : .016); last = now; if (!reduce) t += dt;
    sy = scrollY;
    if (introOn) intro = clamp((now - introT0) / 2600);
    // the shapes' places: the logo rides up with the hero, the window holds still while its screen is pinned
    const swayY = reduce ? -.12 : Math.sin(t * .32) * (FINE ? .26 : .12), swayX = reduce ? .14 : .14 + Math.sin(t * .23) * .04;
    place(st.L, (M.L.cx - CW / 2) * WPP, cyL(sy), M.sL, swayX, swayY);
    place(st.E, (M.E.cx - CW / 2) * WPP, cyE(sy), M.sE, swayX * .8, swayY * .8 + .1);
    place(st.W, (M.W.cx - CW / 2) * WPP, cyW(sy), M.sW, FINE ? .1 : .06, (FINE ? -.36 : -.18) + (reduce ? 0 : Math.sin(t * .4) * .05));
    sNow = st.L.s;
    hover();
    let [ka, kb, g, si] = segs(sy);
    const inIntro = intro < 1 && si === 0 && g < .02;
    if (inIntro) { ka = 'D'; kb = 'L'; g = intro; si = -1; }
    // the light that sweeps across
    sweep.position.set(Math.sin(t * .45) * 10, 1.5 + Math.sin(t * .31) * 2, 6);
    motes.rotation.y = t * .01; motes.position.y = (t * .05) % 4 - sy / Math.max(1, M.vh) * .6;
    const arr = mesh.instanceMatrix.array, carr = mesh.instanceColor.array, k = 1 - Math.exp(-dt * 7);
    for (let i = 0; i < N; i++) {
      if (!DV[i] && !GLO[i] && dustK(ka, i) && dustK(kb, i) && !(OFF[i * 3] || OFF[i * 3 + 1] || OFF[i * 3 + 2] || VEL[i * 3] || VEL[i * 3 + 1] || VEL[i * 3 + 2])) { if (QUIET[i]) continue; QUIET[i] = 1; } else QUIET[i] = 0;
      posOf(ka, i, A); const ax = out[0], ay = out[1], az = out[2];
      posOf(kb, i, B); const bx = out[0], by = out[1], bz = out[2];
      // this block's own point of the change (they don't all move at once)
      const d = si < 0 ? DLY[i * 4] : DLY[i * 4 + Math.min(3, si + 1)], spread = si < 0 ? .5 : .42;
      let e = reduce ? (g > .5 ? 1 : 0) : clamp((g - d * spread) / (1 - spread));
      const moving = !(ax === bx && ay === by && az === bz && A.s === B.s);
      e = si < 0 ? eBack(e) : eIO(e);
      const arc = moving && !reduce ? Math.sin(Math.PI * clamp(e)) : 0, sw = (si < 0 ? 3.2 : 2.4) * arc;
      // the spring that pulls tapped blocks back home
      if (OFF[i * 3] || OFF[i * 3 + 1] || OFF[i * 3 + 2] || VEL[i * 3] || VEL[i * 3 + 1] || VEL[i * 3 + 2]) {
        for (let c = 0; c < 3; c++) { const j = i * 3 + c; VEL[j] += (-30 * OFF[j] - 5.4 * VEL[j]) * dt; VEL[j] = clamp(VEL[j], -22, 22); OFF[j] = clamp(OFF[j] + VEL[j] * dt, -2.4, 2.4);
          if (Math.abs(OFF[j]) < .0004 && Math.abs(VEL[j]) < .004) { OFF[j] = 0; VEL[j] = 0; } } }
      const x = mix(ax, bx, e) + SW[i * 3] * sw + OFF[i * 3], y = mix(ay, by, e) + SW[i * 3 + 1] * sw + OFF[i * 3 + 1], z = mix(az, bz, e) + SW[i * 3 + 2] * sw + OFF[i * 3 + 2];
      CUR[i * 3] = x; CUR[i * 3 + 1] = y; CUR[i * 3 + 2] = z;
      const spin = arc * 1.0, tap = Math.min(1, Math.hypot(OFF[i * 3], OFF[i * 3 + 1], OFF[i * 3 + 2]) * .9);
      eu.set(mix(A.rx, B.rx, e) + TU[i * 3] * spin + OFF[i * 3 + 1] * 1.6, mix(A.ry, B.ry, e) + TU[i * 3 + 1] * spin + OFF[i * 3] * 1.6, TU[i * 3 + 2] * spin);
      q.setFromEuler(eu); vp.set(x, y, z); const s = mix(A.s, B.s, e) * (1 - arc * .12); vs.set(s, s, s);
      m4.compose(vp, q, vs); m4.toArray(arr, i * 16);
      GLO[i] = Math.max(0, GLO[i] - dt * 1.4); const gl = Math.max(GLO[i], tap * .6) * .75;
      for (let c = 0; c < 3; c++) { const v = mix(A.c[i * 3 + c], B.c[i * 3 + c], e); carr[i * 3 + c] = mix(v, P.spark[c === 0 ? 'r' : c === 1 ? 'g' : 'b'], gl); }
    }
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
    R.render(scene, cam); if (!reduce) qTick(now);
    if (first) { first = false; report(); setTimeout(report, 300); }
    if (!reduce && !document.hidden) { running = true; requestAnimationFrame(frame); }
  };
  const kick = () => { if (!running) { running = true; requestAnimationFrame(frame); } };
  // phones: the canvas is as tall as the screen with the address bar hidden, so it never resizes while scrolling
  let lastW = innerWidth;
  addEventListener('resize', () => { if (FINE || innerWidth !== lastW) { lastW = innerWidth; measure(); kick(); } });
  addEventListener('zs:remeasure', () => { measure(); kick(); });
  addEventListener('load', () => { measure(); kick(); });
  document.fonts && document.fonts.ready.then(() => { measure(); kick(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
  if (reduce) addEventListener('scroll', kick, { passive: true });
  measure(); kick();
})();
