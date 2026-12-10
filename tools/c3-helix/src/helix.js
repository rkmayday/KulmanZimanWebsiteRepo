/* Ziman Sites, concept 3 "DNA": the helix engine. Built into assets/c3/helix.js by esbuild (see build.sh); the page's
   own script (assets/zs-c3.js) loads it and calls ZSHelix.start().
   Everything you see is made here: the double helix is procedural geometry, lit by a CC0 studio photo (Poly Haven,
   turned grey and self-hosted as assets/c3/studio.hdr). three.js (MIT), postprocessing (Zlib) and N8AO (CC0) are bundled
   in, nothing loads from a CDN.
   Look: a satin porcelain material in that studio light, screen-space ambient occlusion (N8AO) for the soft greys where
   rungs meet the strands and strands pass each other, a depth of field that keeps the middle of the helix sharp and
   softens what is nearest the camera, SMAA on the edges, AgX tone mapping, and a background that comes out exactly as
   the page grey (read from the page itself) so the canvas has no edge anywhere.
   Two tiers: "high" (mouse and a wide window: full-resolution AO) and "low" (touch or a narrow window: half-resolution
   AO, lighter geometry). Both draw at one pixel per CSS pixel, like Garri's. Rebuild: tools/c3-helix/build.sh. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh, BufferGeometry, BufferAttribute,
  MeshPhysicalMaterial, Color, Vector3, Matrix4, Quaternion, Euler, PMREMGenerator, HalfFloatType,
  LinearSRGBColorSpace, SRGBColorSpace, DirectionalLight, NoToneMapping, Fog, EquirectangularReflectionMapping,
} from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  EffectComposer, RenderPass, EffectPass, DepthOfFieldEffect, SMAAEffect, SMAAPreset, EdgeDetectionMode,
  ToneMappingEffect, ToneMappingMode,
} from 'postprocessing';
import { N8AOPostPass } from 'n8ao';
import { helixGeometry, SHAPE } from './geo.js';
import { KF } from './poses.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const mix = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const TAU = Math.PI * 2;

// ---------- the look: every number that shapes it, in one place ----------
export const CFG = {
  // shape (helix radius 1): thick round backbones, thin rungs, a long pitch, many rungs (Garri's proportions)
  pitch: 4.9, a: .2, b: .215, sq: 2.3, capSq: 3, rungTurn: 17, rungR: .05, rungSq: 2,
  // material: satin porcelain, a touch cool
  color: 0xf4f5f8, rough: .3, spec: .5, cc: .35, ccRough: .3, rungTint: .93, rungRough: .5,
  // light: the studio photo, turned so the soft boxes sit up and to the left
  envI: .55, envRX: 0, envRY: 2.2, envRZ: 0, exposure: 1.0, tone: 'agx',
  // ambient occlusion (N8AO), as a share of the on-screen helix radius
  aoR: .55, aoFall: 1, aoI: 2.4, aoHalf: false, aoQ: 'High',
  // depth of field: blur grows from the focus (the helix centre) towards the camera
  // (focusRange and focusShift in helix radii; the ending's pieces blur less: fieldBokeh)
  dof: 1, bokeh: 3, focusRange: 1.5, focusShift: 0, fieldBokeh: .35,
  // the ending's pieces melt this much into the page grey (lighter and softer than the big helix, like theirs)
  fieldFog: .1,
  // the baked self-shadow (inner faces, rung feet)
  aoIn: .78, aoFoot: .18, aoRung: .7,
  shape: {},
  // a soft key light from the front, a little up and to the right (the studio photo does the rest)
  key: 1.6, kx: 2, ky: 4, kz: 5,
  // the silhouettes turn lighter (Garri: faces turned to the camera ~180, grazing faces ~210)
  rimK: -1.4, rimP: 2.5,
};

function inverseTone(rgbTarget, mode, exposure) {
  // linear RGB that comes out of the tone mapper (and the sRGB encode) as exactly the page grey
  const toLin = v => v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4);
  const t = rgbTarget.map(v => toLin(v / 255));
  const f = mode === 'neutral' ? neutral : agx;
  let x = t.slice();
  for (let it = 0; it < 60; it++) {   // a few damped Newton steps, the Jacobian by finite differences
    const y = f(x, exposure), J = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], h = 1e-5;
    for (let j = 0; j < 3; j++) { const xp = x.slice(); xp[j] += h; const yp = f(xp, exposure); for (let i = 0; i < 3; i++) J[i][j] = (yp[i] - y[i]) / h; }
    const r = [t[0] - y[0], t[1] - y[1], t[2] - y[2]];
    const d = solve3(J, r);
    x = x.map((v, i) => Math.max(1e-6, v + d[i]));
    if (Math.abs(r[0]) + Math.abs(r[1]) + Math.abs(r[2]) < 1e-9) break;
  }
  return x;
}
function solve3(A, b) {
  const [a, B, c] = A, det = a[0] * (B[1] * c[2] - B[2] * c[1]) - a[1] * (B[0] * c[2] - B[2] * c[0]) + a[2] * (B[0] * c[1] - B[1] * c[0]);
  if (!det) return [0, 0, 0];
  const inv = [
    [(B[1] * c[2] - B[2] * c[1]) / det, (a[2] * c[1] - a[1] * c[2]) / det, (a[1] * B[2] - a[2] * B[1]) / det],
    [(B[2] * c[0] - B[0] * c[2]) / det, (a[0] * c[2] - a[2] * c[0]) / det, (a[2] * B[0] - a[0] * B[2]) / det],
    [(B[0] * c[1] - B[1] * c[0]) / det, (a[1] * c[0] - a[0] * c[1]) / det, (a[0] * B[1] - a[1] * B[0]) / det]];
  return inv.map(r => r[0] * b[0] + r[1] * b[1] + r[2] * b[2]);
}
// GLSL mat3(c0, c1, c2) * v, written out: the constructor takes columns
const mul3 = (c0, c1, c2, v) => [c0[0] * v[0] + c1[0] * v[1] + c2[0] * v[2], c0[1] * v[0] + c1[1] * v[1] + c2[1] * v[2], c0[2] * v[0] + c1[2] * v[1] + c2[2] * v[2]];
function agx(c, e) {   // three.js AgXToneMapping, line for line
  let v = c.map(x => x * e);
  v = mul3([.6274, .0691, .0164], [.3293, .9195, .0880], [.0433, .0113, .8956], v);
  v = mul3([.856627153315983, .137318972929847, .11189821299995], [.0951212405381588, .761241990602591, .0767994186031903], [.0482516061458583, .101439036467562, .811302368396859], v);
  const mn = -12.47393, mx = 4.026069;
  v = v.map(x => clamp((Math.log2(Math.max(x, 1e-10)) - mn) / (mx - mn), 0, 1));
  v = v.map(x => { const x2 = x * x, x4 = x2 * x2; return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + .4298 * x2 + .1191 * x - .00232; });
  v = mul3([1.1271005818144368, -.1413297634984383, -.14132976349843826], [-.11060664309660323, 1.157823702216272, -.11060664309660294], [-.016493938717834573, -.016493938717834257, 1.2519364065950405], v);
  v = v.map(x => Math.pow(Math.max(0, x), 2.2));
  v = mul3([1.6605, -.1246, -.0182], [-.5876, 1.1329, -.1006], [-.0728, -.0083, 1.1187], v);
  return v.map(x => clamp(x, 0, 1));
}
function neutral(c, e) {   // three.js NeutralToneMapping
  let v = c.map(x => x * e);
  const S = .8 - .04, Ds = .15, x = Math.min(v[0], v[1], v[2]), off = x < .08 ? x - 6.25 * x * x : .04;
  v = v.map(q => q - off);
  const peak = Math.max(v[0], v[1], v[2]);
  if (peak < S) return v;
  const d = 1 - S, np = 1 - d * d / (peak + d - S);
  v = v.map(q => q * np / peak);
  const g = 1 - 1 / (Ds * (peak - np) + 1);
  return v.map(q => mix(q, np, g));
}

export function start(X) {
  const { D, cv, box, hero, pin, inter, end, M, touch, still, ready3d, offTop } = X;
  const dev = !!X.dev, hold = dev && /[?&]c3hold/.test(location.search);   // c3hold: draw only when asked (tests)
  const low = touch || innerWidth < 768;
  if (X.cfg) Object.assign(CFG, X.cfg);

  const renderer = new WebGLRenderer({ canvas: cv, antialias: false, alpha: true, depth: false, stencil: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = NoToneMapping;          // the tone mapping happens at the end of the post chain
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMappingExposure = CFG.exposure;
  const DPR = 1;   // like theirs: the canvas draws at one pixel per CSS pixel (soft, photographic edges; light on phones)
  renderer.setPixelRatio(DPR);

  const scene = new Scene();
  // the page's own grey, read from the page (so the canvas always meets it exactly, whatever grey the page uses)
  const BG = (() => { const m = (getComputedStyle(D.documentElement).backgroundColor || '').match(/[\d.]+/g);
    return m && m.length >= 3 && m[3] !== '0' ? m.slice(0, 3).map(Number) : [228, 229, 233]; })();
  const bgLin = new Color();
  const setBg = () => { const v = inverseTone(BG, CFG.tone, CFG.exposure); bgLin.setRGB(v[0], v[1], v[2], LinearSRGBColorSpace); };
  setBg();
  scene.background = bgLin;
  scene.fog = new Fog(bgLin, 900, 1000);   // on only for the ending (far pieces melt into the page grey)
  scene.environmentIntensity = CFG.envI;
  scene.environmentRotation.set(CFG.envRX, CFG.envRY, CFG.envRZ);

  const key = new DirectionalLight(0xffffff, CFG.key);
  const aimKey = () => { key.position.set(CFG.kx, CFG.ky, CZ + CFG.kz - 6); key.target.position.set(0, 0, CZ - 6); key.intensity = CFG.key; key.visible = CFG.key > 0; };
  scene.add(key, key.target);
  const mat = new MeshPhysicalMaterial({ color: CFG.color, roughness: CFG.rough, metalness: 0, specularIntensity: CFG.spec, clearcoat: CFG.cc, clearcoatRoughness: CFG.ccRough });
  const U = { rungTint: { value: CFG.rungTint }, rungRough: { value: CFG.rungRough }, rim: { value: new Vector3(CFG.rimK, CFG.rimP, 0) } };
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao;\nattribute float rung;\nvarying float vAo;\nvarying float vRung;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAo = ao;\nvRung = rung;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float rungTint;\nuniform float rungRough;\nuniform vec3 rim;\nvarying float vAo;\nvarying float vRung;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix( 1.0, rungTint, vRung );')
      .replace('#include <opaque_fragment>', '// the silhouettes turn lighter or darker (rim), like a photographed porcelain piece\noutgoingLight *= 1.0 - rim.x * pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), rim.y );\n#include <opaque_fragment>')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix( roughnessFactor, rungRough, vRung );')
      .replace('#include <aomap_fragment>', [
        'float ambientOcclusion = vAo;',
        'reflectedLight.indirectDiffuse *= ambientOcclusion;',
        '#if defined( USE_CLEARCOAT )',
        '  clearcoatSpecularIndirect *= ambientOcclusion;',
        '#endif',
        '#if defined( USE_ENVMAP ) && defined( STANDARD )',
        '  float dotNVo = saturate( dot( geometryNormal, geometryViewDir ) );',
        '  reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNVo, ambientOcclusion, material.roughness );',
        '#endif'].join('\n'));
  };
  mat.customProgramCacheKey = () => 'zs-helix';

  // geometry: lighter on phones and tablets (fewer segments, still smooth at their size)
  const G = low ? { segTurn: 64, segR: 28, capSeg: 8, rungLenSeg: 5 } : { segTurn: 100, segR: 40, capSeg: 10, rungLenSeg: 6 };
  const shape = () => Object.assign({}, KF.shape, CFG.shape, { aoIn: CFG.aoIn, aoFoot: CFG.aoFoot, aoRung: CFG.aoRung });
  let gHero, gRise, gBit;
  const mkGeo = () => {
    const base = shape();
    gHero = helixGeometry(Object.assign({}, base, G, { turns: KF.hero.turns }));
    gRise = helixGeometry(Object.assign({}, base, G, { turns: KF.rise.turns }));
    gBit = helixGeometry(Object.assign({}, base, G, { turns: KF.bitTurns, segTurn: low ? 44 : 64, segR: low ? 20 : 28, capSeg: 7, rungLenSeg: 4 }));
  };
  mkGeo();

  const mk = g => { const outer = new Group(), inner = new Mesh(g, mat); outer.add(inner); outer.userData.inner = inner; scene.add(outer); return outer; };
  const H1 = mk(gHero), H2 = mk(gRise);
  const FIELD = 6;
  const bits = new InstancedMesh(gBit, mat, FIELD); bits.frustumCulled = false; scene.add(bits);
  // one long lens for every screen (Garri's): world units are vh at the depth of the helix axis (z = 0), so a phone
  // sees the computer's scene scaled to its height and cropped to its width
  const FOV = KF.fov, CZ = .5 / Math.tan(FOV * Math.PI / 360);
  const cam = new PerspectiveCamera(FOV, 1, .02, 40); cam.position.set(0, 0, CZ);
  aimKey();

  // ---------- the post chain ----------
  const composer = new EffectComposer(renderer, { frameBufferType: HalfFloatType, multisampling: 0, stencilBuffer: false });
  composer.addPass(new RenderPass(scene, cam));
  const ao = new N8AOPostPass(scene, cam, 16, 16);
  ao.setQualityMode(low ? 'Medium' : CFG.aoQ);
  ao.configuration.halfRes = low || CFG.aoHalf;
  ao.configuration.gammaCorrection = false;
  ao.configuration.aoRadius = 1;
  ao.configuration.distanceFalloff = CFG.aoFall;
  ao.configuration.intensity = CFG.aoI;
  composer.addPass(ao);
  // full resolution (a half-resolution blur leaves stair-steps along sharp edges where it is upscaled)
  const dof = new DepthOfFieldEffect(cam, { focusDistance: CZ, focusRange: CFG.focusRange, bokehScale: CFG.bokeh, resolutionScale: 1 });
  // our circle of confusion: blur only grows towards the camera (the page grey and anything behind the focus stay sharp,
  // so no dark rims can appear around the helix)
  dof.cocMaterial.fragmentShader = dof.cocMaterial.fragmentShader.replace(
    'gl_FragColor.rg=magnitude*vec2(step(signedDistance,0.0),step(0.0,signedDistance));',
    'gl_FragColor.rg=vec2(smoothstep(0.0,focusRange,focusDistance+viewPosition.z),0.0);');   // planar depth, like a real lens
  const dofPass = new EffectPass(cam, dof);
  composer.addPass(dofPass);
  const smaa = new SMAAEffect({ preset: low ? SMAAPreset.HIGH : SMAAPreset.ULTRA, edgeDetectionMode: EdgeDetectionMode.COLOR });
  const tone = new ToneMappingEffect({ mode: CFG.tone === 'neutral' ? ToneMappingMode.NEUTRAL : ToneMappingMode.AGX });
  const outPass = new EffectPass(cam, smaa, tone);
  outPass.dithering = true;
  composer.addPass(outPass);

  // ---------- light: the studio photo (or, if it cannot load, a small studio made here) ----------
  const pm = new PMREMGenerator(renderer);
  let envReady = false;
  const useEnv = tex => {
    if (scene.environment) scene.environment.dispose();
    scene.environment = tex; envReady = true; dirty = true; kick();
  };
  const fallbackEnv = () => { if (!envReady) useEnv(pm.fromScene(new RoomEnvironment(), .04).texture); };
  new HDRLoader().setDataType(HalfFloatType).load(X.env, tex => {
    tex.mapping = EquirectangularReflectionMapping;
    useEnv(pm.fromEquirectangular(tex).texture); tex.dispose();
  }, undefined, fallbackEnv);
  setTimeout(fallbackEnv, 8000);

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
      composer.setSize(vw, vh, false);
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

  // ---------- poses: Garri's, measured (poses.js), in vh at the axis depth; x right, y down from the screen centre ----------
  const DEG = Math.PI / 180, idle = (dev && /[?&]c3noidle/.test(location.search)) ? 0 : KF.idle;
  const UP = new Vector3(0, 1, 0), m4 = new Matrix4(), q4 = new Quaternion(), q5 = new Quaternion(), v4 = new Vector3(), s4 = new Vector3(), d4 = new Vector3();
  // Act 1, hero (s = scroll in vh): one big helix on a fixed diagonal, its lower left leaning towards the camera; it turns
  // on its own and, with the scroll, slides down-left along its axis and drifts up-left until it has left the screen
  function poseHero(s, t) {
    const P = KF.hero, a = P.ang * DEG, tl = P.tilt * DEG, vx = Math.sin(a), vy = -Math.cos(a);   // v: across, to the lower right
    const v = P.v0 - P.dv * s, uTop = P.u0 - P.du * s;
    H1.position.set(P.x + vx * v, -(P.y) + vy * v, 0);
    H1.rotation.set(-tl, 0, a - Math.PI / 2, 'ZXY');
    H1.scale.setScalar(P.R);
    const inner = H1.userData.inner;
    inner.rotation.y = P.ph + t * idle + P.spin * s;
    inner.position.y = uTop / (P.R * Math.cos(tl)) - gHero.userData.len / 2;
  }
  // Act 2, the rise (q = 0: just below the screen .. 1: just above it): straight up at a constant speed, axis vertical at
  // the centre, the same size all the way, a turn and a bit per act on top of the idle turn
  function poseRise(q, t) {
    const P = KF.rise, L = gRise.userData.len * P.R, cy = 1 + L / 2 - (1 + L) * q;   // from the top, in vh
    H2.position.set(0, .5 - cy, 0); H2.rotation.set(0, 0, 0); H2.scale.setScalar(P.R);
    H2.userData.inner.rotation.y = P.ph + t * idle + TAU * P.spinAct * q; H2.userData.inner.position.y = 0;
  }
  function measurePoses() {}
  // Act 3, the ending: six still pieces fixed on the screen around the last call to action, their inner ends around an
  // empty middle and their outer ends running off the edges (a phone sees the middle of the same ring)
  let F = [], maxY = 1;
  function layoutField() {
    maxY = Math.max(1, D.documentElement.scrollHeight - innerHeight);
    const R = KF.bitR, half = gBit.userData.len * R / 2;
    F = KF.field.map(f => {
      const ang = f[2] * DEG, lean = f[3] * DEG;
      d4.set(Math.cos(ang) * Math.cos(lean), Math.sin(ang) * Math.cos(lean), Math.sin(lean));
      v4.set(f[0], -f[1], f[5]).addScaledVector(d4, half);
      q4.setFromUnitVectors(UP, d4).multiply(q5.setFromAxisAngle(UP, f[4]));
      return { m: new Matrix4().compose(v4, q4, s4.setScalar(R)), z: v4.z };
    });
    F.forEach((f, i) => bits.setMatrixAt(i, f.m));
    bits.count = F.length;
    bits.instanceMatrix.needsUpdate = true;
  }
  function poseField() {}
  // ---------- focus and AO follow whatever is on screen ----------
  // the AO radius is a share of the on-screen helix size, so the hero, the rise and the small pieces all shade alike;
  // the focus sits a little in front of the helix centre and the blur grows towards the camera
  function lensFor(heroOn, riseOn, endOn) {
    let rad, focus;
    if (heroOn) rad = KF.hero.R; else if (riseOn) rad = KF.rise.R; else rad = KF.bitR;
    focus = CZ - CFG.focusShift * rad;   // every act keeps its helix axis at z = 0
    ao.configuration.aoRadius = CFG.aoR * rad;
    dof.cocMaterial.focusDistance = focus;
    dof.cocMaterial.focusRange = CFG.focusRange * rad;
    dof.bokehScale = CFG.dof ? CFG.bokeh * DPR * (heroOn || riseOn ? 1 : CFG.fieldBokeh) : 0;   // the ending's pieces are nearly all in focus
  }

  // ---------- one loop for the whole page: it only draws while a helix is on screen and something moves ----------
  const S = { h: 0, i: 0 };
  let raf = 0, last = 0, dirty = true, drawn = false, t = 0, frozen = false, frames = 0, jsMs = 0;
  const kick = () => { if (!raf && !D.hidden) raf = requestAnimationFrame(frame); };
  // under the loading screen only the first frame is drawn (it tells the loader we are ready); the rest waits for it to lift
  let veiled = D.documentElement.classList.contains('loading');
  addEventListener('zs:shown', () => { veiled = false; last = 0; dirty = true; kick(); });
  const RATE = touch ? 9 : 11, HERO_END = 1.3;   // by 1.3 vh of scroll the hero helix has left every screen
  let lastOp = 1;
  // the ending's pieces are a little lighter than the big helix (theirs: median 191 against 182): a touch of the page grey
  const fogFor = on => { scene.fog.near = on ? 0 : 900; scene.fog.far = on ? CZ / CFG.fieldFog : 1000; };
  function frame(now) {
    raf = 0;
    if (frozen || !envReady || (veiled && drawn)) return;
    const t0 = performance.now();
    const dt = last ? Math.min(.05, (now - last) / 1000) : 1 / 60; last = now;
    const y = scrollY;
    const tH = clamp((y - M.hero.top) / vh, 0, 2);   // the hero runs on scroll in vh (Garri's rates), not on the pin's length
    const tI = clamp((y + M.vis - M.inter.top) / (M.inter.h + M.vis), 0, 1);
    const k = 1 - Math.exp(-dt * RATE);
    S.h += (tH - S.h) * k; if (Math.abs(tH - S.h) < 2e-4) S.h = tH;
    S.i += (tI - S.i) * k; if (Math.abs(tI - S.i) < 2e-4) S.i = tI;
    const heroOn = S.h < HERO_END;
    const qI = clamp((S.i - .16) / .68, 0, 1), riseOn = qI > 0 && qI < 1;   // it moves a little faster than the words
    // the ending: fixed on the screen from the moment its section reaches the bottom of the screen, faded in over the
    // first 5% of the act (like theirs: still, no scroll motion, no idle turn)
    const fIn = (y + M.vis - M.end.top) / Math.max(1, .05 * (maxY - M.end.top + M.vis));
    const endOn = fIn > 0;
    const op = endOn && !heroOn && !riseOn ? Math.min(1, fIn) : 1;
    if (op !== lastOp) { lastOp = op; box.style.opacity = op < 1 ? op.toFixed(3) : ''; }
    const on = heroOn || riseOn || endOn;
    if (on) t += dt;
    H1.visible = heroOn; H2.visible = riseOn; bits.visible = endOn;
    if (on) {
      if (heroOn) poseHero(S.h, t);
      if (riseOn) poseRise(qI, t);
      fogFor(endOn && !heroOn && !riseOn);
      lensFor(heroOn, riseOn, endOn);
      jsMs = performance.now() - t0;
      composer.render(dt);
      drawn = true; frames++;
    } else if (drawn) { renderer.setRenderTarget(null); renderer.clear(); drawn = false; frames++; }
    dirty = false;
    ready3d();   // the loader waits for this (after the very first frame)
    const moving = S.h !== tH || S.i !== tI;
    if (!hold && (heroOn || riseOn || moving)) kick();   // the ending is still: it only redraws on scroll
  }
  addEventListener('scroll', () => { dirty = true; kick(); }, { passive: true });
  D.addEventListener('visibilitychange', () => { if (!D.hidden) { last = 0; kick(); } });
  // phones and tablets: the address bar showing or hiding only changes the height; nothing on the page moves with it
  addEventListener('resize', () => { if (!touch || innerWidth !== lastW) measure(); });
  addEventListener('zs:remeasure', measure);
  if (window.ResizeObserver) new ResizeObserver(() => measure()).observe(D.body);
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(measure);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); frozen = true; box.style.display = 'none'; still(true); }, false);

  measure();
  // compile every shader now (the instanced pieces use their own), so the first scroll into an act never stutters
  H1.visible = H2.visible = bits.visible = true; poseHero(0, 0); poseRise(.5, 0);
  renderer.compile(scene, cam);

  const api = window.__c3 = { M, S, KF, info: () => renderer.info.render, get frames() { return frames; },
    stats: () => ({ tier: low ? 'low' : 'high', dpr: DPR, size: [renderer.domElement.width, renderer.domElement.height], jsMs: +jsMs.toFixed(3),
      tris: { hero: gHero.index.count / 3, rise: gRise.index.count / 3, piece: gBit.index.count / 3, field: gBit.index.count / 3 * FIELD },
      passes: composer.passes.map(p => p.name), aoHalf: ao.configuration.halfRes, ao: ao.configuration.aoSamples + '/' + ao.configuration.denoiseSamples,
      calls: renderer.info.render.calls, programs: renderer.info.programs.length }) };
  if (dev) Object.assign(api, { CFG, renderer, scene, cam, mat, composer, ao, dof, smaa, tone, outPass,
    rebake() {
      renderer.toneMappingExposure = CFG.exposure; setBg(); scene.fog.color.copy(bgLin);
      scene.environmentIntensity = CFG.envI; scene.environmentRotation.set(CFG.envRX, CFG.envRY, CFG.envRZ);
      aimKey(); dofPass.enabled = CFG.dof > 0; ao.enabled = CFG.aoI > 0;
      mat.color.set(CFG.color); mat.roughness = CFG.rough; mat.specularIntensity = CFG.spec; mat.clearcoat = CFG.cc; mat.clearcoatRoughness = CFG.ccRough;
      U.rim.value.set(CFG.rimK, CFG.rimP, 0); U.rungTint.value = CFG.rungTint; U.rungRough.value = CFG.rungRough;
      ao.configuration.distanceFalloff = CFG.aoFall; ao.configuration.intensity = CFG.aoI;
      tone.mode = CFG.tone === 'neutral' ? ToneMappingMode.NEUTRAL : ToneMappingMode.AGX;
      dirty = true; kick();
    },
    reshape() {
      [gHero, gRise, gBit].forEach(g => g.dispose()); mkGeo();
      H1.userData.inner.geometry = gHero; H2.userData.inner.geometry = gRise; bits.geometry = gBit;
      measure();
    },
    kick() { dirty = true; kick(); },
    setClock(T) { t = T; dirty = true; kick(); },
    loadEnv(url, done) {
      new HDRLoader().setDataType(HalfFloatType).load(url, tex => {
        tex.mapping = EquirectangularReflectionMapping; useEnv(pm.fromEquirectangular(tex).texture); tex.dispose(); if (done) done(true);
      }, undefined, () => done && done(false));
    },
    // the still pictures shown instead of the canvas (reduced motion, no WebGL) are rendered from this same scene
    freeze(kind) {
      frozen = true;
      renderer.setPixelRatio(window.devicePixelRatio || 1); composer.setSize(vw, vh, false);
      H1.visible = kind === 'hero'; H2.visible = kind === 'rise'; bits.visible = kind === 'field';
      fogFor(kind === 'field');
      if (kind === 'hero') poseHero(0, 0);
      if (kind === 'rise') poseRise(.5, 0);
      if (kind === 'field') layoutField();
      lensFor(kind === 'hero', kind === 'rise', kind === 'field');
      composer.render(1 / 60);
    } });
  kick();
  return api;
}

window.ZSHelix = { start, CFG };
