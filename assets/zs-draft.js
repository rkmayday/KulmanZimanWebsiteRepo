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
  fetch(ASSETS + 'kz-logo.svg').then(r => r.text()).then(svg => {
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
