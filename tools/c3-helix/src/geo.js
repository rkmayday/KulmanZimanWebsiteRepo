/* The double helix, as one merged BufferGeometry (one draw call). Helix radius 1 at the backbones' centre lines, axis +y,
   centred on the origin. Two backbones with a flattened, soft-cornered (superellipse) cross-section that can be rolled
   about the strand, flat ends with a rounded bevel, and round rungs from one backbone's centre line to the other's (their
   ends sink into the backbones). Normals come from the exact surface (no faceting); "ao" is a soft self-shadow baked
   per vertex (inner faces, rung feet); "rung" marks the rungs (1) for the material. */
import { BufferGeometry, BufferAttribute } from 'three';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const mix = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const sp = (x, e) => Math.sign(x) * Math.pow(Math.abs(x), e);

export const SHAPE = {
  pitch: 4.4,      // axial rise per turn (helix radius 1)
  ext: [0, 0, 0, 0], // how much further (radians along the helix) each backbone runs past the rungs' span: start/end of A, of B
  turns: 1.25,     // length
  gap: Math.PI,    // angle between the two backbones (pi: evenly opposite)
  a: .2,           // backbone half-size across, radially (out from the axis)
  b: .2,           // backbone half-size across, along the helix (the binormal)
  sq: 2.4,         // cross-section corners: 2 ellipse, higher = squarer
  roll: 0,         // cross-section roll about the strand (radians)
  bev: .55,        // end bevel radius, as a share of the smaller half-size
  rungTurn: 12,    // rungs per turn
  rungPh: .5,      // where the first rung sits within one rung step (0..1)
  rungR: .05,      // rung radius
  rungIn: 1,       // how deep the rungs reach into the backbones (1: to the centre line)
  margin: .35,     // no rung closer than this many rung steps to a backbone's end
  aoIn: .8, aoFoot: .2, aoRung: .72,
};

export function helixGeometry(opt) {
  const o = Object.assign({}, SHAPE, opt);
  const R = 1, c = o.pitch / TAU, L = Math.hypot(R, c);
  const tLen = o.turns * TAU, y0 = -c * tLen / 2;
  const step = TAU / o.rungTurn;
  const P = [], N = [], A = [], K = [], I = [];
  const grid = (rows, cols, base) => {
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      const p = base + i * (cols + 1) + j, q = p + cols + 1;
      I.push(p, q, p + 1, q, q + 1, p + 1);
    }
  };
  const cr = Math.cos(o.roll), sr = Math.sin(o.roll);
  const rb = o.bev * Math.min(o.a, o.b);
  // each backbone may reach a little further than the rungs' span at either end (ext: [start A, end A, start B, end B])
  const ext = o.ext || [0, 0, 0, 0];
  // a point on backbone k: t along it, th around it, d = inset (bevel), e = offset along the end tangent
  const pt = (k, t, th, d, e, out) => {
    const ph = t + k * o.gap, s = Math.sin(ph), co = Math.cos(ph);
    const Ux = co, Uz = s, Tx = -R * s / L, Ty = c / L, Tz = R * co / L, Bx = -c * s / L, By = -R / L, Bz = c * co / L;
    const u0 = (o.a - d) * sp(Math.cos(th), 2 / o.sq), v0 = (o.b - d) * sp(Math.sin(th), 2 / o.sq);
    const u = u0 * cr - v0 * sr, v = u0 * sr + v0 * cr;
    out[0] = R * co + Ux * u + Bx * v + Tx * e;
    out[1] = y0 + c * t + By * v + Ty * e;
    out[2] = R * s + Uz * u + Bz * v + Tz * e;
    out[3] = Tx; out[4] = Ty; out[5] = Tz;
    out[6] = R * co; out[7] = y0 + c * t; out[8] = R * s;
  };
  const p0 = new Array(9), p1 = new Array(9), p2 = new Array(9), p3 = new Array(9), p4 = new Array(9);
  const nT = Math.max(8, Math.ceil(o.turns * o.segTurn)), nC = o.capSeg;
  for (let k = 0; k < 2; k++) {
    const base = P.length / 3;
    const tB0 = -ext[2 * k] + rb / L, tB1 = tLen + ext[2 * k + 1] - rb / L;   // the bevels start here (in t)
    // rings: [t, phi over the bevel (0 = body), end side (-1 start, 1 end, 0 body)]
    const rings = [];
    for (let j = nC; j >= 1; j--) rings.push([tB0, j / nC * Math.PI / 2, -1]);
    for (let i = 0; i <= nT; i++) rings.push([mix(tB0, tB1, i / nT), 0, 0]);
    for (let j = 1; j <= nC; j++) rings.push([tB1, j / nC * Math.PI / 2, 1]);
    const ringStart = base;
    for (const [t, phi, side] of rings) {
      const d = rb * (1 - Math.cos(phi)), e = side * rb * Math.sin(phi);
      const q = (t / step) - o.rungPh, foot = Math.exp(-Math.pow((q - Math.round(q)) / .22, 2));
      for (let j = 0; j <= o.segR; j++) {
        const th = j / o.segR * TAU;
        pt(k, t, th, d, e, p0);
        // the body's normal: the cross of the two surface directions (central differences on the exact shape)
        const h = 1e-4;
        pt(k, t + h, th, 0, 0, p1); pt(k, t - h, th, 0, 0, p2);
        pt(k, t, th + h, 0, 0, p3); pt(k, t, th - h, 0, 0, p4);
        const ax = p1[0] - p2[0], ay = p1[1] - p2[1], az = p1[2] - p2[2], bx = p3[0] - p4[0], by = p3[1] - p4[1], bz = p3[2] - p4[2];
        let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
        let nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
        // outward (away from the centre line)
        pt(k, t, th, 0, 0, p1);
        if (nx * (p1[0] - p1[6]) + ny * (p1[1] - p1[7]) + nz * (p1[2] - p1[8]) < 0) { nx = -nx; ny = -ny; nz = -nz; }
        // over the bevel the normal turns towards the end's axis
        if (side) {
          const cp = Math.cos(phi), spn = Math.sin(phi);
          nx = nx * cp + p0[3] * side * spn; ny = ny * cp + p0[4] * side * spn; nz = nz * cp + p0[5] * side * spn;
          nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
        }
        P.push(p0[0], p0[1], p0[2]); N.push(nx, ny, nz);
        const ph = t + k * o.gap, out = nx * Math.cos(ph) + nz * Math.sin(ph);   // 1 = facing out, -1 = facing in
        A.push(mix(o.aoIn, 1, sstep(-.95, .6, out)) * (1 - o.aoFoot * foot * sstep(.2, -.75, out))); K.push(0);
      }
    }
    grid(rings.length - 1, o.segR, ringStart);
    // flat end faces: a fan from the centre of each end (the last ring of each bevel has the end's normal)
    for (const [ri, side] of [[0, -1], [rings.length - 1, 1]]) {
      const t = side < 0 ? tB0 : tB1;
      pt(k, t, 0, 0, side * rb, p0);
      const ci = P.length / 3;
      P.push(p0[6] + p0[3] * side * rb, p0[7] + p0[4] * side * rb, p0[8] + p0[5] * side * rb);
      N.push(p0[3] * side, p0[4] * side, p0[5] * side); A.push(1); K.push(0);
      const r0 = ringStart + ri * (o.segR + 1);
      for (let j = 0; j < o.segR; j++) side > 0 ? I.push(ci, r0 + j + 1, r0 + j) : I.push(ci, r0 + j, r0 + j + 1);
    }
  }
  // rungs: straight round bars from backbone to backbone at the same height
  const nL = o.rungLenSeg, first = Math.ceil(o.margin - o.rungPh), last = Math.floor(tLen / step - o.rungPh - o.margin);
  for (let r = first; r <= last; r++) {
    const t = (r + o.rungPh) * step, cy = y0 + c * t;
    const ax0 = R * Math.cos(t), az0 = R * Math.sin(t), ax1 = R * Math.cos(t + o.gap), az1 = R * Math.sin(t + o.gap);
    let dx = ax1 - ax0, dz = az1 - az0; const len = Math.hypot(dx, dz); dx /= len; dz /= len;
    const cut = (1 - o.rungIn) * Math.min(o.a, o.b);
    const sx = ax0 + dx * cut, sz = az0 + dz * cut, ex = ax1 - dx * cut, ez = az1 - dz * cut;
    const px = -dz, pz = dx;   // across the rung, horizontal
    const base = P.length / 3;
    for (let i = 0; i <= nL; i++) {
      const u = i / nL, w = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);   // denser towards the ends
      const x = mix(sx, ex, w), z = mix(sz, ez, w);
      const dc = Math.min(Math.hypot(x - ax0, z - az0), Math.hypot(x - ax1, z - az1));   // distance to the nearer backbone
      const near = sstep(.08, .55, dc - Math.max(o.a, o.b) * .6);
      for (let j = 0; j <= o.rungSeg; j++) {
        const th = j / o.rungSeg * TAU, ct = Math.cos(th), st = Math.sin(th);
        P.push(x + px * o.rungR * ct, cy + o.rungR * st, z + pz * o.rungR * ct);
        N.push(px * ct, st, pz * ct);
        A.push(mix(o.aoRung, 1, near)); K.push(1);
      }
    }
    grid(nL, o.rungSeg, base);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(N), 3));
  g.setAttribute('ao', new BufferAttribute(new Float32Array(A), 1));
  g.setAttribute('rung', new BufferAttribute(new Float32Array(K), 1));
  g.setIndex(new BufferAttribute(P.length / 3 > 65535 ? new Uint32Array(I) : new Uint16Array(I), 1));
  g.computeBoundingSphere();
  g.userData.len = c * tLen + 2 * rb;
  g.userData.shape = o;
  return g;
}
