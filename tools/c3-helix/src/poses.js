/* Garri's helix, measured (SPEC.md, helix-spec): the shape, the camera and the motion of every act, in screen units.
   One camera for every screen: a long lens (vertical field of view `fov`), so a phone shows the same scene as a computer,
   scaled to its height and cropped to its width. Lengths are in vh (the window's height) at the depth of the helix axis,
   x from the screen centre to the right, y from the screen centre DOWN (like CSS); angles in degrees. */
export const KF = {
  shape: {
    pitch: 4.0, gap: 3.13, a: .24, b: .145, sq: 2.5, roll: .06, bev: .8, crease: .08,
    rungTurn: 16, rungPh: .5, rungR: .048, rungTip: .6, margin: .35, ext: [0, 0, 0, 0],
  },
  fov: 20,          // vertical, degrees (SPEC 6.1: 18-22): the camera sits ~10 helix radii from the rise's axis
  idle: .155,       // rad/s about the helix's own axis, every act but the ending (SPEC 6.2: 8.5-9.2 deg/s)
  // Act 1: one big helix on a fixed diagonal, its lower left leaning towards the camera. It is driven by s, the scroll in
  // THEIR units: s = (our hero progress 0..1) x act, where act is how long their opening lasts in vh of scroll (1.05 on a
  // phone, 1.22 on a computer; in between by the screen's shape), so at the same progress both pages show the same pose.
  // u(s): where its top-right end sits along the axis (vh from the screen centre, towards the top right);
  // v(s): the axis' offset across it (vh, towards the lower right). Both fitted to their frames, p 0 .. .9 (an ease-in:
  // it slides slowly at first, then faster and faster until its end has left past the left edge at p ~.93).
  hero: {
    turns: 2.6, R: .33, ang: 49.5, tilt: 12, spin: 3.75, ph: .4, act: [1.05, 1.22],
    u: [[0, 1.66], [.244, 1.22], [.488, .76], [.732, .34], [.976, -.1], [1.098, -.32], [1.22, -.54]],
    v: [[0, -.21], [.244, -.29], [.488, -.37], [.732, -.45], [.976, -.53], [1.22, -.61]],
  },
  // Act 2: straight up through the screen at a constant speed, axis vertical at the centre, one turn and a bit per act.
  // Its top leans a little towards the camera (lean, deg), so its top end runs up faster than its bottom end (theirs:
  // 1.99 against 1.75 px per px of scroll). in0: how far below the screen its top sits at p 0, out1: how far above the
  // screen its bottom sits at p 1 (vh).
  rise: { turns: 1.9, R: .287, spinAct: 1.05, ph: 0, lean: 8.9, in0: .052, out1: .027 },
  // Act 3: six still pieces around the last call to action, fixed on the screen. [inner end x, y (vh from the centre),
  // direction out (deg, 0 = right, 90 = up), lean (deg, + = the outer end towards the camera), turn (rad), depth (vh)].
  // Thinner backbones that taper to their cut ends, a touch lighter than the big helix (lift: a share of the page grey).
  bitTurns: 2.0, bitR: .1, lift: .2,
  bitShape: { a: .19, b: .12, taper: .9, taperMin: .5, margin: 1.1 },
  field: [
    [-.24, -.15, 160, 8, .4, 0], [.0, -.3, 92, 10, 2.1, 0], [.2, -.2, 28, 6, 3.6, 0],
    [-.2, .06, 205, 10, 5.0, 0], [.0, .17, 266, 8, 1.2, 0], [.2, .0, -26, 8, 2.7, 0],
  ],
};

// a smooth curve through a table of [x, y] points (cubic Hermite, Catmull-Rom tangents; straight lines beyond the ends)
export function curve(T, x) {
  const n = T.length;
  if (x <= T[0][0]) return T[0][1] + (x - T[0][0]) * (T[1][1] - T[0][1]) / (T[1][0] - T[0][0]);
  if (x >= T[n - 1][0]) return T[n - 1][1] + (x - T[n - 1][0]) * (T[n - 1][1] - T[n - 2][1]) / (T[n - 1][0] - T[n - 2][0]);
  let i = 0; while (x > T[i + 1][0]) i++;
  const [x0, y0] = T[i], [x1, y1] = T[i + 1], h = x1 - x0, t = (x - x0) / h;
  const m = j => j <= 0 ? (T[1][1] - T[0][1]) / (T[1][0] - T[0][0]) : j >= n - 1 ? (T[n - 1][1] - T[n - 2][1]) / (T[n - 1][0] - T[n - 2][0])
    : (T[j + 1][1] - T[j - 1][1]) / (T[j + 1][0] - T[j - 1][0]);
  const t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * m(i) + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * m(i + 1);
}
