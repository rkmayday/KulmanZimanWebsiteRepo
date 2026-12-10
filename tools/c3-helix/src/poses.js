/* Garri's helix, measured (SPEC.md, helix-spec): the shape, the camera and the motion of every act, in screen units.
   One camera for every screen: a long lens (vertical field of view `fov`), so a phone shows the same scene as a computer,
   scaled to its height and cropped to its width. Lengths are in vh (the window's height) at the depth of the helix axis,
   x from the screen centre to the right, y from the screen centre DOWN (like CSS); angles in degrees. */
export const KF = {
  shape: {
    pitch: 4.0, gap: 3.13, a: .24, b: .12, sq: 2.3, roll: .06, bev: .4, crease: .08,
    rungTurn: 16, rungPh: .5, rungR: .048, rungTip: .6, margin: .35,
    // like theirs, the two backbones do not stop level: each runs on a little past the rungs at one end (flat cut ends)
    ext: [0, .15, .15, 0],   // (the ending's pieces: none, see bitShape)
  },
  fov: 20,          // vertical, degrees (SPEC 6.1: 18-22): the camera sits ~10 helix radii from the rise's axis
  idle: .155,       // rad/s about the helix's own axis, every act but the ending (SPEC 6.2: 8.5-9.2 deg/s)
  // Act 1: one big helix on a fixed diagonal, its lower left leaning towards the camera. It is driven by s, the scroll in
  // THEIR units: s = (our hero progress 0..1) x act, where act is how long their opening lasts in vh of scroll (1.05 on a
  // phone, 1.22 on a computer; in between by the screen's shape; the phone's a touch longer, 1.12: their phone empties a
  // little sooner than the crop alone explains), so at the same progress both pages show the same pose.
  // u(s): where its top-right end sits along the axis (vh from the screen centre, towards the top right);
  // v(s): the axis' offset across it (vh, towards the lower right). Both fitted to their frames (silhouette overlap,
  // coverage and centroid at every 10% of the act, averaged over the spin, desktop and phone together), with no pixel
  // left at p .9 on either: an ease-in, slow at first, then faster until its end has left past the left edge.
  // Round 2 refit (every 10% of the act, desktop and phone; u from the frames where its top-right end is in view, p .6-.8):
  // their hero is bigger than the first measure said, R ~.5 vh (outer width ~1.2 vh): at the right spin phase this
  // pose reproduces their frames at an overlap of .75-.87 from p .4 to .8, the old R .35 never above .5.
  // Round 3 (v5 r3): tilt 22 and R .46 (a grid over tilt 12-50, R .28-.5, the angle and a depth offset, u and v refitted
  // per frame: this pair gave the best silhouette overlap on both screens); ph .35: the phase that best matches their
  // frames a couple of seconds in, on desktop and phone together. ext (shape): .15, so a lone strand end never reads as
  // a loose rod. z (optional): how far in front of the axis plane the hero sits (vh; 0 = on it).
  hero: {
    turns: 2.6, R: 0.46, ang: 46, tilt: 22, spin: 3.75, ph: .35, act: [1.05, 1.22], exitM: .8,
    u: [[0, 3.2], [0.2, 2.55], [0.4, 1.85], [0.6, 1.2], [0.732, 0.78], [0.854, 0.36], [0.976, 0], [1.098, -0.65], [1.22, -1.2], [1.4, -2.2]],
    v: [[0, -0.345], [0.2, -0.42], [0.4, -0.53], [0.6, -0.62], [0.8, -0.68], [1, -0.7], [1.2, -0.72], [1.4, -0.75]],
  },
  // Act 2: straight up through the screen at a constant speed, axis vertical at the centre, one turn and a bit per act.
  // Its top leans a little towards the camera (lean, deg), so its top end runs up faster than its bottom end (theirs:
  // 1.99 against 1.75 px per px of scroll). in0: how far below the screen its top sits at p 0, out1: how far above the
  // screen its bottom sits at p 1 (vh).
  // ext: its two backbones stop further apart than the hero's (Garri: one strand's end runs on well past the other's)
  rise: { turns: 1.9, R: .287, spinAct: 1.15, ph: 3.5, lean: 8.9, in0: .06, out1: .046, ext: [0, .85, .85, 0] },
  // Act 3, the ending: six still pieces around the last call to action. [inner end x, y (vh from the centre), direction
  // out (deg, 0 = right, 90 = up), lean (deg, + = the outer end towards the camera), turn (rad), depth (vh)].
  // Garri's spokes (SPEC 7): inner ends at (.35,.35) (.50,.20) (.62,.30) (.38,.55) (.50,.65) (.62,.50) of the screen
  // (vw, vh at 1440 x 900), close around a small clear middle, their outer ends running off the edges; 2.2 turns each,
  // backbones as thick as the big helix's. A phone sees the middle of the same ring (one scene, cropped: SPEC 2).
  // Round 3: thinner pieces (bitR .085, 2.8 turns), no strand run-ons (ext 0), re-fitted piece by piece to their frame on
  // both screens, with at least .03 vh between any two pieces.
  bitTurns: 2.8, bitR: .085, lift: .06,
  bitShape: { a: .24, b: .13, taper: .9, taperMin: .97, margin: 1.1, ext: [0, 0, 0, 0] },
  // (fitted to their frame piece by piece: centroid, extent and main direction of each)
  field: [
    [-.165, -.193, 150, .667, -.1, 0], [.07, -.29, 116, 4, 2.1, 0], [.177, -.19, 29, -1.333, 3.517, 0],
    [-.2, .015, 209, 8, 4.833, 0], [-.01, .105, 268, 10, 2.117, 0], [.17, .02, -32, .667, 2.95, 0],
  ],
  // the pieces above and below the middle never run behind the headline block (button and email line included)
  fieldPad: .01,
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
