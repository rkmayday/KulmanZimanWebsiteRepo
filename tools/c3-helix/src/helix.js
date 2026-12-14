/* Ziman Sites, concept 3 "DNA": the helix engine. Built into assets/c3/helix.js by esbuild (see build.sh); the page's
   own script (assets/zs-c3.js) loads it and calls ZSHelix.start().
   Everything you see is made here: the double helix is procedural geometry, lit by a CC0 studio photo (Poly Haven,
   turned grey and self-hosted as assets/c3/studio.hdr). three.js (MIT), postprocessing (Zlib) and N8AO (CC0) are bundled
   in, nothing loads from a CDN.
   Look: a satin porcelain material in that studio light, screen-space ambient occlusion (N8AO) for the soft greys where
   rungs meet the strands and strands pass each other, a depth of field that keeps the middle of the helix sharp and
   softens what is nearest the camera, SMAA on the edges, AgX tone mapping, and a background that comes out exactly as
   the page grey (read from the page itself) so the canvas has no edge anywhere.
   Two tiers: "high" (mouse and a wide window: the full post chain) and "low" (touch or a narrow window: the scene in one
   4x multisampled pass with the soft shadows baked into the geometry, then one cheap pass that softens what is nearest
   the camera from the mipmaps and tone maps; one direct pass where float buffers are missing). The high tier draws at up to 1.25 pixels per
   CSS pixel (Garri's edges are as soft), the low tier at up to 1.5.
   Rebuild: tools/c3-helix/build.sh (it writes assets/c3/helix/helix.js; always rebuild after editing these sources). */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh, BufferGeometry, BufferAttribute,
  MeshPhysicalMaterial, Color, Vector3, Matrix4, Quaternion, Euler, PMREMGenerator, HalfFloatType,
  LinearSRGBColorSpace, SRGBColorSpace, DirectionalLight, NoToneMapping, AgXToneMapping, NeutralToneMapping, EquirectangularReflectionMapping,
  WebGLRenderTarget, OrthographicCamera, PlaneGeometry, ShaderMaterial, LinearMipmapLinearFilter, LinearFilter,
} from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  EffectComposer, RenderPass, EffectPass, DepthOfFieldEffect, SMAAEffect, SMAAPreset, EdgeDetectionMode,
  ToneMappingEffect, ToneMappingMode,
} from 'postprocessing';
import { N8AOPostPass } from 'n8ao';
import { helixGeometry, SHAPE } from './geo.js';
import { KF, curve } from './poses.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const mix = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const TAU = Math.PI * 2;

// ---------- the look: every number that shapes it, in one place ----------
export const CFG = {
  // shape (helix radius 1): thick round backbones, thin rungs, a long pitch, many rungs (Garri's proportions)
  pitch: 4.9, a: .2, b: .215, sq: 2.3, capSq: 3, rungTurn: 17, rungR: .05, rungSq: 2,
  // material: satin porcelain, a touch cool
  color: 0xf4f5f8, rough: .45, spec: .5, cc: 0, ccRough: .3, rungTint: 1, rungRough: .5,
  // light: the studio photo, turned so the soft boxes sit up and to the left
  envI: .54, envRX: 0, envRY: 1, envRZ: 0, exposure: 1.0, tone: 'agx',
  // low tier (phones, tablets): no N8AO, so the baked self-shadow (lowAoBake: how much of it) does that job, with its
  // own light level so the tones land on Garri's phone frames
  lowExposure: 1.0, lowEnvI: .75, lowAoBake: 1, lowAoDirect: .85, lowKeyK: .6,
  // ... and per act (the phone crops into the big hero's shadow side, and sees the rise without screen-space AO)
  lowHeroK: 1.2, lowRiseK: .66, lowFieldK: .85,
  // ... and the hero's own baked contact shading on phones (soft, even greys where rungs meet the strands and strands
  // cross; Q2: smaller and lighter, Garri's darkest hero greys sit at ~130, never below)
  lowHeroAoIn: .5, lowHeroAoFoot: .4,
  // high tier: the same per act, as a gain on the light (its background goes through the tone mapper, so it keeps one exposure)
  highHeroK: 1.0, highRiseK: .85,
  // ... and the balance of the key light against the studio photo, and the rim, per act (both tiers): the hero wants
  // the key's broad gradient across its big strands, the rise a softer, fuller light with a brighter grazing rim
  heroKeyK: 1.6, heroEnvK: .8, riseKeyK: .6, riseEnvK: 1, rimHero: 0, rimRise: -1.6,
  // ... and the hero's own satin (Garri's big strands carry long soft light bands, with darker flanks): a little more
  // specular at a lower roughness, the studio photo turned so its soft boxes run along the strands, and darker silhouettes
  heroSpec: .85, heroRough: .34, heroEnvRY: -.6,
  // the high tier's pixel ratio: Garri draws at 1 and lets the browser scale it up, so its edges are soft (SPEC 5)
  highDpr: 1.25,
  // ambient occlusion (N8AO), as a share of the on-screen helix radius
  aoR: .55, aoFall: 1, aoI: 2.4, aoIHero: 1.4, aoIRise: 1.5, aoRHero: 1.0, aoHalf: false, aoQ: 'High',
  // low tier: a cheap near blur (Garri's phone softens the strand nearest the camera too): each pixel's blur weight
  // comes from its own depth (written with the colour), and one last pass mixes in a soft copy taken from the mipmaps
  // (lowNear: how much, lowNearLod: how soft, lowNearSpread: how far a near edge softens over what lies behind it; 0
  // turns it off). Q2: 13 taps from a finer level (1.9, was 8 from 2.2) and a wider spread, so no stair-steps
  lowNear: 1, lowNearLod: 1.9, lowNearSpread: 2.6,
  // depth of field: blur grows from the focus (the helix centre) towards the camera
  // (focusRange and focusShift in helix radii; the ending's pieces blur less: fieldBokeh)
  dof: 1, bokeh: 4.5, focusRange: 1.5, focusShift: 0, fieldBokeh: .35,
  // the baked self-shadow (inner faces, rung feet)
  aoIn: .92, aoFoot: .18, aoRung: .85,
  shape: {},
  // a soft key light from the front, a little up and to the right (the studio photo does the rest)
  key: 1.4, kx: 3, ky: 2, kz: 5,
  // the silhouettes turn lighter (Garri: faces turned to the camera ~180, grazing faces ~210)
  rimK: -.8, rimP: 2,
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
  // two tiers. "high" (mouse and a wide window): the full post chain (N8AO ambient occlusion at full resolution, depth of
  // field, SMAA, AgX). "low" (touch or a narrow window, i.e. phones and tablets): the scene in ONE 4x multisampled pass,
  // the soft shadows baked into the geometry, then one full-screen pass for a near blur taken from the mipmaps (no depth
  // buffer reads, so no sharp-edge notches where a blur meets an in-focus rung) and AgX (light enough for an iPhone 12
  // at 1.5 pixels per CSS pixel)
  const low = touch || innerWidth < 768;
  // phones (Ryder, Dec 10: "at the top it's WAY too zoomed in... zoom it out more at the top and a little in the other
  // parts"): the one-lens scene is cropped to a phone's width, so every helix looked huge. On a phone each act is drawn
  // smaller: the hero at .45 of its size (with more turns, so it is just as long and its path stays the same), the rise
  // at .8 and the ending's pieces at .85
  const PH = innerWidth < 768, ZH = PH ? .45 : 1, ZR = PH ? .8 : 1, ZB = PH ? .85 : 1, ZV = PH ? .4 : 1;  // ZV: a phone keeps the hero's drift across its axis small, so it stays crossing the screen instead of leaving by the top left
  // how fast the helices turn (Ryder, Dec 11: "it SPINS too quick"): phones 80% slower, computers 35% slower (tablets as before).
  // Scales every turn: the idle turn, the turn with the scroll, the hero's entrance glide and the ending's pieces
  const SPINK = PH ? .2 : touch ? 1 : .65;
  // phones, Dec 12 (Ryder: the first strand scrolls "much slower, but it needs to spin just as much as it originally did";
  // the second "spin 20% more"): the hero spins as before Dec 11 (x1), the rise x0.24 (was x0.2)
  const SPINH = PH ? 1 : SPINK, SPINR = PH ? .24 : SPINK;
  // (Dec 12, Ryder: past the first strand "when i scroll the dna should spin 35% more only as i scroll": phones, the hero's
  // scroll-driven turn x1.35; the idle turn stays)
  const SCRH = PH ? 1.35 : 1;
  if (X.cfg) Object.assign(CFG, X.cfg);
  // Dec 14 (Ryder OK'd it: "Yes, match Garri (1x)"): touch screens draw at 1x like garrizmudze.com, whose iPhone canvas
  // is 390x664 on a 3x screen; ours at 1.5x was 2.25x the pixels every frame and lagged. Computers unchanged.
  const DPR = Math.min(window.devicePixelRatio || 1, touch ? 1 : low ? 1.5 : CFG.highDpr);
  // low tier with the near blur (NB): the scene is drawn into a multisampled half-float target, then one pass blurs,
  // tone maps and writes the canvas. It needs float colour buffers (every WebGL 2 phone of the last years has them);
  // without, the low tier draws straight to the canvas as before
  // Dec 12 (Ryder on iPhone: "The dna is so laggy", the whole page stuttering): touch screens never use the near blur,
  // so they draw straight to the canvas (4x MSAA, the same resolution) instead of through a multisampled half-float
  // target and a second full-screen pass: far less GPU work per frame. The rise's edge fade is a CSS mask (edgeFade)
  const NB = low && !touch && CFG.lowNear > 0 && (() => {
    try { const c = D.createElement('canvas').getContext('webgl2'), ok = !!(c && c.getExtension('EXT_color_buffer_float'));
      const l = c && c.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); return ok; } catch (e) { return false; }
  })();

  const renderer = new WebGLRenderer({ canvas: cv, antialias: low && !NB, alpha: true, depth: low, stencil: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  // high: the tone mapping happens at the end of the post chain; low: in the material (NB: in its last pass)
  renderer.toneMapping = low ? (CFG.tone === 'neutral' ? NeutralToneMapping : AgXToneMapping) : NoToneMapping;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMappingExposure = low && !NB ? CFG.lowExposure : CFG.exposure;
  renderer.setPixelRatio(DPR);

  const scene = new Scene();
  // the page's own grey, read from the page (so the canvas always meets it exactly, whatever grey the page uses)
  const BG = (() => { const m = (getComputedStyle(D.documentElement).backgroundColor || '').match(/[\d.]+/g);
    return m && m.length >= 3 && m[3] !== '0' ? m.slice(0, 3).map(Number) : [221, 221, 222]; })();
  // high: the background goes through the tone mapper, so it is set to the colour that comes out of it as the page grey;
  // low: the clear colour is never tone mapped, so it is the page grey itself
  const bgLin = new Color(), bgOut = new Color().setRGB(BG[0] / 255, BG[1] / 255, BG[2] / 255, SRGBColorSpace);
  const U = { rungTint: { value: CFG.rungTint }, rungRough: { value: CFG.rungRough }, rim: { value: new Vector3(CFG.rimK, CFG.rimP, 0) },
    lift: { value: KF.lift }, liftColor: { value: new Vector3() },
    aoDirect: { value: 0 }, expo: { value: 1 }, nearF: { value: 1 }, nearR: { value: 1 }, nearK: { value: 0 } };
  // the hero's near blur only where the helix crosses the words in the bottom left corner (Ryder Dec 11: "the blur should
  // only be when infering with the words in the BOTTOM CORNER, not the center"): a soft-edged screen rectangle in uv
  // (x0, y0, x1, y1, y up) around the intro text, running out past the screen's left and bottom edges; zsMaskOn 0: no mask
  const MK = { zsMask: { value: [-1, -1, 2, 2] }, zsFeather: { value: [.1, .1] }, zsMaskOn: { value: 0 } };
  const MASK_GLSL = 'uniform vec4 zsMask;uniform vec2 zsFeather;uniform float zsMaskOn;' +
    'float zsM(vec2 p){vec2 a=smoothstep(zsMask.xy-zsFeather,zsMask.xy,p),b=1.0-smoothstep(zsMask.zw,zsMask.zw+zsFeather,p);' +
    'return mix(1.0,a.x*a.y*b.x*b.y,zsMaskOn);}';
  const setBg = () => {
    const v = inverseTone(BG, CFG.tone, low && !NB ? CFG.lowExposure : CFG.exposure);
    bgLin.setRGB(v[0], v[1], v[2], LinearSRGBColorSpace); U.liftColor.value.set(bgLin.r, bgLin.g, bgLin.b);
  };
  setBg();
  scene.background = low && !NB ? bgOut : bgLin;
  scene.environmentIntensity = low ? CFG.lowEnvI : CFG.envI;
  scene.environmentRotation.set(CFG.envRX, CFG.envRY, CFG.envRZ);

  const key = new DirectionalLight(0xffffff, CFG.key);
  const aimKey = () => { key.position.set(CFG.kx, CFG.ky, CZ + CFG.kz - 6); key.target.position.set(0, 0, CZ - 6); key.intensity = CFG.key; key.visible = CFG.key > 0; };
  scene.add(key, key.target);
  const mat = new MeshPhysicalMaterial({ color: CFG.color, roughness: CFG.rough, metalness: 0, specularIntensity: CFG.spec, clearcoat: CFG.cc, clearcoatRoughness: CFG.ccRough, dithering: low });
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao;\nattribute float rung;\nvarying float vAo;\nvarying float vRung;\nvarying float vInst;')
      // USE_INSTANCING is only defined for the vertex stage, so the ending's pieces tell the fragment stage through vInst
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAo = ao;\nvRung = rung;\n#ifdef USE_INSTANCING\nvInst = 1.0;\n#else\nvInst = 0.0;\n#endif');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float rungTint;\nuniform float rungRough;\nuniform vec3 rim;\nuniform float lift;\nuniform vec3 liftColor;\nuniform float expo;\nuniform float nearF;\nuniform float nearR;\nuniform float nearK;\nuniform float aoDirect;\nvarying float vAo;\nvarying float vRung;\nvarying float vInst;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix( 1.0, rungTint, vRung );')
      .replace('#include <opaque_fragment>', [
        '// the silhouettes turn lighter or darker (rim), like a photographed porcelain piece',
        'outgoingLight *= 1.0 - rim.x * pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), rim.y );',
        '// the ending\'s pieces (the only instanced mesh): a touch of the page grey, lighter and softer than the big helix',
        'outgoingLight = mix( outgoingLight, liftColor, lift * vInst );',
        '// low tier near blur: the exposure is applied here (the last pass tone maps at 1, so the page grey stays exact), and',
        '// the blur weight goes into alpha (1: sharp, the background included; lower: nearer the camera than the focus)',
        'outgoingLight *= expo;',
        '// low tier: the baked contact shading also darkens the direct light a little (no screen-space AO there)',
        'outgoingLight *= mix( 1.0, vAo, aoDirect );',
        '#include <opaque_fragment>',
        'gl_FragColor.a = 1.0 - nearK * clamp( ( nearF - vViewPosition.z ) / nearR, 0.0, 1.0 );'].join('\n'))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix( roughnessFactor, rungRough, vRung );')
      .replace('#include <aomap_fragment>', [
        'float ambientOcclusion = mix( 1.0, vAo, aoBake );',
        'reflectedLight.indirectDiffuse *= ambientOcclusion;',
        '#if defined( USE_CLEARCOAT )',
        '  clearcoatSpecularIndirect *= ambientOcclusion;',
        '#endif',
        '#if defined( USE_ENVMAP ) && defined( STANDARD )',
        '  float dotNVo = saturate( dot( geometryNormal, geometryViewDir ) );',
        '  reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNVo, ambientOcclusion, material.roughness );',
        '#endif'].join('\n'))
      .replace('uniform float lift;', 'uniform float lift;\nuniform float aoBake;');
    sh.uniforms.aoBake = U.aoBake;
  };
  U.aoBake = { value: low ? CFG.lowAoBake : 1 };
  U.aoDirect.value = low ? CFG.lowAoDirect : 0;
  mat.customProgramCacheKey = () => 'zs-helix';

  // geometry: Garri's tessellation (about 112 steps per turn and 20 around: smooth shading, but big silhouettes keep
  // their slight polygon steps); the ending's small pieces need less
  const G = low ? { segTurn: 96, segR: 20, capSeg: 6, rungLenSeg: 4 } : { segTurn: 112, segR: 20, capSeg: 8, rungLenSeg: 5 };
  const shape = () => Object.assign({}, KF.shape, CFG.shape, { aoIn: CFG.aoIn, aoFoot: CFG.aoFoot, aoRung: CFG.aoRung });
  let gHero, gRise, gBit;
  const mkGeo = () => {
    const base = shape();
    gHero = helixGeometry(Object.assign({}, base, G, { turns: KF.hero.turns / ZH }, KF.hero.shape || null, KF.hero.ext ? { ext: KF.hero.ext } : null, low ? { aoIn: CFG.lowHeroAoIn, aoFoot: CFG.lowHeroAoFoot } : null));
    gRise = helixGeometry(Object.assign({}, base, G, { turns: KF.rise.turns }, KF.rise.ext ? { ext: KF.rise.ext } : null));
    gBit = helixGeometry(Object.assign({}, base, KF.bitShape, { turns: KF.bitTurns, segTurn: low ? 56 : 96, segR: low ? 14 : 16, capSeg: low ? 4 : 6, rungLenSeg: low ? 2 : 3 }));
  };
  mkGeo();

  const mk = g => { const outer = new Group(), inner = new Mesh(g, mat); outer.add(inner); outer.userData.inner = inner; scene.add(outer); return outer; };
  const H1 = mk(gHero), H2 = mk(gRise);
  const FIELD = KF.field.length;
  const bits = new InstancedMesh(gBit, mat, FIELD); bits.frustumCulled = false; scene.add(bits);
  // one long lens for every screen (Garri's): world units are vh at the depth of the helix axis (z = 0), so a phone
  // sees the computer's scene scaled to its height and cropped to its width
  const FOV = KF.fov, CZ = .5 / Math.tan(FOV * Math.PI / 360);
  const cam = new PerspectiveCamera(FOV, 1, .02, 40); cam.position.set(0, 0, CZ);
  aimKey();
  // phones and tablets: the ending's pieces are NOT drawn in the fixed canvas. On a touch screen the page scrolls on the
  // compositor (momentum) while scroll events and rAF come late and in bursts, so anything drawn in a fixed canvas at a
  // scroll-derived offset trails and snaps against the words: it shakes. The field is still, so this same renderer draws
  // it once (and again only when the screen's width, the text block or the light changes) and copies it into a canvas
  // inside the ending's own section (.c3-endf), which the browser scrolls natively: it rides in with the section, then
  // stays put (CSS sticky) while the section leaves. EP: how far above the section it shows (faded in by the CSS, like
  // the computer's mask)
  // Computers too (Dec 11, Ryder: "when u scroll through the bottom part of home its laggy. and the backgrounds words and
  // everything dont just flow"): with smooth scrolling the pieces in the fixed canvas trailed the words by a frame whenever
  // a frame ran long; drawn into the section's own canvas they move with the words on the compositor. Same look and size.
  const ecv = end ? end.querySelector('.c3-endf canvas') : null, ectx = ecv && ecv.getContext('2d');
  let TE = !!ectx;
  const EP = 80;
  let fieldKey = '';
  if (TE) D.documentElement.classList.add('c3-endlive');
  // Dec 12 (Ryder, filmed on his iPhone: "The dna on phone scrolls through like dogshit"): the hero and the rise had the
  // same trouble the ending had. TP (touch screens): they are no longer drawn in the fixed canvas either. The one WebGL
  // canvas moves (the context survives a move) into the act's own holder, which the browser scrolls natively:
  // - the hero: a sticky box in the hero section, exactly as tall as the pinned headline (.c3-pin), so the picture stays
  //   put with the headline while it is pinned and then scrolls away with it, in step, on the compositor;
  // - the rise: a box in the page (behind every section, like the fixed canvas), placed each frame around where the helix
  //   is, so the browser carries it with the words and only the helix's own extra speed (it rises a little faster than
  //   the words) comes from here.
  // The scroll the poses follow (SY below) is no longer eased in screen space: iOS hands scrollY to the page in steps
  // (about every 120 ms in Ryder's videos, while the words glide on the compositor), and each step is now spread
  // evenly over the time it took to come, so the pose glides at the scroll's own pace (no sawtooth, no long trail).
  // The hero's canvas is FH tall: the screen plus XT above and XB below (Safari 26 shows the page under its bars, where a
  // fixed canvas ended in a straight edge). The rise's is FR tall (1.7 screens, see riseAt): it is placed from a scroll the
  // page may already be past (iOS), so it runs on well past the screen on both sides, and its own top and bottom rows
  // fade into the page grey (EF px), so even a scroll that outran it never shows a straight cut through the helix.
  // The rise's fade under the solid menu bar is a fixed layer (rf, between the canvas and the words), so it stays put on
  // the screen whatever the canvas does.
  // Dec 14 (Ryder, filmed on his iPhone: the DNA vanished a moment into the first swipe and the page reloaded at the top;
  // "look at how garrizmudze.com does it, theirs is perfect"): Garri's phone site keeps ONE fixed, full-screen canvas
  // behind the page, never moved or resized while scrolling, and eases the 3D toward the scroll. Moving this canvas between
  // holders and resizing it to 1.7 screens (TP) is off: phones now take the same fixed-canvas path as computers
  // (eased progress, RATE), like Garri's. The TP code stays below, unused, in case it is ever wanted again.
  const TP = false && touch && !!(hero && pin && inter);
  let hc = null, rc = null, rf = null, at = null, RT0 = 0, GS = 1, XT = 0, XB = 0, FH = 0, FR = 0, EF = 0, NAVB = 72, szKey = '', RX = 0;
  if (TP) {
    hc = D.createElement('div'); hc.className = 'c3-heroc'; hc.setAttribute('aria-hidden', 'true'); hc.appendChild(D.createElement('i'));
    hero.insertBefore(hc, hero.firstChild);
    rc = D.createElement('div'); rc.className = 'c3-risec'; rc.setAttribute('aria-hidden', 'true');
    box.parentNode.insertBefore(rc, box.nextSibling);
    rf = D.createElement('i'); rf.className = 'c3-risef'; rf.setAttribute('aria-hidden', 'true');
    box.parentNode.insertBefore(rf, rc.nextSibling);
  }

  // ---------- the post chain (high tier only) ----------
  let composer = null, ao = null, dof = null, dofPass = null, smaa = null, tone = null, outPass = null;
  if (!low) {
    composer = new EffectComposer(renderer, { frameBufferType: HalfFloatType, multisampling: 0, stencilBuffer: false });
    composer.addPass(new RenderPass(scene, cam));
    ao = new N8AOPostPass(scene, cam, 16, 16);
    ao.setQualityMode(CFG.aoQ);
    ao.configuration.halfRes = CFG.aoHalf;
    ao.configuration.gammaCorrection = false;
    ao.configuration.aoRadius = 1;
    ao.configuration.distanceFalloff = CFG.aoFall;
    ao.configuration.intensity = CFG.aoI;
    composer.addPass(ao);
    // full resolution (a half-resolution blur leaves stair-steps along sharp edges where it is upscaled)
    dof = new DepthOfFieldEffect(cam, { focusDistance: CZ, focusRange: CFG.focusRange, bokehScale: CFG.bokeh, resolutionScale: 1 });
    // our circle of confusion: blur only grows towards the camera (the page grey and anything behind the focus stay sharp,
    // so no dark rims can appear around the helix)
    dof.cocMaterial.fragmentShader = dof.cocMaterial.fragmentShader.replace('varying vec2 vUv;', 'varying vec2 vUv;' + MASK_GLSL).replace(
      'gl_FragColor.rg=magnitude*vec2(step(signedDistance,0.0),step(0.0,signedDistance));',
      'gl_FragColor.rg=vec2(smoothstep(0.0,focusRange,focusDistance+viewPosition.z)*zsM(vUv),0.0);');   // planar depth, like a real lens
    Object.assign(dof.cocMaterial.uniforms, MK);
    dofPass = new EffectPass(cam, dof);
    composer.addPass(dofPass);
    // Less GPU work per frame, the same pixels (Dec 11 scroll lag; checked byte for byte against the full update):
    // 1. our CoC never blurs anything behind the focus (.g is always 0), so the far-field passes (mask, far base, far fill)
    //    only ever wrote zeros: they are skipped and the far target is cleared to transparent black once (and after a resize);
    // 2. in the hero the near blur is masked to the bottom-left text corner (zsM), so the CoC blur and the near bokeh are
    //    only drawn inside that corner plus a 160 px margin (more than their spread); outside it their targets stay cleared
    //    (cleared again whenever that corner moves or the size changes)
    const dofT = [dof.renderTargetCoCBlurred, dof.blurPass.renderTargetA, dof.blurPass.renderTargetB, dof.renderTarget, dof.renderTargetNear];
    const clr = new Color();
    let farKey = '', scKey = '';
    const clearTo0 = (rr, ts) => { const a = rr.getClearAlpha(); rr.getClearColor(clr); rr.setClearColor(0x000000, 0);
      ts.forEach(t => { const st = t.scissorTest; t.scissorTest = false; rr.setRenderTarget(t); rr.clear(true, false, false); t.scissorTest = st; });
      rr.setClearColor(clr, a); };
    dof.update = function (rr, inputBuffer) {
      if (this.target !== null) this.cocMaterial.focusDistance = this.calculateFocusDistance(this.target);
      const far = this.renderTargetFar, fk = far.width + 'x' + far.height;
      if (fk !== farKey) { farKey = fk; clearTo0(rr, [far]); }
      if (MK.zsMaskOn.value) {
        const m = MK.zsMask.value, f = MK.zsFeather.value, pad = 160, rect = [];
        let k = '';
        dofT.forEach(t => { const W = t.width, H = t.height, sx = W / this.renderTargetCoC.width, sy = H / this.renderTargetCoC.height;
          const x0 = Math.max(0, Math.floor((m[0] - f[0]) * W - pad * sx)), y0 = Math.max(0, Math.floor((m[1] - f[1]) * H - pad * sy));
          const x1 = Math.min(W, Math.ceil((m[2] + f[0]) * W + pad * sx)), y1 = Math.min(H, Math.ceil((m[3] + f[1]) * H + pad * sy));
          rect.push([x0, y0, Math.max(0, x1 - x0), Math.max(0, y1 - y0)]); k += W + 'x' + H + ':' + rect[rect.length - 1].join(',') + ';'; });
        if (k !== scKey) { scKey = k; clearTo0(rr, dofT); }
        dofT.forEach((t, i) => { t.scissor.set(rect[i][0], rect[i][1], rect[i][2], rect[i][3]); t.scissorTest = true; });
      } else if (scKey) { scKey = ''; dofT.forEach(t => { t.scissorTest = false; }); }
      this.cocPass.render(rr, null, this.renderTargetCoC);
      this.blurPass.render(rr, this.renderTargetCoC, this.renderTargetCoCBlurred);
      this.bokehNearBasePass.render(rr, inputBuffer, this.renderTarget);
      this.bokehNearFillPass.render(rr, this.renderTarget, this.renderTargetNear);
    };
    smaa = new SMAAEffect({ preset: SMAAPreset.ULTRA, edgeDetectionMode: EdgeDetectionMode.COLOR });
    tone = new ToneMappingEffect({ mode: CFG.tone === 'neutral' ? ToneMappingMode.NEUTRAL : ToneMappingMode.AGX });
    outPass = new EffectPass(cam, smaa, tone);
    outPass.dithering = true;
    composer.addPass(outPass);
  }
  // the low tier's near blur: the scene in a multisampled half-float target with mipmaps, then one full-screen pass
  // (13 taps from a soft mip level, mixed in by the blurred blur weight, so a near edge spreads over what lies behind)
  let nbRT = null, nbScene = null, nbCam = null, nbMat = null;
  // touch screens never use the near blur (lensFor: nearK is always 0 there, so the blur weight is 0 everywhere and the
  // pass wrote the scene's own pixels): their last pass only tone maps. The same pixels, without building the mipmaps
  // and reading 13 more taps per pixel every frame (Dec 12: that GPU time pays for the taller canvases of TP below).
  // edge (touch, the rise only): its canvas' top and bottom rows fade into the page grey (uv height of the fade; 0: off)
  const NB0 = NB && touch;
  if (NB) {
    nbRT = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4, depthBuffer: true, stencilBuffer: false,
      generateMipmaps: !NB0, minFilter: NB0 ? LinearFilter : LinearMipmapLinearFilter, magFilter: LinearFilter });
    nbMat = new ShaderMaterial({
      uniforms: Object.assign({ tMap: { value: nbRT.texture }, px: { value: [1, 1] }, lod: { value: CFG.lowNearLod }, spread: { value: CFG.lowNearSpread },
        edge: { value: 0 }, bgc: { value: U.liftColor.value } }, MK),
      vertexShader: 'varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }',
      fragmentShader: NB0 ? [
        '#include <common>\n#include <dithering_pars_fragment>\nuniform sampler2D tMap;\nuniform float edge;\nuniform vec3 bgc;\nvarying vec2 vUv;',
        'void main() {',
        '  vec4 s = texture2D( tMap, vUv );',
        '  float f = edge > 0.0 ? smoothstep( 0.0, edge, vUv.y ) * smoothstep( 0.0, edge, 1.0 - vUv.y ) : 1.0;',
        '  gl_FragColor = vec4( mix( bgc, s.rgb, f ), 1.0 );',
        '  #include <tonemapping_fragment>',
        '  #include <colorspace_fragment>',
        '  #include <dithering_fragment>',
        '}'].join('\n') : [
        '#include <common>\n#include <dithering_pars_fragment>\nuniform sampler2D tMap;\nuniform vec2 px;\nuniform float lod;\nuniform float spread;\nvarying vec2 vUv;\n' + MASK_GLSL,
        'void main() {',
        '  vec4 s = texture2D( tMap, vUv );',
        '  // a small Gaussian-like disc from a finer mip level (13 bilinear taps: the centre, a ring of 6 and an outer ring of',
        '  // 6 turned by 30 degrees), so the soft copy and its weight stay smooth where they are upscaled (no stair-steps)',
        '  vec2 d = px * exp2( lod );',
        '  vec4 b = textureLod( tMap, vUv, lod ) * 0.16;',
        '  vec4 r1 = textureLod( tMap, vUv + d * vec2( 1.0, 0.0 ), lod ) + textureLod( tMap, vUv + d * vec2( -1.0, 0.0 ), lod )',
        '    + textureLod( tMap, vUv + d * vec2( 0.5, 0.866 ), lod ) + textureLod( tMap, vUv + d * vec2( -0.5, -0.866 ), lod )',
        '    + textureLod( tMap, vUv + d * vec2( -0.5, 0.866 ), lod ) + textureLod( tMap, vUv + d * vec2( 0.5, -0.866 ), lod );',
        '  vec4 r2 = textureLod( tMap, vUv + d * vec2( 0.0, 1.9 ), lod ) + textureLod( tMap, vUv + d * vec2( 0.0, -1.9 ), lod )',
        '    + textureLod( tMap, vUv + d * vec2( 1.645, 0.95 ), lod ) + textureLod( tMap, vUv + d * vec2( -1.645, -0.95 ), lod )',
        '    + textureLod( tMap, vUv + d * vec2( -1.645, 0.95 ), lod ) + textureLod( tMap, vUv + d * vec2( 1.645, -0.95 ), lod );',
        '  b += r1 * 0.09 + r2 * 0.05;',
        '  float w = clamp( max( 1.0 - s.a, ( 1.0 - b.a ) * spread ), 0.0, 1.0 ) * zsM( vUv );',
        '  gl_FragColor = vec4( mix( s.rgb, b.rgb, w * w * ( 3.0 - 2.0 * w ) ), 1.0 );',
        '  #include <tonemapping_fragment>',
        '  #include <colorspace_fragment>',
        '  #include <dithering_fragment>',
        '}'].join('\n'),
      depthTest: false, depthWrite: false, dithering: true });
    nbScene = new Scene(); nbCam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const q = new Mesh(new PlaneGeometry(2, 2), nbMat); q.frustumCulled = false; nbScene.add(q);
  }
  const draw = dt => {
    if (composer) composer.render(dt);
    else if (NB) { renderer.setRenderTarget(nbRT); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.render(nbScene, nbCam); }
    else renderer.render(scene, cam);
  };
  const setSize = (w, h) => {
    if (composer) composer.setSize(w, h, false); else renderer.setSize(w, h, false);
    if (NB) { const r = renderer.getPixelRatio(), W = Math.max(1, Math.round(w * r)), H = Math.max(1, Math.round(h * r));
      nbRT.setSize(W, H); nbMat.uniforms.px.value = [1 / W, 1 / H]; }
  };
  // per act key / studio balance and rim (on top of the light level)
  const actLight = act => {
    const ek = act === 'hero' ? CFG.heroEnvK : act === 'rise' ? CFG.riseEnvK : 1, kk = act === 'hero' ? CFG.heroKeyK : act === 'rise' ? CFG.riseKeyK : 1;
    if (low) { scene.environmentIntensity = CFG.lowEnvI * ek; key.intensity = CFG.key * kk * CFG.lowKeyK; }
    else { scene.environmentIntensity *= ek; key.intensity *= kk; }
    U.rim.value.x = act === 'hero' ? CFG.rimHero : act === 'rise' ? CFG.rimRise : CFG.rimK;
    const h = act === 'hero';
    mat.specularIntensity = h ? CFG.heroSpec : CFG.spec; mat.roughness = h ? CFG.heroRough : CFG.rough;
    scene.environmentRotation.y = h ? CFG.heroEnvRY : CFG.envRY;
  };
  // per act light level on the low tier (the tone mapper's exposure, or with the near blur the material's own)
  const expose = k => { if (NB) U.expo.value = k; else renderer.toneMappingExposure = k; };

  // ---------- light: the studio photo (or, if it cannot load, a small studio made here) ----------
  const pm = new PMREMGenerator(renderer);
  let envReady = false;
  const useEnv = tex => {
    if (scene.environment) scene.environment.dispose();
    scene.environment = tex; envReady = true; dirty = true; fieldKey = ''; kick();
  };
  const fallbackEnv = () => { if (!envReady) useEnv(pm.fromScene(new RoomEnvironment(), .04).texture); };
  new HDRLoader().setDataType(HalfFloatType).load(X.env, tex => {
    tex.mapping = EquirectangularReflectionMapping;
    useEnv(pm.fromEquirectangular(tex).texture); tex.dispose();
  }, undefined, fallbackEnv);
  setTimeout(fallbackEnv, 8000);

  // ---------- sizes ----------
  let vw = innerWidth, vh = innerHeight, lastW = -1, LACT = KF.hero.act[1];
  const lvh = () => {
    const e = D.createElement('div'); e.style.cssText = 'position:fixed;left:0;top:0;width:0;height:100lvh;visibility:hidden;pointer-events:none';
    if (!(window.CSS && CSS.supports('height', '100lvh'))) e.style.height = '100vh';
    D.body.appendChild(e); const h = e.offsetHeight; e.remove(); return h;
  };
  function measure() {
    const w = innerWidth;
    // phones: the address bar changes the height all the time while scrolling; only a new width (a turn) resizes
    if (!touch || w !== lastW) {
      if (inEnd || fieldSized) leaveField();   // (the ending's canvas comes back first; it is sized again when next needed)
      vw = w; vh = touch ? Math.max(lvh(), innerHeight) : innerHeight; lastW = w;
      setSize(vw, vh); szKey = '';
      cam.aspect = vw / vh; cam.updateProjectionMatrix();
    }
    if (TP) {
      // (both acts use one canvas size, so moving from one to the other never reallocates the buffers mid-scroll)
      // (in steps of GS CSS px, GS x the pixel ratio a whole number: the canvas' pixels sit on the same grid as the screen's)
      const r = renderer.getPixelRatio(); GS = 1; while (GS < 8 && Math.abs(GS * r - Math.round(GS * r)) > 1e-6) GS++;
      XT = Math.round(.1 * vh / GS) * GS; XB = Math.round(.35 * vh / GS) * GS; FH = vh + XT + XB;
      FR = Math.round(1.7 * vh / GS) * GS; EF = Math.round(.05 * vh);
      RT0 = offTop(rc);
      const nb = D.querySelector('.nav'); NAVB = nb ? clamp(nb.getBoundingClientRect().bottom, 0, .3 * vh) : 0;
      // the fade under the menu bar: page grey at the bar's bottom, clear .16vh lower (a smoothstep, in steps)
      const F = Math.round(.16 * vh), st = [0, .1, .2, .3, .4, .5, .6, .7, .8, .9, 1].map(x => {
        const a = 1 - x * x * (3 - 2 * x); return 'rgba(221,221,222,' + a.toFixed(3) + ') ' + (NAVB + F * x).toFixed(1) + 'px'; });
      rf.style.height = (NAVB + F) + 'px'; rf.style.backgroundImage = 'linear-gradient(' + st.join(',') + ')';
    }
    M.vis = touch ? vh : innerHeight;   // phones: the canvas height (fixed), so the address bar never shifts an act
    M.hero = { top: offTop(hero), h: hero.offsetHeight, pin: pin ? pin.offsetHeight : innerHeight };
    if (inter) M.inter = { top: offTop(inter), h: inter.offsetHeight };
    if (end) M.end = { top: offTop(end), h: end.offsetHeight };
    // the ending's text block, in vh from the screen centre once its section has reached the top (the field keeps clear of it)
    const tb = end && end.querySelector('.c3-end-in');
    if (tb) { const r = tb.getBoundingClientRect(), r0 = end.getBoundingClientRect(); ET.t = (r.top - r0.top) / vh - .5; ET.b = (r.bottom - r0.top) / vh - .5; }
    hero.dataset.heroEnd = Math.round(M.hero.top + M.hero.h - innerHeight);
    measurePoses();
    layoutField();
    dirty = true; kick();
  }

  // ---------- poses: Garri's, measured (poses.js), in vh at the axis depth; x right, y down from the screen centre ----------
  const DEG = Math.PI / 180, idle = (dev && /[?&]c3noidle/.test(location.search)) ? 0 : KF.idle;
  const UP = new Vector3(0, 1, 0), q4 = new Quaternion(), q5 = new Quaternion(), v4 = new Vector3(), s4 = new Vector3(), d4 = new Vector3();
  let FORCE = null;   // tests only (dev): a pose by number instead of by scroll
  // Act 1, hero (s = scroll in their vh, see poses.js): one big helix on a fixed diagonal, its lower left leaning towards
  // the camera; it turns on its own and, with the scroll, slides down-left along its axis and drifts up-left until it has
  // left the screen. g: what is left of the entrance glide (1 .. 0)
  const GLIDE_U = .3, GLIDE_SPIN = 1.1;
  function poseHero(s, t, g) {
    const P = KF.hero, a = P.ang * DEG, tl = P.tilt * DEG, vx = Math.sin(a), vy = -Math.cos(a);   // v: across, to the lower right
    // (phones have their own path, uM / vM: their crop and their shorter act see a different part of Garri's; tablets blend)
    const v = FORCE && FORCE.hv != null ? FORCE.hv : P.vM ? mix(curve(P.v, s), curve(P.vM, s), HN) : curve(P.v, s);
    // narrow screens: a last extra slide at the very end, so a phone's narrower crop is empty by p .9 like theirs
    const uTop = (FORCE && FORCE.hu != null ? FORCE.hu : (P.uM ? mix(curve(P.u, s), curve(P.uM, s), HN) : curve(P.u, s)) - P.exitM * HN * sstep(.86, .99, s)) + g * GLIDE_U;
    H1.position.set(vx * v * ZV, vy * v * ZV, P.z || 0);   // z: how far in front of the axis plane it sits (vh, towards the camera)
    // Dec 14 (Ryder: "the dna strand at top of home should be centered not drift into the top left corner"): touch
    // screens keep the hero's helix centred on the screen, spinning in place for the whole act; once the act is over it
    // rides up and off with the page (HEX: the act's length in screen heights), never sliding along its own axis
    const CEN = touch && !(FORCE && (FORCE.hu != null || FORCE.hv != null));
    if (CEN) H1.position.set(0, Math.max(0, s / LACT - 1) * HEX, P.z || 0);
    H1.rotation.set(-tl, 0, a - Math.PI / 2, 'ZXY');
    const R = P.R * ZH;
    H1.scale.setScalar(R);
    const inner = H1.userData.inner;
    // spinX: a last extra turn as it leaves (Garri's top-right end turns to lie level, pointing right, before it goes)
    inner.rotation.y = P.ph + SPINH * (t * idle + SCRH * P.spin * s + (P.spinX || 0) * sstep(.73, .98, s) + g * GLIDE_SPIN);
    inner.position.y = CEN ? 0 : uTop / (R * Math.cos(tl)) - gHero.userData.len / 2;   // (CEN: the helix is built around its middle)
  }
  // Act 2, the rise (q = 0: just below the screen .. 1: just above it): straight up at a constant speed, axis vertical at
  // the centre, its top leaning a little towards the camera, the same size all the way, a turn and a bit per act on top
  // of the idle turn. Tablets (touch, 768 px and wider): a smaller helix, so it never fills the whole screen
  const RZ = { R: KF.rise.R, th: 0, y0: 0, v: 1 };
  let HN = 0;   // how narrow the screen is (0: a computer, 1: a phone)
  let HEX = 1;  // touch: the hero act's length in screen heights (its helix rides up by this per act past the end)
  function measurePoses() {
    const P = KF.rise;
    RZ.R = (touch && vw >= 768 ? Math.min(P.R, Math.min(vw * .4, vh * .2) / vh) : P.R) * ZR;
    RZ.th = P.lean * DEG;
    const asp = vw / vh, A = KF.hero.act;
    HEX = Math.max(1, M.hero.h - M.hero.pin) / vh;
    HN = clamp((1.2 - asp) / .6, 0, 1);
    const h = gRise.userData.len * RZ.R / 2, hs = h * Math.sin(RZ.th), hc = h * Math.cos(RZ.th);
    const kt = CZ / (CZ - hs), kb = CZ / (CZ + hs);   // perspective at the top end (nearer) and the bottom end
    RZ.y0 = (-.5 - P.in0) / kt - hc;                  // top end just below the screen at q 0
    // bottom end just above it at q 1 (a phone's crop: Garri's phone rise leaves a little later, out1M)
    RZ.v = (.5 + mix(P.out1, P.out1M != null ? P.out1M : P.out1, HN)) / kb + hc - RZ.y0;
    LACT = clamp(mix(A[0], A[1], (asp - .587) / (1.6 - .587)), A[0], A[1]);
  }
  function poseRise(q, t) {
    const P = KF.rise;
    H2.position.set(0, RZ.y0 + RZ.v * q, 0); H2.rotation.set(RZ.th, 0, 0); H2.scale.setScalar(RZ.R);
    H2.userData.inner.rotation.y = P.ph + SPINR * (t * idle + TAU * P.spinAct * q); H2.userData.inner.position.y = 0;
  }
  // Act 3, the ending: six still pieces fixed on the screen around the last call to action, their inner ends around an
  // empty middle and their outer ends running off the edges (a phone sees the middle of the same ring)
  let FX = 0;
  const ET = { t: 1, b: -1 };   // (until measured: no limit)
  function layoutField() {
    const R = KF.bitR * ZB, half = gBit.userData.len * R / 2;
    FX = 0; FB.length = 0; FB.R = R;
    KF.field.forEach((f, i) => {
      const ang = f[2] * DEG, lean = f[3] * DEG;
      d4.set(Math.cos(ang) * Math.cos(lean), Math.sin(ang) * Math.cos(lean), Math.sin(lean));
      // a piece right above or below the middle stays clear of the text block (on a phone it runs the full width)
      let y = f[1];
      // (how far the piece reaches past its inner end, across the screen: the backbones around the axis)
      const reach = R * (1.24 * Math.abs(Math.cos(ang)) + .3 * Math.abs(Math.sin(ang)));
      if (Math.abs(f[0]) < .1 && f[1] > 0) y = Math.max(y, ET.b + KF.fieldPad + reach);
      if (Math.abs(f[0]) < .1 && f[1] < 0) y = Math.min(y, ET.t - KF.fieldPad - reach);
      v4.set(f[0], -y, f[5]).addScaledVector(d4, half);
      FB.push({ p: v4.clone(), d: d4.clone(), turn: f[4] });
      // how far this piece reaches above the top of the screen (vh): its outer end, plus the backbones around it
      FX = Math.max(FX, v4.y + Math.abs(d4.y) * half + R * 1.6 - .5);
    });
    bits.count = FIELD;
    spinField(fieldT);
  }
  // the ending's pieces turn slowly about their own axes (Ryder, Dec 10: "the spinning dna at the bottom doesn't move,
  // it's frozen"), neighbours the other way round; only their turn changes, never where they sit
  const FB = [], FM = new Matrix4();
  let fieldT = 0;
  function spinField(tt) {
    FB.forEach((b, i) => {
      q4.setFromUnitVectors(UP, b.d).multiply(q5.setFromAxisAngle(UP, b.turn + (i % 2 ? -1 : 1) * tt * KF.idle * SPINK));
      bits.setMatrixAt(i, FM.compose(b.p, q4, s4.setScalar(FB.R)));
    });
    bits.instanceMatrix.needsUpdate = true;
  }
  // ---------- focus and AO follow whatever is on screen (high tier) ----------
  // the AO radius is a share of the on-screen helix size, so the hero, the rise and the small pieces all shade alike;
  // the focus sits on the helix axis and the blur grows towards the camera
  const intro = hero.querySelector('.c3-intro');
  function heroMask(on) {
    MK.zsMaskOn.value = on && intro ? 1 : 0;
    if (!MK.zsMaskOn.value) return;
    const r = intro.getBoundingClientRect(), pad = 28, f = 150;
    MK.zsMask.value = [-1, -1, (r.right + pad) / vw, 1 - (r.top - pad) / vh];
    MK.zsFeather.value = [f / vw, f / vh];
  }
  function lensFor(heroOn, riseOn) {
    heroMask(heroOn);
    const rad = heroOn ? KF.hero.R * ZH : riseOn ? RZ.R : KF.bitR * ZB, fz = CZ - (heroOn ? KF.hero.z || 0 : 0);   // focus on the helix axis
    if (NB) {   // the low tier's near blur: the same focus, the blur weight from the view depth (the pieces stay sharp)
      U.nearF.value = fz - CFG.focusShift * rad; U.nearR.value = CFG.focusRange * rad;
      U.nearK.value = CFG.dof && (heroOn || riseOn) && !touch ? CFG.lowNear : 0;   // (phones: no near blur, Ryder Dec 10: "blurry in the front")
    }
    if (!composer) return;
    ao.configuration.aoRadius = (heroOn ? CFG.aoRHero : CFG.aoR) * rad;
    dof.cocMaterial.focusDistance = fz - CFG.focusShift * rad;
    dof.cocMaterial.focusRange = CFG.focusRange * rad;
    dof.bokehScale = CFG.dof ? CFG.bokeh * renderer.getPixelRatio() * (heroOn || riseOn ? 1 : CFG.fieldBokeh) : 0;   // the ending's pieces are nearly all in focus
  }

  // the ending's field into the section's own canvas (see TE): the canvas grows by EP at the top for one
  // frame (the camera keeps its scale and centre: the same lens over a taller frame, cropped by a view offset), the field
  // is drawn as it would be with the section at the top of the screen, copied, and everything is put back in the same task
  function renderField() {
    const fk = [vw, vh, ET.t.toFixed(4), ET.b.toFixed(4)].join();
    if (fk === fieldKey) return false;
    fieldKey = fk;
    const H = fieldSize();
    fieldScene();
    draw(1 / 60);
    if (ecv.width !== cv.width || ecv.height !== cv.height) { ecv.width = cv.width; ecv.height = cv.height; } else ectx.clearRect(0, 0, ecv.width, ecv.height);
    ecv.style.height = H + 'px';
    // (the copy must have worked: the picture is opaque everywhere. If a browser hands back nothing, the field goes back
    // to the fixed canvas, as on a computer)
    let ok = false;
    try { ectx.drawImage(cv, 0, 0); ok = ectx.getImageData(0, ecv.height - 1, 1, 1).data[3] > 0; } catch (e) { ok = false; }
    if (!ok) { TE = false; D.documentElement.classList.remove('c3-endlive'); }
    if (!inEnd) unField();   // (while the canvas is in the section it keeps the field's size)
    renderer.setRenderTarget(null); renderer.clear(); bits.visible = false;
    return true;
  }
  // the renderer and lens for the section's canvas: vh + EP tall, the same scale and centre (kept while the ending is near)
  let fieldSized = false;
  function fieldSize() {
    const H = vh + EP, F = vh + 2 * EP;
    if (!fieldSized) {
      setSize(vw, H);
      cam.fov = 2 * Math.atan(Math.tan(FOV * Math.PI / 360) * F / vh) * 360 / TAU; cam.aspect = vw / F;
      cam.setViewOffset(vw, F, 0, 0, vw, H); cam.updateProjectionMatrix();
      fieldSized = true; szKey = '';
    }
    return H;
  }
  function unField() {
    if (!fieldSized) return; fieldSized = false;
    cam.clearViewOffset(); cam.fov = FOV; cam.aspect = vw / vh; cam.updateProjectionMatrix();
    setSize(vw, vh); szKey = '';
  }
  // TP: the renderer FH tall, showing the screen's rows from offY (a part of the same lens: the view runs on past the
  // screen's top and bottom, it is never stretched), and the canvas in the holder el, top px from its top
  // (h: the canvas' height, FH for the hero, FR for the rise; the buffers change size only when the act changes, at a
  // moment neither helix is on screen)
  function frameTo(offY, h) {
    if (fieldSized) unField();
    if (szKey !== 'tp' + h) { szKey = 'tp' + h; setSize(vw, h); }
    cam.fov = FOV; cam.aspect = vw / vh; cam.setViewOffset(vw, vh, 0, offY, vw, h);
  }
  function put(el, top, H) {
    if (el !== at) {
      if (inEnd) endIn(false);
      (el === hc ? hc.firstChild : el || box).appendChild(cv); at = el;
      cv.style.height = el ? H + 'px' : ''; cv.style.top = '';
      if (rf) D.documentElement.classList.toggle('c3-inrise', el === rc);
    }
    if (el) { const h = H + 'px', t = top + 'px'; if (cv.style.height !== h) cv.style.height = h; if (cv.style.top !== t) cv.style.top = t; }
  }
  // the rows and columns of the screen (px, at the lens' own centre) a helix can reach: its bounding box, projected
  const pv = new Vector3();
  function reach(obj) {
    const m = obj.userData.inner, g = m.geometry;
    obj.updateMatrixWorld(true);
    if (!g.boundingBox) g.computeBoundingBox();
    const b = g.boundingBox; let l = 1e9, r = -1e9, t = 1e9, bo = -1e9;
    for (let i = 0; i < 8; i++) {
      pv.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(m.matrixWorld);
      const d = CZ - pv.z; if (d < .05) return [-1e9, -1e9, 1e9, 1e9];
      const k = CZ / d, x = vw / 2 + pv.x * k * vh, y = (.5 - pv.y * k) * vh;
      l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); bo = Math.max(bo, y);
    }
    return [l, t, r, bo];
  }
  function fieldScene() {
    H1.visible = H2.visible = false; bits.visible = true; bits.position.y = 0;
    lensFor(false, false);
    if (ao) ao.configuration.intensity = CFG.aoI;
    if (low) expose(CFG.lowExposure * CFG.lowFieldK); else { scene.environmentIntensity = CFG.envI; key.intensity = CFG.key; }
    actLight('field');
  }
  // while the ending is near, the turning pieces are drawn every frame and copied into the section's canvas (the
  // canvas still scrolls natively with its section, so nothing is positioned from the scroll: no shake)
  // Dec 11 (Ryder: "on desktop on the home page when scrolling past the reviews part it stutters and lags"): copying every
  // frame into the section's 2D canvas made the browser read the whole full-resolution picture back off the GPU each
  // frame (Safari, Retina). Now the WebGL canvas itself moves into the section's place while the ending is live (the
  // context survives a move) and draws there straight away: the same pixels, no copy. Leaving, the last frame is copied
  // once into the section's own canvas (so the picture left there is the current one) and the canvas goes back.
  let inEnd = false;
  function endIn(on) {
    if (on === inEnd) return;
    inEnd = on;
    if (on) { ecv.parentNode.insertBefore(cv, ecv); ecv.style.visibility = 'hidden'; cv.style.top = ''; cv.style.height = ecv.style.height; at = null;
      if (rf) D.documentElement.classList.remove('c3-inrise'); }
    else { box.appendChild(cv); cv.style.height = ''; ecv.style.visibility = ''; }
  }
  function liveField(dt) { fieldSize(); fieldScene(); spinField(fieldT); endIn(true); draw(dt); }
  // Dec 12 (Ryder, the same lag still there): switching in and out of the field resized every render target (Retina,
  // AO + blur passes) and moved the canvas, a ~100 ms stall each time the ending came near or went away again. Now the
  // canvas stays in the section, at the field's size, until a helix needs the fixed canvas again (so scrolling up and down
  // around the reviews switches nothing), and the switches themselves happen while the page sits still (prep(), below).
  // (no copy back on leaving: the section is off the screen whenever its canvas goes, and comes back live before it shows)
  function leaveField() { if (inEnd) endIn(false); if (fieldSized) unField(); bits.visible = false; }
  function prep() {
    if (!TE || FORCE || TP || !M.inter || !M.end) return;
    const y = scrollY, below = M.inter.top + M.inter.h, toEnd = y > (below + M.end.top - vh) / 2;
    if (toEnd && !inEnd) { fieldSize(); endIn(true); }
    else if (!toEnd && (inEnd || fieldSized)) leaveField();
  }

  // ---------- one loop for the whole page: it only draws while a helix is on screen and something moves ----------
  const S = { h: 0, i: 0 };
  let still0 = false, stillT = 0;   // (see the scroll listener)
  let raf = 0, last = 0, dirty = true, drawn = false, t = 0, frozen = false, frames = 0, jsMs = 0;
  const kick = () => { if (!raf && !D.hidden) raf = requestAnimationFrame(frame); };
  // under the loading screen only the first frame is drawn (it tells the loader we are ready); the rest waits for it to
  // lift. On a computer the helix then glides into its place (1.2 s, ease-out); never on touch screens
  let veiled = D.documentElement.classList.contains('loading');
  const GLIDE = !touch && veiled;
  let glide0 = -1, maskAt = null;
  addEventListener('zs:shown', () => { veiled = false; if (GLIDE && glide0 < 0) glide0 = performance.now(); last = 0; dirty = true; kick(); });
  // menus and panels drawn over the page (the phone drawer, the plan and settings panels): nothing is drawn under them
  const covers = [].slice.call(D.querySelectorAll('.stp, .setp'));
  let covered = false;
  const coverCheck = () => {
    const c = D.body.classList.contains('menu-open') || covers.some(e => e.classList.contains('open'));
    if (c !== covered) { covered = c; if (!c) { last = 0; dirty = true; kick(); } }
  };
  if (window.MutationObserver) { const mo = new MutationObserver(coverCheck); [D.body].concat(covers).forEach(e => mo.observe(e, { attributes: true, attributeFilter: ['class'] })); }
  coverCheck();
  const RATE = touch ? 9 : 11;
  const FT = dev ? [] : null, FP = dev ? [] : null;   // tests: the time of every frame callback, and of its JS before draw (ms)

  // ---------- the warm-up, behind the loading screen (Ryder, Dec 11: "when u first go on, the dna will glitch and have
  // shitty frames while scrolling thru the first strand") ----------
  // 1. precompile(): every shader the page will ever draw with (the helix and the ending's instanced pieces), compiled in
  //    parallel (KHR_parallel_shader_compile, so the loader keeps moving) once the studio light is in, and for the buffer
  //    each is really drawn into (the post chain's float buffer, the phones' multisampled one, or the canvas). The old
  //    compile ran before the light had loaded and for the canvas, so none of its programs were ever used: the ending's
  //    pieces compiled their real shader mid-scroll, on the first visit only.
  // 2. after the first frame (the loader's signal), every rAF while the loader is still up draws one state of the
  //    opening from WARM (the ending's pieces, the rise, then the hero along its whole act), at the real size and quality:
  //    every pass, buffer and GPU pipeline is used once and the frame code is warm (JIT) before anyone scrolls. A device
  //    that keeps up (frames under 50 ms) then keeps drawing the real opening until the loader lifts, so the GPU is not
  //    idle and cold at the first scroll. Nothing here is ever on screen: the first frame after the loader lifts is the
  //    real one (zs:shown kicks it), and the loader never waits for any of it (a slow device stops after one frame).
  const WARM = [[9, .5, 0], [9, .2, 0], [9, .8, 0], [.9, -1, 0], [.75, -1, 0], [.6, -1, 0], [.45, -1, 0], [.3, -1, 0], [.15, -1, 0]];
  if (!TE && end) WARM.unshift([9, -1, 1]);   // [hero progress (9: off), rise q (-1: off), the ending's pieces]
  const W = { st: 0, i: 0, idle: 0, last: 0, ms: 0, slow: 0, off: false };   // st 0: not started, 1: compiling (loader up), 2: ready
  function precompile() {
    poseHero(0, 0, 1); poseRise(.5, 0);   // (compile() takes every mesh in the scene, shown or not)
    const was = renderer.getRenderTarget();
    renderer.setRenderTarget(composer ? composer.inputBuffer : NB ? nbRT : null);
    // (without the parallel compile extension, the plain compile: same programs, it just blocks for them; null: done)
    const p = renderer.extensions.has('KHR_parallel_shader_compile') ? renderer.compileAsync(scene, cam) : (renderer.compile(scene, cam), null);
    renderer.setRenderTarget(was);
    return p;
  }
  // one state of the page: which acts are on, their poses, the lens and the light (the frame loop and the warm-up)
  // (TP: hOn / rOn say which act is on, whatever its progress: a helix stays on until it has really left the screen)
  function stage(pH, qI, endOn, g, hOn, rOn) {
    const heroOn = hOn != null ? hOn : pH < 1, riseOn = rOn != null ? rOn : qI > 0 && qI < 1;
    H1.visible = heroOn; H2.visible = riseOn; bits.visible = endOn;
    if (!(heroOn || riseOn || endOn)) return false;
    if (heroOn) poseHero(pH * LACT, t, g);
    if (endOn) spinField(fieldT);
    if (riseOn) { poseRise(qI, t); H2.position.y += RX; }
    lensFor(heroOn, riseOn);
    if (ao) ao.configuration.intensity = heroOn ? CFG.aoIHero : riseOn ? CFG.aoIRise : CFG.aoI;
    // low tier: the tone mapping is in the material, so each act can have its own exposure (the clear colour, the page
    // grey, is never tone mapped and stays exact)
    if (low) expose(CFG.lowExposure * (heroOn ? CFG.lowHeroK : riseOn ? CFG.lowRiseK : CFG.lowFieldK));
    else { const kl = heroOn ? CFG.highHeroK : riseOn ? CFG.highRiseK : 1; scene.environmentIntensity = CFG.envI * kl; key.intensity = CFG.key * kl; }
    actLight(heroOn ? 'hero' : riseOn ? 'rise' : 'field');
    return true;
  }
  // a frame while the loader is up, after the first one: true = draw the real frame as usual. Only on a device that keeps
  // up: after the second frame that comes more than 50 ms after the one before, it stops (a slow GPU would only hold the
  // loader up, its frames slow the loader's own clock), so a slow device draws one warm-up frame at most
  // (?c3dev&c3warm: always, for the tests)
  const WF = dev && /[?&]c3warm/.test(location.search);
  function warmFrame(now) {
    const iv = W.last ? now - W.last : 0; W.last = now;
    if (hold || W.off) return false;
    if (iv > 50 && !WF && ++W.slow > 1) { W.off = true; return false; }
    if (W.i < WARM.length) {
      const s = WARM[W.i++], w0 = performance.now();
      if (s[2]) bits.position.y = 0;
      if (TP) { RX = 0; frameTo(-XT, FH); }   // (the touch canvases' own size)
      stage(s[0], s[1], !!s[2], 1);
      draw(1 / 60);
      W.ms += performance.now() - w0;
      kick();
      return false;
    }
    return W.idle++ < 300;
  }

  // TP: the scroll the poses follow. Each new scrollY is reached evenly over the time it took to arrive (at most 150 ms):
  // handed over every frame, it is the scroll itself; in iOS's ~120 ms steps, an even glide at the same pace, never a
  // jump and a wait. SM.v: its speed (px/ms), SM.k: 1 once the glide has reached the latest scrollY
  const SM = { y: NaN, a: 0, b: 0, t0: 0, T: 1, tc: 0, v: 0, k: 1 };
  function SY(now, y, dt) {
    if (SM.y !== SM.y || Math.abs(y - SM.b) > 2 * vh) { SM.y = SM.a = SM.b = y; SM.t0 = SM.tc = now; SM.T = 1; SM.k = 1; SM.v = 0; return y; }   // (the first frame, or a jump: no glide)
    if (y !== SM.b) {
      const f = dt * 1000, T = clamp(now - SM.tc, f, 150);
      SM.v = (y - SM.b) / T; SM.a = SM.y; SM.b = y; SM.t0 = now - f; SM.T = T; SM.tc = now;
    }
    SM.k = Math.min(1, (now - SM.t0) / SM.T);
    SM.y = SM.a + (SM.b - SM.a) * SM.k;
    return SM.y;
  }
  // TP, phones: the hero's last stretch is drawn out. Its phone path went from about a fifth of the screen to empty in
  // ~80 px of scroll, then the pinned screen sat empty for 100 px. Now the act's progress p is played back a little
  // slower from 40% (HW: the act's progress -> the path's, monotone): the last strand is still leaving as the pin lets
  // go, so it goes off with the headline, carried by the page, while it finishes its slide. Same path, same poses.
  const HW = [[0, 0], [.4, .4], [.75, .72], [1, .83], [1.25, .875], [1.6, .95]];
  const warpH = p => PH && p > .4 ? curve(HW, p) : p;   // (up to 40%: the act's own progress, exactly)
  const seen = (r, t0, t1) => r[2] > 0 && r[0] < vw && r[3] > t0 && r[1] < t1;
  // the rise's canvas: its top and bottom EF px fade into the page grey (the hero's: off)
  let edgeAt = '';
  function edgeFade(on) {
    if (NB0) { nbMat.uniforms.edge.value = on ? EF / FR : 0; return; }
    const v = on && touch ? 'linear-gradient(transparent 0,#000 ' + EF + 'px,#000 ' + (FR - EF) + 'px,transparent ' + FR + 'px)' : '';
    if (v === edgeAt) return; edgeAt = v; maskAt = null;   // (one mask on the canvas: the ending's, below, is set again when needed)
    cv.style.maskImage = v; cv.style.webkitMaskImage = v;
  }
  function frameOff() { if (szKey) { szKey = ''; cam.clearViewOffset(); cam.aspect = vw / vh; cam.updateProjectionMatrix(); setSize(vw, vh); } }
  // where the rise's canvas goes: its top (px from the top of the screen the poses were drawn for, ys). The screen the
  // page shows can be ahead of ys: by the glide still to go (y - ys) and, on iOS, by however far the page has scrolled
  // since scrollY last changed (it comes in steps, every ~120 ms while the words glide on the compositor). That is
  // carried on at the scroll's last speed (SM.v) for as long as a step usually takes (SM.T), so the canvas is placed
  // around where the screen really is (moving it never moves the helix: the picture is drawn for its place). Of the
  // screen, the rows from the menu bar's bottom down (the bar is solid) and Safari's bottom bar (.15vh) must be covered;
  // FR leaves ~.3vh to spare on either side of that.
  function lead(now, y, ys) {
    const age = now - SM.tc, ext = age < SM.T + 60 ? SM.v * Math.min(age + 16, SM.T + 16) : 0;
    return clamp(y - ys + ext, -1.2 * vh, 1.2 * vh);   // (a sanity bound)
  }
  function riseAt(now, y, ys, r) {
    const d = lead(now, y, ys);
    let off = d + (NAVB + 1.15 * vh) / 2 - FR / 2;
    // (never past either end of the helix: the edge fade stays outside it)
    off = Math.min(Math.max(off, r[1] - EF - 4), r[3] + EF + 4 - FR);
    return off;
  }

  function frame(now) {
    raf = 0;
    if (frozen || covered || !envReady) return;
    if (W.st === 0) {
      // compile first: under the loader, wait for it (nothing is drawn meanwhile); without one, draw straight away (the
      // first draw then compiles what it needs, as before)
      W.st = 1; const ok = () => { if (W.st === 1) { W.st = 2; kick(); } };
      try { const p = precompile(); if (p) p.then(ok, ok); else W.st = 2; } catch (e) { W.st = 2; }
      setTimeout(ok, 3000);   // (a safety net: never wait longer than this)
      if (!veiled) W.st = 2;
    }
    if (W.st === 1 && veiled) return;   // (the loader lifted first: draw now, the draw compiles what it still needs)
    if (veiled && drawn && !warmFrame(now)) return;
    const t0 = performance.now();
    if (TE && !FORCE && renderField()) drawn = false;   // (the fixed canvas was cleared; an act on screen is drawn below)
    // (a slow frame still advances the clock by up to 0.1 s, so the idle spin keeps to real time on a slow device)
    const dt = last ? Math.min(.1, (now - last) / 1000) : 1 / 60; last = now;
    const y = scrollY;
    let tH, tI, pH, qI, endOn, heroOn, riseOn, moving;
    if (TP) {
      // touch screens (see TP): the poses follow the glided scroll, the canvases ride in their holders
      const ys = SY(now, y, dt), act = Math.max(1, M.hero.h - M.hero.pin), span = M.inter.h + M.vis;
      tH = (ys - M.hero.top) / act; tI = (ys + M.vis - M.inter.top) / span;
      S.h = tH; S.i = tI; moving = SM.k < 1;
      const qU = (tI - .16) / .68;
      pH = warpH(Math.max(0, tH)); qI = clamp(qU, 0, 1);
      RX = (qU - qI) * .68 * span / vh;   // (past either end of its act the rise rides with the page: it leaves the screen, it never vanishes)
      endOn = !TE && y + M.vis > M.end.top - FX * vh;
      if (FORCE) {
        pH = FORCE.s != null ? FORCE.s / LACT : FORCE.h != null ? FORCE.h : 9;
        qI = FORCE.q != null ? FORCE.q : -1; endOn = !!FORCE.f; RX = 0;
        heroOn = pH < 1; riseOn = qI > 0 && qI < 1;
      } else {
        // the hero is on while it is pinned, then while its holder and some of the helix are still on screen
        // (both judged against where the screen really is, ld ahead of ys: an act is on before its helix can show, so
        // a quick scroll never finds a spot where a helix should be still empty, then fills it at once)
        const ld = lead(now, y, ys);
        heroOn = tH < 1 || (Math.min(ys, ys + ld) < M.hero.top + act + vh + XB && (poseHero(pH * LACT, t, 0), seen(reach(H1), -XT, vh + XB)));
        riseOn = !heroOn && qU > -1 && (poseRise(qI, t), H2.position.y += RX, seen(reach(H2), Math.min(0, ld) - .3 * vh, Math.max(0, ld) + 1.3 * vh));
      }
      if (heroOn) { frameTo(-XT, FH); put(hc, -XT, FH); edgeFade(false); }
      else if (riseOn) {
        // the rise's canvas: FR tall around where the screen is (riseAt), in whole steps of the pixel grid in the page
        const off = riseAt(now, y, ys, reach(H2));
        const P = Math.round((ys + off - RT0) / GS) * GS + RT0, offY = P - ys;
        frameTo(offY, FR); put(rc, 0, FR); edgeFade(true);
        const tf = 'translate3d(0,' + (P - RT0) + 'px,0)'; if (rc.style.transform !== tf) rc.style.transform = tf;
      } else if (endOn) { put(null); frameOff(); edgeFade(false); }
    } else {
    // the hero runs on its own act's progress (0 .. 1 = the stop point), mapped onto Garri's scroll (poses.js)
    // Dec 14 (Ryder: "a tad bit laggy" on his iPhone): iOS hands scrollY to the page in steps (~120 ms apart while the
    // page glides), and easing toward each step made the helix lurch then slow, step after step. Touch screens follow
    // SY(): each step is reached evenly over the time it took to come, so the helix moves at the scroll's own steady pace
    const yy = touch ? SY(now, y, dt) : y;
    tH = clamp((yy - M.hero.top) / Math.max(1, M.hero.h - M.hero.pin), 0, touch ? 1 + 2 / HEX : 2);
    tI = clamp((yy + M.vis - M.inter.top) / (M.inter.h + M.vis), 0, 1);
    if (touch) { S.h = tH; S.i = tI; } else {
    const k = 1 - Math.exp(-dt * RATE);
    S.h += (tH - S.h) * k; if (Math.abs(tH - S.h) < 2e-4) S.h = tH;
    S.i += (tI - S.i) * k; if (Math.abs(tI - S.i) < 2e-4) S.i = tI;
    }
    // the ending's pieces ride in with their own section (offset by its top, until it reaches the top of the screen), so
    // they start a little before it, by as much as they reach above the screen's top
    // (touch: never here, the section's own canvas has the field, see TE)
    pH = S.h; qI = clamp((S.i - .16) / .68, 0, 1); endOn = !TE && y + M.vis > M.end.top - FX * vh;   // the rise moves a little faster than the words
    if (FORCE) {
      pH = FORCE.s != null ? FORCE.s / LACT : FORCE.h != null ? FORCE.h : 9;
      qI = FORCE.q != null ? FORCE.q : -1; endOn = !!FORCE.f;
    }
    heroOn = pH < (touch && !FORCE ? 1 + 1.9 / HEX : 1); riseOn = qI > 0 && qI < 1;
    moving = touch ? SM.k < 1 : S.h !== tH || S.i !== tI;
    }
    // touch: the ending's own canvas, live while its section is within a screen of view (never with an act on screen)
    const fieldNear = TE && !FORCE && !heroOn && !riseOn && y + M.vis > M.end.top - .3 * vh && y < M.end.top + M.end.h;
    if (fieldNear || endOn) fieldT += dt;
    if (fieldNear) { liveField(dt); drawn = false; } else if ((inEnd || fieldSized) && (heroOn || riseOn || endOn)) leaveField();
    else if (still0 && !heroOn && !riseOn && !endOn) prep();
    // the ending: still pieces that scroll in whole with their section, then stay put once it reaches the top
    if (endOn) bits.position.y = FORCE ? 0 : -Math.max(0, M.end.top - y) / vh;
    // ... and never show above their own section: a soft 160 px fade that starts 80 px above the section's top (a CSS
    // mask on the canvas, from the same numbers as the pieces' own offset: no layout reads)
    const mk = endOn && !FORCE && M.end.top - y > -80 ? Math.round(M.end.top - y) : null;
    if (mk !== maskAt) { maskAt = mk;
      const v = mk == null ? '' : 'linear-gradient(to bottom,transparent ' + (mk - 80) + 'px,#000 ' + (mk + 80) + 'px)';
      cv.style.maskImage = v; cv.style.webkitMaskImage = v; }
    const on = heroOn || riseOn || endOn;
    if (on) t += dt;
    if (on) {
      stage(pH, qI, endOn, GLIDE ? (glide0 < 0 ? 1 : Math.pow(1 - Math.min(1, (now - glide0) / 1200), 3)) : 0, TP || touch ? heroOn : null, TP || touch ? riseOn : null);
      if (FP && FP.length < 5000) FP.push(performance.now() - t0);   // tests: our own work, before the GPU calls
      draw(dt);
      drawn = true; frames++;
    } else { stage(9, -1, false, 0); if (drawn) { renderer.setRenderTarget(null); renderer.clear(); drawn = false; frames++; } }
    jsMs = performance.now() - t0;
    if (FT && FT.length < 5000) FT.push(jsMs);
    dirty = false;
    if (veiled) W.last = now;
    ready3d();   // the loader waits for this (after the very first frame)
    if (!hold && (heroOn || riseOn || endOn || fieldNear || moving)) kick();   // (the ending's pieces turn too, Dec 10)
  }
  // (the page has sat still for 300 ms: prep() may switch the canvas then, where no one sees the frame it takes)
  addEventListener('scroll', () => { dirty = true; kick(); still0 = false; clearTimeout(stillT); stillT = setTimeout(() => { still0 = true; kick(); }, 300); }, { passive: true });
  D.addEventListener('visibilitychange', () => { if (!D.hidden) { last = 0; kick(); } });
  // phones and tablets: the address bar showing or hiding only changes the height; nothing on the page moves with it
  addEventListener('resize', () => { if (!touch || innerWidth !== lastW) measure(); });
  addEventListener('zs:remeasure', measure);
  if (window.ResizeObserver) new ResizeObserver(() => measure()).observe(D.body);
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(measure);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); frozen = true; box.style.display = 'none'; cv.style.display = 'none'; still(true); }, false);

  measure();
  // (the shaders are compiled once the studio light is in, see precompile(): compiled before it, they were the wrong ones)

  const api = window.__c3 = { M, S, SM, KF, info: () => renderer.info.render, get frames() { return frames; },
    stats: () => ({ tier: low ? 'low' : 'high', dpr: renderer.getPixelRatio(), size: [renderer.domElement.width, renderer.domElement.height], jsMs: +jsMs.toFixed(3),
      tris: { hero: gHero.index.count / 3, rise: gRise.index.count / 3, piece: gBit.index.count / 3, field: gBit.index.count / 3 * FIELD },
      passes: composer ? composer.passes.map(p => p.name) : NB ? ['scene (MSAA half float)', 'near blur + tone'] : ['direct (MSAA)'], aoHalf: ao ? ao.configuration.halfRes : null,
      ao: ao ? ao.configuration.aoSamples + '/' + ao.configuration.denoiseSamples : 'baked',
      calls: renderer.info.render.calls, programs: renderer.info.programs.length, warm: { states: W.i, idle: W.idle, ms: +W.ms.toFixed(1), stopped: W.off }, lact: LACT, t: +t.toFixed(3), rise: Object.assign({}, RZ), covered }) };
  if (dev) Object.assign(api, { CFG, renderer, scene, cam, mat, composer, ao, dof, smaa, tone, outPass, U, FT, FP,
    force(o) { FORCE = o; dirty = true; kick(); },
    rebake() {
      renderer.toneMappingExposure = low && !NB ? CFG.lowExposure : CFG.exposure; setBg(); if (nbMat) { nbMat.uniforms.lod.value = CFG.lowNearLod; nbMat.uniforms.spread.value = CFG.lowNearSpread; }
      scene.environmentIntensity = low ? CFG.lowEnvI : CFG.envI; scene.environmentRotation.set(CFG.envRX, CFG.envRY, CFG.envRZ);
      aimKey(); U.aoBake.value = low ? CFG.lowAoBake : 1; U.aoDirect.value = low ? CFG.lowAoDirect : 0; U.lift.value = KF.lift;
      if (composer) { dofPass.enabled = CFG.dof > 0; ao.enabled = CFG.aoI > 0; ao.configuration.distanceFalloff = CFG.aoFall; ao.configuration.intensity = CFG.aoI;
        tone.mode = CFG.tone === 'neutral' ? ToneMappingMode.NEUTRAL : ToneMappingMode.AGX; }
      mat.color.set(CFG.color); mat.roughness = CFG.rough; mat.specularIntensity = CFG.spec; mat.clearcoat = CFG.cc; mat.clearcoatRoughness = CFG.ccRough;
      U.rim.value.set(CFG.rimK, CFG.rimP, 0); U.rungTint.value = CFG.rungTint; U.rungRough.value = CFG.rungRough;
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
    // the still pictures shown instead of the canvas (reduced motion, no WebGL) are rendered from this same scene, in the
    // same poses as the first frame of each act (hero: scroll 0, rise: mid-act, ending: the field)
    freeze(kind, bg) {
      frozen = true;
      renderer.setPixelRatio(window.devicePixelRatio || 1); setSize(vw, vh);
      if (bg) scene.background = bg;
      H1.visible = kind === 'hero'; H2.visible = kind === 'rise'; bits.visible = kind === 'field';
      // (at the spin phase the poses were fitted at, a few seconds in: Garri's opening at rest)
      if (kind === 'hero') poseHero(0, 3.5, 0);
      if (kind === 'rise') poseRise(.5, 3.5);
      if (kind === 'field') { layoutField(); bits.position.y = 0; }
      lensFor(kind === 'hero', kind === 'rise');
      if (ao) ao.configuration.intensity = kind === 'hero' ? CFG.aoIHero : kind === 'rise' ? CFG.aoIRise : CFG.aoI;
      if (low) expose(CFG.lowExposure * (kind === 'hero' ? CFG.lowHeroK : kind === 'rise' ? CFG.lowRiseK : CFG.lowFieldK));
      else { const kl = kind === 'hero' ? CFG.highHeroK : kind === 'rise' ? CFG.highRiseK : 1; scene.environmentIntensity = CFG.envI * kl; key.intensity = CFG.key * kl; }
      actLight(kind);
      draw(1 / 60);
      if (bg) scene.background = low && !NB ? bgOut : bgLin;
    } });
  kick();
  return api;
}

window.ZSHelix = { start, CFG };
