/* Ziman Sites, concept 3 "DNA" (zimansites.com/concept3): the page's own script, in two independent parts.
   1. the demo pictures (below): filled in once the loader has lifted.
   2. THE HELIX (further down): one self-contained block that draws the glossy white double helix behind the words.
   Everything is scoped to this page (classes c3-*); the shared parts (loader, menu, popup, cursor) are zs-draft-page.js. */
(() => {
  'use strict';
  const D = document, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];

  // ---------- the demo pictures: filled in once the loader has lifted (the loader waits for every <img> in the page) ----------
  let imgsDone = false;
  const fillImgs = () => {
    if (imgsDone) return; imgsDone = true;
    $$('.c3-card').forEach(card => {
      const img = $('img', card); if (img) { img.loading = 'lazy'; }
      $$('[data-srcset]', card).forEach(el => { el.srcset = el.dataset.srcset; el.removeAttribute('data-srcset'); });
    });
  };
  addEventListener('zs:shown', fillImgs);
  addEventListener('load', () => setTimeout(fillImgs, 4000));   // a safety net if the loader's event never comes

  // ---------- the menu bar stays fully clear over the helix while the opening plays (html.c3-inhero) ----------
  // The hero's stop (data-stop-y, kept up to date by the helix block on resize) is where the opening ends; above it the
  // hero is pinned and nothing scrolls under the bar. Reads only scrollY and that cached number: no layout reads.
  const hero = $('.c3-hero'), html = D.documentElement;
  if (hero) {
    let on = null;
    const inHero = () => {
      const stop = +hero.dataset.stopY || 0, v = stop > 0 && scrollY < stop - 1;
      if (v !== on) { on = v; html.classList.toggle('c3-inhero', v); }
    };
    addEventListener('scroll', inHero, { passive: true });
    if (window.MutationObserver) new MutationObserver(inHero).observe(hero, { attributes: true, attributeFilter: ['data-stop-y'] });
    inHero();
  }
})();

/* =====================================================================================================================
   THE HELIX: one self-contained block (boot, loading three.js, geometry, studio light, material, poses, the three acts,
   the frame loop). It can be swapped as a whole. What the rest of the page relies on:
   - markup: .c3-gl[data-three] > canvas (fixed, full screen, behind the words; data-three = the three.js r128 URL);
     the acts follow .c3-hero > .c3-pin (sticky, act 1), .c3-inter (act 2, the rise) and .c3-end (act 3, the ending field);
   - after the first frame is drawn: dispatchEvent(new CustomEvent('zs:progress', { detail: 1 })) (the loader waits for it);
   - no WebGL: add "zs-no3d" and "c3-calm" to <html>; reduced motion: add "c3-calm" (both also fire zs:progress). The CSS
     then hides the canvas, shows the stills (assets/c3/helix-*.webp, rendered from this scene) and makes the hero one
     plain screen;
   - smooth.js: the hero carries data-stop-y and hero.__refreshStop() re-measures it (the end of the hero act), so one
     scroll on a computer plays the opening and glides to a stop there (0 = no stop, in calm mode).
   Phones: same acts, lighter geometry, DPR <= 1.5, native scroll, one rAF loop, no layout reads in the frame.
   ===================================================================================================================== */
(() => {
  'use strict';
  const D = document, html = D.documentElement;
  const $ = (s, r = D) => r.querySelector(s);
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DEV = /[?&]c3dev/.test(location.search), FT = [];   // ?c3dev: tuning hooks and frame timings (never used by visitors)
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const touch = !fine;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const mix = (a, b, t) => a + (b - a) * t;
  const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const offTop = e => { let t = 0; while (e) { t += e.offsetTop; e = e.offsetParent; } return t; };

  const box = $('.c3-gl'), cv = box && $('canvas', box);
  const hero = $('.c3-hero'), pin = hero && $('.c3-pin', hero), inter = $('.c3-inter'), end = $('.c3-end');
  let fired = false;
  const ready3d = () => { if (fired) return; fired = true; dispatchEvent(new CustomEvent('zs:progress', { detail: 1 })); };
  const still = nogl => { if (nogl) html.classList.add('zs-no3d'); html.classList.add('c3-calm'); ready3d(); };

  // the desktop opening: one scroll plays the hero's act, then the page glides to a stop right where it ends (smooth.js)
  const M = { hero: { top: 0, h: 1, pin: 1 }, inter: { top: 1e9, h: 1 }, end: { top: 1e9, h: 1 }, vis: innerHeight };
  if (hero) hero.__refreshStop = () => { hero.dataset.stopY = Math.round(offTop(hero) + hero.offsetHeight - innerHeight); };

  const webgl = () => {
    try { const c = D.createElement('canvas'), g = c.getContext('webgl2') || c.getContext('webgl');
      if (!g) return false; const l = g.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); return true; } catch (e) { return false; }
  };

  function boot() {
    if (!cv || !hero) { still(false); return; }
    if (RM) { still(false); return; }
    if (!webgl()) { still(true); return; }
    const go = () => { try { start(window.THREE); } catch (e) { box.style.display = 'none'; still(true); } };
    if (window.THREE) { go(); return; }
    const s = D.createElement('script'); s.src = box.dataset.three; s.async = true;
    s.onload = go; s.onerror = () => still(true);
    D.head.appendChild(s);
  }

  // A double helix along +y, centred on the origin, helix radius 1. Two backbones (an elliptical cross-section that is
  // wider along the helix than it is thick, like Garri's) with rounded ends, and round rungs between them. One merged
  // geometry = one draw call. Normals are exact (no faceting); "ao" is a soft self-shadow baked per vertex.
  function helixGeometry(T, o) {
    const R = 1, c = o.pitch / (2 * Math.PI), L = Math.hypot(R, c);
    const tLen = o.turns * 2 * Math.PI, y0 = -c * tLen / 2;
    const P = [], N = [], A = [], K = [], I = [];
    const nRung = Math.max(1, Math.round(o.turns * o.rungTurn)), step = tLen / nRung;
    const grid = (rows, cols, base) => {   // index a (rows+1) x (cols+1) grid of vertices, outward faces counter-clockwise
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
        const a = base + i * (cols + 1) + j, b = a + cols + 1;
        I.push(a, b, a + 1, b, b + 1, a + 1);
      }
    };
    for (let k = 0; k < 2; k++) {
      const rings = [], nT = Math.ceil(o.turns * o.segTurn);
      for (let j = o.capSeg; j > 0; j--) rings.push([0, j / o.capSeg * Math.PI / 2, -1]);
      for (let i = 0; i <= nT; i++) rings.push([i / nT * tLen, 0, 0]);
      for (let j = 1; j <= o.capSeg; j++) rings.push([tLen, j / o.capSeg * Math.PI / 2, 1]);
      const base = P.length / 3;
      for (const [t, pc, side] of rings) {
        const ph = t + k * Math.PI, sp = Math.sin(ph), cp = Math.cos(ph);
        const Ux = cp, Uz = sp;                                            // out from the axis
        const Tx = -R * sp / L, Ty = c / L, Tz = R * cp / L;               // along the strand
        const Bx = -c * sp / L, By = -R / L, Bz = c * cp / L;              // across the strand, along the helix
        const cc = Math.cos(pc), sc = Math.sin(pc);
        const ox = R * cp + Tx * o.cap * side * sc, oy = y0 + c * t + Ty * o.cap * side * sc, oz = R * sp + Tz * o.cap * side * sc;
        const q = (t / step) - .5, foot = Math.exp(-Math.pow((q - Math.round(q)) / .2, 2));   // near a rung's foot
        for (let j = 0; j <= o.segR; j++) {
          const th = j / o.segR * Math.PI * 2, ct = Math.cos(th), st = Math.sin(th);
          const lu = o.a * ct * cc, lb = o.b * st * cc;
          P.push(ox + Ux * lu + Bx * lb, oy + By * lb, oz + Uz * lu + Bz * lb);
          const nu = ct * cc / o.a, nb = st * cc / o.b, nt = side * sc / o.cap;
          let nx = Ux * nu + Bx * nb + Tx * nt, ny = By * nb + Ty * nt, nz = Uz * nu + Bz * nb + Tz * nt;
          const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
          N.push(nx, ny, nz);
          const out = nx * Ux + nz * Uz;                                    // 1 = facing out, -1 = facing the other strand
          A.push(mix(o.aoIn, 1, sstep(-.95, .55, out)) * (1 - o.aoFoot * foot * sstep(.1, -.7, out))); K.push(0);
        }
      }
      grid(rings.length - 1, o.segR, base);
    }
    // rungs: from one backbone's centre line to the other's, through the axis (their ends sit inside the backbones)
    const nL = o.rungLenSeg;
    for (let r = 0; r < nRung; r++) {
      const t = (r + .5) * step, cp = Math.cos(t), sp = Math.sin(t), cy = y0 + c * t, base = P.length / 3;
      for (let i = 0; i <= nL; i++) {
        const x = mix(-R, R, i / nL), near = sstep(.05, .5, R - Math.abs(x));
        for (let j = 0; j <= o.rungSeg; j++) {
          const th = j / o.rungSeg * Math.PI * 2, ct = Math.cos(th), st = Math.sin(th);
          const ly = o.rungR * st, lz = o.rungR * ct;
          P.push(cp * x - sp * lz, cy + ly, sp * x + cp * lz);
          N.push(-sp * ct, st, cp * ct);
          A.push(mix(o.aoRung, 1, near)); K.push(1);
        }
      }
      grid(nL, o.rungSeg, base);
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(N, 3));
    g.setAttribute('ao', new T.Float32BufferAttribute(A, 1));
    g.setAttribute('rung', new T.Float32BufferAttribute(K, 1));
    g.setIndex(P.length / 3 > 65535 ? new T.Uint32BufferAttribute(I, 1) : new T.Uint16BufferAttribute(I, 1));
    g.computeBoundingSphere();
    g.userData.len = c * tLen;   // the helix's length along its axis
    return g;
  }

  // our own little photo studio, baked into an environment map: a soft grey room, big white soft boxes, and one faint
  // navy panel so the shading carries a hint of the brand colour
  function studio(T, renderer) {
    const s = new T.Scene();
    const roomG = new T.SphereGeometry(40, 48, 24), pos = roomG.attributes.position, col = [];
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) / 40, v = y < 0 ? mix(CFG.wall, CFG.floor, Math.pow(-y, .7)) : mix(CFG.wall, CFG.ceil, Math.pow(y, 1.1));
      col.push(v * .955, v * .97, v);
    }
    roomG.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    s.add(new T.Mesh(roomG, new T.MeshBasicMaterial({ side: T.BackSide, vertexColors: true })));
    const panel = (w, h, x, y, z, k, hex) => {
      if (!k) return;
      const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(hex || 0xffffff).multiplyScalar(k), side: T.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
    };
    panel(16, 10, -14, 15, 16, CFG.key);            // key: big, upper left, in front
    panel(26, 26, 0, 30, 0, CFG.top);               // overhead
    panel(6, 22, 24, 4, -14, CFG.rim);              // rim: a tall strip, right and behind
    panel(10, 18, 22, 2, 16, CFG.fill);             // fill: right, in front
    panel(44, CFG.stripH, CFG.stripX, CFG.stripY, CFG.stripZ, CFG.strip);   // a long thin strip: the satin band along each strand
    panel(16, 6, -18, -14, 10, CFG.navy, 0x2a4fc4); // a faint navy bounce from below left
    const pm = new T.PMREMGenerator(renderer);
    const rt = pm.fromScene(s, CFG.envBlur, .1, 200);
    pm.dispose();
    s.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    return rt.texture;
  }

  const CFG = {
    exposure: 1.06, key: 2.6, top: 1.7, rim: 3.2, fill: .6, navy: .55, envBlur: .03,
    floor: .05, wall: .3, ceil: .92, strip: 24, stripH: 1.2, stripX: -8, stripY: 18, stripZ: 12,
    color: 0xe8e8e8, rough: .34, cc: .9, ccRough: .08, env: 1, hemi: .2, hemiG: 0x606060,
    rungTint: 0xcccccc, rungRough: .5, rungCc: .5,
    pitch: 3.9, a: .115, b: .18, rungR: .046,
  };

  function start(T) {
    if (!T) throw new Error('no three');
    const renderer = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, stencil: false, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 0);
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = CFG.exposure;
    renderer.physicallyCorrectLights = true;
    const DPR = Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2);
    renderer.setPixelRatio(DPR);

    const scene = new T.Scene();
    scene.environment = studio(T, renderer);
    const hemi = new T.HemisphereLight(0xffffff, CFG.hemiG, CFG.hemi); scene.add(hemi);
    scene.fog = new T.Fog(0xe4e5e9, 900, 1000);   // on only for the ending (far pieces melt into the page grey)
    const mat = new T.MeshPhysicalMaterial({ color: CFG.color, roughness: CFG.rough, metalness: 0, clearcoat: CFG.cc, clearcoatRoughness: CFG.ccRough, envMapIntensity: CFG.env });
    const U = { rungTint: { value: new T.Color(CFG.rungTint) }, rungRough: { value: CFG.rungRough }, rungCc: { value: CFG.rungCc } };
    mat.onBeforeCompile = sh => {   // the baked soft shadow ("ao") darkens the light that bounces in, like an ambient occlusion map;
      Object.assign(sh.uniforms, U); // the rungs are a touch greyer and softer than the backbones
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao;\nattribute float rung;\nvarying float vAo;\nvarying float vRung;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAo = ao;\nvRung = rung;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 rungTint;\nuniform float rungRough;\nuniform float rungCc;\nvarying float vAo;\nvarying float vRung;')
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix( vec3( 1.0 ), rungTint, vRung );')
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix( roughnessFactor, rungRough, vRung );')
        .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef CLEARCOAT\nmaterial.clearcoat *= mix( 1.0, rungCc, vRung );\n#endif')
        .replace('#include <aomap_fragment>', [
          'float ambientOcclusion = vAo;',
          'reflectedLight.indirectDiffuse *= ambientOcclusion;',
          '#if defined( USE_ENVMAP ) && defined( STANDARD )',
          '  float dotNVo = saturate( dot( geometry.normal, geometry.viewDir ) );',
          '  reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNVo, ambientOcclusion, material.specularRoughness );',
          '#endif'].join('\n'));
    };

    // geometry: lighter on phones and tablets (fewer segments, still smooth at their size)
    const G = touch ? { segTurn: 72, segR: 24, capSeg: 7, rungSeg: 12, rungLenSeg: 6 } : { segTurn: 100, segR: 32, capSeg: 9, rungSeg: 16, rungLenSeg: 6 };
    const base = { pitch: CFG.pitch, a: CFG.a, b: CFG.b, cap: (CFG.a + CFG.b) * .5, rungTurn: 10, rungR: CFG.rungR, aoIn: .58, aoFoot: .22, aoRung: .62 };
    const gHero = helixGeometry(T, Object.assign({}, base, G, { turns: 5 }));
    const gRise = helixGeometry(T, Object.assign({}, base, G, { turns: 1.6 }));
    const gBit = helixGeometry(T, Object.assign({}, base, G, { turns: 1.25, segTurn: touch ? 44 : 56, segR: touch ? 16 : 20, capSeg: 6, rungSeg: 10, rungLenSeg: 4 }));

    const mk = g => { const outer = new T.Group(), inner = new T.Mesh(g, mat); outer.add(inner); outer.userData.inner = inner; scene.add(outer); return outer; };
    const H1 = mk(gHero), H2 = mk(gRise);
    const FIELD = touch ? 8 : 10;   // phones and tablets: 8 short pieces (about 43k triangles), computers 10
    const bits = new T.InstancedMesh(gBit, mat, FIELD); bits.frustumCulled = false; scene.add(bits);
    const FOV = 30, CZ = 16;
    const cam = new T.PerspectiveCamera(FOV, 1, .5, 80); cam.position.set(0, 0, CZ);
    const worldH = z => 2 * (CZ - z) * Math.tan(FOV * Math.PI / 360);

    // ---------- sizes ----------
    let vw = innerWidth, vh = innerHeight, lastW = -1;
    const lvh = () => {
      const e = D.createElement('div'); e.style.cssText = 'position:fixed;left:0;top:0;width:0;height:100lvh;visibility:hidden;pointer-events:none';
      if (!(window.CSS && CSS.supports('height', '100lvh'))) e.style.height = '100vh';
      D.body.appendChild(e); const h = e.offsetHeight; e.remove(); return h;
    };
    function measure() {
      const w = innerWidth;
      // phones: the address bar changes the height all the time while scrolling; only a new width (a turn) resizes
      if (!touch || w !== lastW) {
        vw = w; vh = touch ? Math.max(lvh(), innerHeight) : innerHeight; lastW = w;
        renderer.setSize(vw, vh, false);
        cam.aspect = vw / vh; cam.updateProjectionMatrix();
      }
      M.vis = touch ? vh : innerHeight;   // phones: the canvas height (fixed), so the address bar never shifts an act
      M.hero = { top: offTop(hero), h: hero.offsetHeight, pin: pin ? pin.offsetHeight : innerHeight };
      if (inter) M.inter = { top: offTop(inter), h: inter.offsetHeight };
      if (end) M.end = { top: offTop(end), h: end.offsetHeight };
      hero.dataset.stopY = Math.round(M.hero.top + M.hero.h - innerHeight);
      measurePoses();
      layoutField();
      dirty = true; kick();
    }

    // ---------- poses: given in screen pixels, turned into world units at the helix's depth ----------
    const place = (g, x, y, r, rz, rx, spin, z = 0) => {
      const ppu = vh / worldH(z);
      g.position.set((x - vw / 2) / ppu, (vh / 2 - y) / ppu, z);
      g.scale.setScalar(r / ppu);
      g.rotation.set(rx, 0, rz, 'ZXY');
      g.userData.inner.rotation.y = spin;
    };
    const wide = () => vw / M.hero.pin > 1.05;

    // How far (in world units, straight up or down) a helix in its current pose has to move so that every part of it that
    // is inside the screen's width is out of sight above (up) or below (down) the canvas. Done on its envelope (a
    // cylinder around its axis), so it holds for any spin; the exact perspective is used, so nothing is left peeking in.
    const vv = new T.Vector3();
    const envelope = geo => {
      if (geo.userData.env) return geo.userData.env;
      const half = geo.userData.len / 2 + CFG.a + CFG.b, re = 1 + Math.max(CFG.a, CFG.b) + .03, pts = [];
      for (let i = 0; i <= 64; i++) for (let j = 0; j < 20; j++) {
        const th = j / 20 * Math.PI * 2; pts.push(new T.Vector3(re * Math.cos(th), mix(-half, half, i / 64), re * Math.sin(th)));
      }
      return (geo.userData.env = pts);
    };
    function clearance(g, geo, up) {
      g.updateMatrixWorld(true);
      let need = up ? -1e9 : 1e9;
      for (const p of envelope(geo)) {
        vv.copy(p).applyMatrix4(g.matrixWorld);
        const ppu = vh / worldH(vv.z), sx = vw / 2 + vv.x * ppu;
        if (sx < -24 || sx > vw + 24) continue;
        const d = (up ? 1 : -1) * (vh / 2 + 24) / ppu - vv.y;
        need = up ? Math.max(need, d) : Math.min(need, d);
      }
      return need;
    }

    // Act 1, hero: big and diagonal behind the headline (lower left to upper right, like Garri's), then one screen of
    // scroll turns it on its own axis and slides it up and out to the top left; the words stay where they are (sticky).
    const heroBase = () => {
      const W = wide(), sh = M.hero.pin;
      return W ? { r: Math.min(sh * .27, vw * .19), rz: -0.99, rx: -0.16, x: vw * .5, y: sh * .5, dx: -vw * .03 }
        : { r: Math.min(vw * .38, sh * .24), rz: -0.5, rx: -0.22, x: vw * .5, y: sh * .45, dx: -vw * .03 };
    };
    let HB = null, LIFT = 0;
    function poseHero(p, t) {
      const e = .4 * p + .6 * p * p * (3 - 2 * p);
      place(H1, HB.x + e * HB.dx, HB.y - e * LIFT, HB.r, HB.rz - e * .1, HB.rx, .55 + e * 2.9 + t * .07);
    }
    // Act 2, interlude: upright and slightly tilted, it rises from below the screen to above it, turning, behind one line
    let RB = null, RISE = [0, 0];
    const riseBase = () => {
      const W = wide();
      // big and close like Garri's (about 40% of a computer screen's width; on a phone a little wider than the screen)
      return { r: W ? Math.min(vh * .24, vw * .15) : vw * .4, x: vw * .5, rz: W ? .1 : .08, rx: W ? .2 : .18 };
    };
    function poseRise(q) {
      const ppu = vh / worldH(0);
      place(H2, RB.x, vh / 2 - mix(RISE[0], RISE[1], q) * ppu, RB.r, RB.rz, RB.rx, 1.2 + q * 6.2);
    }
    function measurePoses() {
      HB = heroBase();
      place(H1, HB.x + HB.dx, HB.y, HB.r, HB.rz - .1, HB.rx, 0);
      LIFT = clearance(H1, gHero, true) * (vh / worldH(0));     // in pixels at the helix's depth
      RB = riseBase();
      place(H2, RB.x, vh / 2, RB.r, RB.rz, RB.rx, 0);
      RISE = [clearance(H2, gRise, false), clearance(H2, gRise, true)];
    }
    // Act 4, the ending: short pieces float and turn slowly around the last button, a little parallax with the scroll
    const seed = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    let F = [];
    function layoutField() {
      const W = vw >= 768;
      // short pieces standing almost upright around the last button, like Garri's: [x share of the width, y share of the
      // section, on-screen radius in px (at 1440 wide, or 390 on a phone), depth (far ones melt into the grey), parallax, lean]
      // (ordered so that the first six, all a touch tablet draws, still frame the words evenly: corners, then the sides)
      const spots = W ? [
        [.07, .22, 62, -2, 1.03, .24], [.92, .26, 70, 0, 1.04, -.2], [.09, .8, 66, 0, 1.04, .1], [.94, .8, 60, -2, 1.03, -.12],
        [.2, .55, 44, -8, .98, -.18], [.8, .56, 48, -7, .98, .22], [.31, .2, 38, -12, .97, -.3], [.7, .19, 42, -10, .97, .3],
        [.35, .82, 36, -13, .97, .16], [.64, .82, 40, -9, .98, -.24],
      ] : [
        [.06, .17, 40, -2, 1.03, .24], [.94, .22, 44, 0, 1.04, -.2], [.02, .52, 34, -8, .98, -.12],
        [.98, .56, 36, -6, .98, .16], [.13, .83, 42, -1, 1.03, .1], [.87, .84, 38, -3, 1.02, -.24],
        [.3, .07, 28, -12, .97, .3], [.7, .95, 30, -11, .97, -.26],
      ];
      const k = W ? clamp(vw / 1440, .72, 1.3) : clamp(vw / 390, .85, 1.25);
      F = spots.slice(0, FIELD).map((s, i) => ({
        fx: s[0], fy: s[1], r: s[2] * k, z: s[3], par: s[4], rz: s[5],
        rx: (seed(i + 1) - .5) * .5, ry: seed(i + 7) * 6.28,
        sp: (seed(i + 21) > .5 ? 1 : -1) * mix(.22, .4, seed(i + 29)), bob: mix(5, 10, seed(i + 37)), ph: seed(i + 43) * 6.28,
      }));
    }
    const m4 = new T.Matrix4(), q4 = new T.Quaternion(), e4 = new T.Euler(), v4 = new T.Vector3(), s4 = new T.Vector3();
    function poseField(y, t) {
      const sTop = M.end.top - y;   // the section's top, on screen
      F.forEach((f, i) => {
        const z = f.z, ppu = vh / worldH(z);
        const sx = f.fx * vw, sy = sTop * f.par + f.fy * M.end.h + Math.sin(t * .5 + f.ph) * f.bob;
        v4.set((sx - vw / 2) / ppu, (vh / 2 - sy) / ppu, z);
        e4.set(f.rx + Math.sin(t * .23 + f.ph) * .06, f.ry + t * f.sp + sTop * .0012 * f.sp, f.rz + Math.sin(t * .17 + f.ph) * .04, 'ZXY');
        q4.setFromEuler(e4); s4.setScalar(f.r / ppu);
        bits.setMatrixAt(i, m4.compose(v4, q4, s4));
      });
      bits.instanceMatrix.needsUpdate = true;
    }

    // ---------- one loop for the whole page: it only draws while a helix is on screen and something moves ----------
    const S = { h: 0, i: 0 };
    let raf = 0, last = 0, dirty = true, drawn = false, t = 0, frozen = false;
    // under the loading screen only the first frame is drawn (it tells the loader we are ready); the rest waits for it to lift
    let veiled = html.classList.contains('loading');
    addEventListener('zs:shown', () => { veiled = false; last = 0; kick(); });
    const kick = () => { if (!raf && !D.hidden) raf = requestAnimationFrame(frame); };
    const RATE = touch ? 9 : 11;
    function frame(now) {
      raf = 0;
      if (frozen || (veiled && drawn)) return;
      const f0 = DEV ? performance.now() : 0;
      const dt = last ? Math.min(.05, (now - last) / 1000) : 1 / 60; last = now;
      const y = scrollY;
      const tH = clamp((y - M.hero.top) / Math.max(1, M.hero.h - M.hero.pin), 0, 1);
      const tI = clamp((y + M.vis - M.inter.top) / (M.inter.h + M.vis), 0, 1);
      const k = 1 - Math.exp(-dt * RATE);
      S.h += (tH - S.h) * k; if (Math.abs(tH - S.h) < 2e-4) S.h = tH;
      S.i += (tI - S.i) * k; if (Math.abs(tI - S.i) < 2e-4) S.i = tI;
      const heroOn = S.h < .9995 && y < M.hero.top + M.hero.h + 2;
      const qI = clamp((S.i - .16) / .68, 0, 1), riseOn = qI > 0 && qI < 1;   // it moves a little faster than the words
      // every piece sits below the section's top edge, so nothing can show before that edge is on screen
      const endOn = y + M.vis > M.end.top && y < M.end.top + M.end.h + M.vis * .05;
      const on = heroOn || riseOn || endOn;
      if (on) t += dt;
      H1.visible = heroOn; H2.visible = riseOn; bits.visible = endOn;
      if (on) {
        if (heroOn) poseHero(S.h, t);
        if (riseOn) poseRise(qI);
        if (endOn) poseField(y, t);
        scene.fog.near = endOn ? CZ + 2 : 900; scene.fog.far = endOn ? CZ + 26 : 1000;
        renderer.render(scene, cam); drawn = true;
      } else if (drawn) { renderer.clear(); drawn = false; }
      dirty = false;
      ready3d();   // the loader waits for this (after the very first frame)
      if (DEV) FT.push(performance.now() - f0);
      const moving = S.h !== tH || S.i !== tI;
      if (heroOn || endOn || moving) kick();
    }
    addEventListener('scroll', () => { dirty = true; kick(); }, { passive: true });
    D.addEventListener('visibilitychange', () => { if (!D.hidden) { last = 0; kick(); } });
    // phones and tablets: the address bar showing or hiding only changes the height; nothing on the page moves with it
    addEventListener('resize', () => { if (!touch || innerWidth !== lastW) measure(); });
    addEventListener('zs:remeasure', measure);
    if (window.ResizeObserver) new ResizeObserver(() => measure()).observe(D.body);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(measure);
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); box.style.display = 'none'; still(true); }, false);

    measure();
    // compile every shader now (the instanced pieces use their own), so the first scroll into an act never stutters
    H1.visible = H2.visible = bits.visible = true; poseHero(0, 0); poseRise(.5); poseField(M.end.top, 0);
    renderer.compile(scene, cam);
    window.__c3 = { M, S, info: () => renderer.info.render };
    if (DEV) Object.assign(window.__c3, { CFG, renderer, scene, cam, mat, FT,
      rebake() {
        scene.environment.dispose(); scene.environment = studio(T, renderer);
        renderer.toneMappingExposure = CFG.exposure; hemi.intensity = CFG.hemi; hemi.groundColor.set(CFG.hemiG);
        mat.color.set(CFG.color); mat.roughness = CFG.rough; mat.clearcoat = CFG.cc; mat.clearcoatRoughness = CFG.ccRough; mat.envMapIntensity = CFG.env;
        U.rungTint.value.set(CFG.rungTint); U.rungRough.value = CFG.rungRough; U.rungCc.value = CFG.rungCc;
        dirty = true; kick();
      },
      // the still pictures shown instead of the canvas (reduced motion, no WebGL) are rendered from this same scene
      freeze(kind) {
        frozen = true;
        renderer.setPixelRatio(window.devicePixelRatio || 1); renderer.setSize(vw, vh, false);
        H1.visible = kind === 'hero'; H2.visible = kind === 'rise'; bits.visible = kind === 'field';
        scene.fog.near = kind === 'field' ? CZ + 2 : 900; scene.fog.far = kind === 'field' ? CZ + 26 : 1000;
        if (kind === 'hero') poseHero(0, 0);
        if (kind === 'rise') place(H2, vw / 2, vh / 2, vh / 7.6, .1, .2, 2.2);
        if (kind === 'field') { const keep = M.end; M.end = { top: 0, h: vh }; layoutField(); poseField(0, 0); M.end = keep; }
        renderer.render(scene, cam);
      } });
    kick();
  }

  // start after the shared page script has set up the loader (its listener for 'zs:progress' comes first)
  let booted = false;
  const boot1 = () => { if (!booted) { booted = true; boot(); } };
  if (D.readyState === 'complete') boot1(); else D.addEventListener('DOMContentLoaded', boot1, { once: true });
  addEventListener('load', boot1, { once: true });
})();
