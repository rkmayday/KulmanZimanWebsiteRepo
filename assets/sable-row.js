// Sable Row sample: one real 3D wine bottle held in a fixed layer while the page scrolls past it.
// Scroll does not move the page around it, it POSES it: each section has its own pose (lying across the word, upright,
// turned to the back label, tilted through the big line, off to the side, gone over the estate), and at the formats row
// it shrinks and docks into the 750 ml slot, after which it follows that slot like part of the page.
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = v => { v = cl(v); return v * v * (3 - 2 * v); }, mix = (a, b, t) => a + (b - a) * t;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  // ---------- the drawn estate: vine rows running up the hill to the horizon ----------
  const rows = $('#rows');
  if (rows) {
    let d = '';
    for (let i = 0; i <= 26; i++) {
      const t = i / 26, xb = -500 + t * 2600, xt = 560 + t * 520, yt = 522 + Math.sin(t * 3.1) * 10;
      d += `<path pathLength="1" d="M${xb.toFixed(0)} 900 C${mix(xb, xt, .45).toFixed(0)} 720 ${mix(xb, xt, .8).toFixed(0)} ${(yt + 40).toFixed(0)} ${xt.toFixed(0)} ${yt.toFixed(0)}" style="stroke-opacity:${(.25 + .5 * (1 - Math.abs(t - .5) * 2)).toFixed(2)}"/>`;
    }
    rows.innerHTML = d;
  }

  // ---------- scroll-driven page variables (they work with or without WebGL) ----------
  const hero = $('.hero'), notes = $('.notes'), statement = $('.statement'), estate = $('.estate');
  const noteEls = $$('.note');
  // section positions are measured once (load, fonts, resize, page size changes), never inside a scroll frame, and each
  // variable is only written when it changes, on the section that uses it (not <html>: that restyled the whole page every frame)
  const box = new Map();
  const place = () => { for (const el of [hero, notes, statement, estate]) { const r = el.getBoundingClientRect(); box.set(el, { top: r.top + scrollY, h: r.height }); } };
  const prog = (el, vh) => { const b = box.get(el); if (!b) return 0; return cl((scrollY - b.top) / Math.max(1, b.h - vh)); };
  const said = new Map(), say = (el, k, v) => { const key = k; const m = said.get(el) || {}; if (m[key] !== v) { m[key] = v; said.set(el, m); el.style.setProperty(k, v); } };
  let noteN = -1;
  function pageVars() {
    const vh = innerHeight;
    if (!box.size) place();
    say(hero, '--hp', prog(hero, vh).toFixed(4));
    say(statement, '--sp', prog(statement, vh).toFixed(4));
    say(estate, '--ep', prog(estate, vh).toFixed(4));
    const np = prog(notes, vh), n = noteEls.filter(e => np >= +e.dataset.at).length;
    if (n !== noteN) { noteN = n; noteEls.forEach(e => e.classList.toggle('on', np >= +e.dataset.at)); }
  }
  addEventListener('load', place); addEventListener('resize', place);
  document.fonts && document.fonts.ready.then(place);
  window.ResizeObserver && new ResizeObserver(() => place()).observe(document.body);

  // ---------- the 3D bottle ----------
  const canvas = $('#bottle'), glow = $('.sr-glow i');
  const T = window.THREE;
  let renderer;
  try { renderer = T && new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { renderer = null; }
  if (!renderer || !renderer.getContext()) {      // no WebGL: the page still reads fine, it just has no bottle
    canvas.remove(); addEventListener('scroll', pageVars, { passive: true }); pageVars(); return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const C = h => new T.Color(h).convertSRGBToLinear();
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 100); cam.position.set(0, 0, 12);
  const VIS_H = 2 * 12 * Math.tan(15 * Math.PI / 180);       // world height the camera sees at the bottle's depth

  // a warm studio for the glass to reflect: two tall softboxes and a low garnet bounce
  (() => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
    const sky = g.createLinearGradient(0, 0, 0, 512); sky.addColorStop(0, '#2b2023'); sky.addColorStop(.55, '#0d0909'); sky.addColorStop(1, '#3a0f18');
    g.fillStyle = sky; g.fillRect(0, 0, 1024, 512);
    const box = (x, w, a) => { const s = g.createLinearGradient(x, 0, x + w, 0); s.addColorStop(0, 'rgba(255,240,225,0)'); s.addColorStop(.5, `rgba(255,240,225,${a})`); s.addColorStop(1, 'rgba(255,240,225,0)'); g.fillStyle = s; g.fillRect(x, 70, w, 330); };
    box(150, 170, 1); box(420, 60, .55); box(700, 120, .8);
    const t = new T.CanvasTexture(c); t.mapping = T.EquirectangularReflectionMapping; t.encoding = T.sRGBEncoding;
    const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromEquirectangular(t).texture; t.dispose(); pm.dispose();
  })();
  scene.add(new T.AmbientLight(0xffffff, .25));
  const key = new T.DirectionalLight(0xfff1e2, 1.3); key.position.set(-5, 6, 8); scene.add(key);
  const rim = new T.DirectionalLight(C('#ff4d6a'), 2.2); rim.position.set(6, 2, -6); scene.add(rim);

  // bottle profile (radius, height), a Rhône-style shape: long body, soft sloping shoulder
  const H = 3.2;
  const prof = new T.SplineCurve([[0, 0], [.4, 0], [.435, .04], [.445, .14], [.445, 1.9], [.43, 2.12], [.36, 2.34], [.25, 2.52], [.175, 2.66], [.152, 2.8], [.15, 3.0], [.15, 3.08], [.168, 3.1], [.168, 3.18], [.12, 3.2]].map(p => new T.Vector2(p[0], p[1])));
  const pts = prof.getPoints(120); pts.push(new T.Vector2(0, 3.2));
  const bottle = new T.Group(), body = new T.Group(); bottle.add(body); body.position.y = -H / 2; scene.add(bottle);
  const glass = new T.MeshPhysicalMaterial({ color: C('#0e1a13'), roughness: .07, metalness: 0, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.9 });
  body.add(new T.Mesh(new T.LatheGeometry(pts, 96), glass));
  // the foil capsule over the neck, with a thin brass band at its foot
  const cap = new T.LatheGeometry(pts.filter(p => p.y >= 2.74).map(p => new T.Vector2(p.x * 1.035 + .004, p.y)).concat([new T.Vector2(0, 3.205)]), 96);
  body.add(new T.Mesh(cap, new T.MeshStandardMaterial({ color: C('#6e1428'), roughness: .38, metalness: .75, envMapIntensity: 1.4 })));
  const band = new T.Mesh(new T.CylinderGeometry(.162, .162, .035, 64, 1, true), new T.MeshStandardMaterial({ color: C('#c6a46a'), roughness: .3, metalness: 1, side: T.DoubleSide }));
  band.position.y = 2.79; body.add(band);

  // the labels are drawn on a canvas once the display font has loaded
  function paper(g, w, h) {
    g.fillStyle = '#ece2d2'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(90,60,40,${Math.random() * .05})`; g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); }
    g.strokeStyle = '#2a1a16'; g.lineWidth = 2; g.strokeRect(26, 26, w - 52, h - 52); g.lineWidth = 1; g.strokeRect(36, 36, w - 72, h - 72);
  }
  function frontLabel() {
    const c = document.createElement('canvas'); c.width = 880; c.height = 1024; const g = c.getContext('2d'), w = 880;
    paper(g, w, 1024); g.textAlign = 'center'; g.fillStyle = '#2a1a16';
    g.font = '600 46px "Bodoni Moda"'; g.letterSpacing = '14px'; g.fillText('SABLE ROW', w / 2 + 7, 150);
    g.font = '500 20px "DM Mono"'; g.letterSpacing = '8px'; g.fillStyle = '#6b5a4c'; g.fillText('HILLSIDE · NIGHT HARVEST', w / 2 + 4, 200);
    g.strokeStyle = '#7a1830'; g.lineWidth = 2; g.beginPath(); g.arc(w / 2, 400, 104, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(w / 2, 400, 90, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#7a1830'; g.font = 'italic 500 92px "Bodoni Moda"'; g.letterSpacing = '0px'; g.fillText('SR', w / 2, 432);
    g.fillStyle = '#2a1a16'; g.font = 'italic 500 168px "Bodoni Moda"'; g.fillText('Syrah', w / 2, 700);
    g.font = '500 26px "DM Mono"'; g.letterSpacing = '10px'; g.fillText('MMXXII', w / 2 + 5, 790);
    g.fillStyle = '#6b5a4c'; g.font = '500 18px "DM Mono"'; g.letterSpacing = '6px'; g.fillText('750 ML · 13.8% VOL', w / 2 + 3, 930);
    return c;
  }
  function backLabel() {
    const c = document.createElement('canvas'); c.width = 640; c.height = 1024; const g = c.getContext('2d'), w = 640;
    paper(g, w, 1024); g.fillStyle = '#2a1a16'; g.textAlign = 'center';
    g.font = 'italic 500 54px "Bodoni Moda"'; g.fillText('Sable Row', w / 2, 150);
    g.textAlign = 'left'; g.font = '400 25px Manrope'; g.fillStyle = '#3b2a24';
    const lines = ['Forty rows of Syrah on one', 'slate hillside, picked by hand', 'between midnight and dawn.', '', 'Whole bunch, wild ferment,', 'twenty months in old oak.', 'Unfined and unfiltered.', '', 'Open it an hour early.'];
    lines.forEach((l, i) => g.fillText(l, 80, 250 + i * 44));
    for (let i = 0; i < 46; i++) { g.fillStyle = '#2a1a16'; g.fillRect(150 + i * 7.4, 760, Math.random() < .5 ? 2 : 4, 110); }
    g.textAlign = 'center'; g.font = '500 18px "DM Mono"'; g.letterSpacing = '5px'; g.fillStyle = '#6b5a4c'; g.fillText('BOTTLE 0417 / 1200', w / 2, 920);
    return c;
  }
  const labelMat = cv => { const t = new T.CanvasTexture(cv); t.encoding = T.sRGBEncoding; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return new T.MeshStandardMaterial({ map: t, roughness: .85, metalness: 0, side: T.DoubleSide }); };
  const LR = .449, LH = 1.2, LY = 1.08;
  const ready = (document.fonts ? Promise.all([document.fonts.load('600 46px "Bodoni Moda"'), document.fonts.load('italic 500 92px "Bodoni Moda"'), document.fonts.load('500 20px "DM Mono"'), document.fonts.load('400 25px Manrope')]).catch(() => 0) : Promise.resolve());
  ready.then(() => {
    const f = new T.Mesh(new T.CylinderGeometry(LR, LR, LH, 96, 1, true, -1.12, 2.24), labelMat(frontLabel())); f.position.y = LY; body.add(f);
    const b = new T.Mesh(new T.CylinderGeometry(LR, LR, LH * .82, 96, 1, true, Math.PI - .78, 1.56), labelMat(backLabel())); b.position.y = LY - .06; body.add(b);
    makeFormats(); need = true;
  });

  // the other formats on the shelf are pictures of this same bottle, rendered once
  function makeFormats() {
    const imgs = $$('img[data-fmt]'); if (!imgs.length) return;
    const r2 = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r2.outputEncoding = T.sRGBEncoding; r2.toneMapping = T.ACESFilmicToneMapping; r2.setPixelRatio(1);
    const S = { half: [.82, .78], magnum: [1.22, 1.16], jero: [1.42, 1.3] };
    const c2 = new T.PerspectiveCamera(30, 1, .1, 100);
    imgs.forEach(img => {
      const [sx, sy] = S[img.dataset.fmt] || [1, 1], hh = H * sy, ww = .9 * sx;
      const pxH = 640, pxW = Math.round(pxH * (ww + .3) / (hh + .3));
      r2.setSize(pxW, pxH, false); c2.aspect = pxW / pxH; c2.position.set(0, 0, (hh + .3) / 2 / Math.tan(15 * Math.PI / 180)); c2.updateProjectionMatrix();
      const keep = [bottle.position.clone(), bottle.rotation.clone(), bottle.scale.clone()];
      bottle.position.set(0, 0, 0); bottle.rotation.set(0, -.35, 0); bottle.scale.set(sx, sy, sx);
      r2.render(scene, c2); img.src = r2.domElement.toDataURL('image/png');
      bottle.position.copy(keep[0]); bottle.rotation.copy(keep[1]); bottle.scale.copy(keep[2]);
    });
    r2.dispose(); r2.forceContextLoss && r2.forceContextLoss();
  }

  // ---------- poses ----------
  // a pose: x, y as fractions of the screen (0 = centre), rx ry rz in radians, s = bottle height as a fraction of the screen
  const P = (x, y, rx, ry, rz, s) => ({ x, y, rx, ry, rz, s });
  const lerpP = (a, b, t) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), rx: mix(a.rx, b.rx, t), ry: mix(a.ry, b.ry, t), rz: mix(a.rz, b.rz, t), s: mix(a.s, b.s, t) });
  const slot = $('#slot'), sections = { wine: $('#wine'), table: $('#table'), formats: $('#formats') };
  const top = el => el.getBoundingClientRect().top + scrollY;
  function keyframes() {
    const vh = innerHeight, mob = innerWidth < 860, side = mob ? .27 : 0, sz = mob ? .5 : .68;
    const k = [];
    const add = (at, pose) => k.push({ at, pose });
    add(top(hero), P(mob ? .06 : .03, .04, .25, .55, -.72, mob ? .62 : .78));                       // lying across the word
    add(top(hero) + hero.offsetHeight - vh, P(side, 0, 0, .15, 0, sz));                              // stood up
    add(top(sections.wine) + sections.wine.offsetHeight / 2 - vh / 2, P(side, 0, 0, .7, 0, sz));        // turning slowly
    add(top(notes), P(side, -.1, 0, .9, 0, sz * .8));
    add(top(notes) + notes.offsetHeight - vh, P(side, -.1, 0, Math.PI + .35, 0, sz * .8));         // back label
    add(top(statement) + (statement.offsetHeight - vh) * .5, P(0, 0, .12, Math.PI * 2 - .3, .32, mob ? .62 : .84));   // cutting through the line
    add(top(sections.table) + sections.table.offsetHeight / 2 - vh / 2, P(mob ? .27 : -.2, 0, 0, Math.PI * 2 + .25, 0, sz));
    add(top(estate) - vh * .15, P(mob ? .27 : -.2, 0, 0, Math.PI * 2 + .4, 0, sz));
    add(top(estate) + vh * .55, P(mob ? .27 : -.2, -.95, -.5, Math.PI * 2 + 1.2, .4, sz));          // lifted away over the estate
    add(top(sections.formats) - vh * .2, P(0, .9, .4, Math.PI * 4 - .9, -.3, .3));                  // comes back from below
    return k;
  }
  let K = [], dockAt = 0;
  let sb = null;   // the 750 ml slot's place on the page (measured with the keyframes, not every frame)
  function measure() {
    K = keyframes(); place();
    const r = slot.getBoundingClientRect(); sb = { top: r.top + scrollY, left: r.left, w: r.width, h: r.height };
    dockAt = sb.top + sb.h / 2 - innerHeight * .58;   // docked once the slot is a bit below centre
  }
  function dockPose() {
    const W = innerWidth, Hh = innerHeight, t = sb.top - scrollY;
    return P((sb.left + sb.w / 2) / W - .5, -((t + sb.h / 2) / Hh - .5), 0, Math.PI * 4 - .35, 0, sb.h / Hh);
  }
  function target() {
    const y = scrollY;
    if (y >= dockAt) return { p: dockPose(), docked: true };
    const last = K[K.length - 1];
    if (y >= last.at) return { p: lerpP(last.pose, dockPose(), sm((y - last.at) / Math.max(1, dockAt - last.at))), docked: false };
    if (y <= K[0].at) return { p: K[0].pose, docked: false };
    for (let i = 0; i < K.length - 1; i++) if (y < K[i + 1].at) return { p: lerpP(K[i].pose, K[i + 1].pose, sm((y - K[i].at) / Math.max(1, K[i + 1].at - K[i].at))), docked: false };
    return { p: last.pose, docked: false };
  }

  // ---------- render loop ----------
  let cur = null, need = true, last = performance.now(), W = 0, Hh = 0;
  function size() {
    W = innerWidth; Hh = innerHeight; renderer.setSize(W, Hh, false); cam.aspect = W / Hh; cam.updateProjectionMatrix(); measure(); need = true;
  }
  function apply(p) {
    const visW = VIS_H * cam.aspect;
    bottle.position.set(p.x * visW, p.y * VIS_H, 0);
    bottle.rotation.set(p.rx, p.ry, p.rz);
    const s = p.s * VIS_H / H; bottle.scale.setScalar(s);
    // the light behind the bottle follows it by moving (a transform), so the full-screen glow is never repainted
    if (glow) glow.style.transform = `translate3d(${(p.x * innerWidth).toFixed(1)}px,${(-p.y * innerHeight).toFixed(1)}px,0)`;
  }
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    pageVars();
    const { p, docked } = target();
    if (!cur || reduce) { cur = p; need = true; }
    else {
      const k = docked ? 1 - Math.exp(-dt * 40) : 1 - Math.exp(-dt * 9);      // docked: stays glued to its slot
      const n = lerpP(cur, p, k), moved = Math.abs(n.x - cur.x) + Math.abs(n.y - cur.y) + Math.abs(n.ry - cur.ry) + Math.abs(n.rz - cur.rz) + Math.abs(n.s - cur.s);
      cur = n; if (moved > 1e-5) need = true;
    }
    if (need) { apply(cur); renderer.render(scene, cam); need = false; }
    requestAnimationFrame(frame);
  }
  addEventListener('resize', size); addEventListener('load', () => { measure(); need = true; });
  if (window.ResizeObserver) new ResizeObserver(() => { measure(); need = true; }).observe(document.body);
  addEventListener('scroll', () => { need = true; }, { passive: true });
  size(); requestAnimationFrame(frame);
})();
