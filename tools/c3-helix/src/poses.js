/* Garri's helix, measured (SPEC.md, helix-spec): the shape, the camera and the motion of every act, in screen units.
   One camera for every screen: a long lens (vertical field of view `fov`), so a phone shows the same scene as a computer,
   scaled to its height and cropped to its width. Lengths are in vh (the window's height) at the depth of the helix axis,
   x from the screen centre to the right, y from the screen centre DOWN (like CSS); angles in degrees. */
export const KF = {
  shape: {
    pitch: 4.0, gap: 3.13, a: .24, b: .17, sq: 3, roll: .06, bev: .25, crease: .08,   // (Q2: sq 3, bev .25: flatter radial sides, a band edge-on at the bulges)
    rungTurn: 16, rungPh: .5, rungR: .048, rungTip: .35, margin: .35,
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
  // Q1 (v6 r1): refitted from a side view (the old R .46 was ~1.35x Garri's size: their strands were thinner on screen and
  // their opening showed a slim diagonal with two crossings, ours one big loop). Coordinate descent on silhouette overlap
  // (hard and blurred), centroid and coverage at every 10% of the act, desktop and phone together, two spin phases each,
  // from a side-view start (R .35, slide 1.8 vh per vh along the axis, drift .33 vh per vh across it, SPEC 6.3).
  hero: {
    turns: 2.6, R: 0.35, ang: 46, tilt: 24, spin: -0.3, ph: 2.58, z: 0.24, act: [1.05, 1.22], exitM: .8,
    // Q2 (v6 r2): the computer's path refitted on its own (the phone kept its own, uM / vM below): overlap, centroid and
    // lowest edge at every 10% of the act, averaged over four spin phases
    // Dec 11 (Ryder's recording: it still went backwards halfway): v ran back from -.584 to -.554 (and -.754 to -.702),
    // and u all but stopped between .4 and .6 before speeding up again. Both now only ever move one way, at a pace
    // that slows a little then picks up again with no stall (same start and end)
    u: [[0, 1.825], [0.2, 1.225], [0.4, 0.775], [0.6, 0.425], [0.8, 0.095], [1, -0.275], [1.2, -0.6902], [1.4, -0.815]],
    v: [[0, -0.24], [0.2, -0.306], [0.4, -0.39], [0.6, -0.46], [0.8, -0.53], [1, -0.61], [1.2, -0.7], [1.4, -0.76]],
    uM: [[0, 1.825], [0.2, 1.225], [0.4, 0.985], [0.6, 0.745], [0.8, 0.265], [1, -0.095], [1.2, -0.6902], [1.4, -0.815]],
    vM: [[0, -0.24], [0.2, -0.306], [0.4, -0.3936], [0.6, -0.438], [0.8, -0.504], [1, -0.5844], [1.2, -0.7536], [1.4, -0.79]],
  },
  // Act 2: straight up through the screen at a constant speed, axis vertical at the centre, one turn and a bit per act.
  // Its top leans a little towards the camera (lean, deg), so its top end runs up faster than its bottom end (theirs:
  // 1.99 against 1.75 px per px of scroll). in0: how far below the screen its top sits at p 0, out1: how far above the
  // screen its bottom sits at p 1 (vh).
  // ext: its two backbones stop further apart than the hero's (Garri: one strand's end runs on well past the other's)
  // Q1: ext back to .15 (the .85 run-on entered and left as a lone stick); out1M: the phone's own exit (Garri's phone rise
  // leaves a little later than the desktop crop alone gives)
  // Q2: ph 5.0 (was 3.5): the two strand ends come in level, with the ladder showing, and its last tail leaves to the left
  rise: { turns: 1.9, R: .287, spinAct: 1.15, ph: 5.0, lean: 8.9, in0: .06, out1: .046, out1M: -.05, ext: [0, .15, .15, 0] },
  // Act 3, the ending: six still pieces around the last call to action. [inner end x, y (vh from the centre), direction
  // out (deg, 0 = right, 90 = up), lean (deg, + = the outer end towards the camera), turn (rad), depth (vh)].
  // Garri's spokes (SPEC 7): inner ends at (.35,.35) (.50,.20) (.62,.30) (.38,.55) (.50,.65) (.62,.50) of the screen
  // (vw, vh at 1440 x 900), close around a small clear middle, their outer ends running off the edges; 2.2 turns each,
  // backbones as thick as the big helix's. A phone sees the middle of the same ring (one scene, cropped: SPEC 2).
  // Round 3: thinner pieces (bitR .085, 2.8 turns), no strand run-ons (ext 0), re-fitted piece by piece to their frame on
  // both screens, with at least .03 vh between any two pieces.
  // Q1 (v6 r1): Garri's pieces are a little bigger than round 3's (half-pitch ~160 px at 1440, diameter ~215 px), so
  // bitR .11 and 2.3 turns, rungs right up to their flat-cut ends (margin .35, as on the hero); every piece refitted
  // (position, direction, lean, turn) by coordinate descent on silhouette overlap and coverage, desktop and phone together
  bitTurns: 2.3, bitR: 0.1069, lift: .06,
  // Q2: the inner ends are cut .12 rad shorter (ext < 0), so the last rung sits right at the flat cut and no strand tip
  // runs on past it (no X of crossing tips, no lone hook)
  bitShape: { a: .24, b: .13, taper: .9, taperMin: .97, margin: .35, ext: [-.12, 0, -.12, 0] },
  // (fitted to their frame piece by piece, with two hard limits: nothing behind our headline, button or email line
  // (their DOM hides their field, ours must stay readable), and at least ~.04 vh between any two pieces on screen)
  field: [
    [-0.1977, -0.202, 150, -16.853, 1.1, 0],
    [0.015, -0.269, 97.67, -20, 1.806, 0],   // (Q2: lean -20, side-on with the ladder showing, like theirs)
    [0.186, -0.199, 39, -2.853, 5.137, 0],
    [-0.179, 0.015, 209, -1.864, 4.233, 0],
    [0.0047, 0.105, 268, -1.2, 1.5778, 0],   // (Q2: turned pi/16, so its top end shows the ladder, a rung at the cut)
    [0.188, 0.02, -28.57, -10.077, 4.57, 0],
  ],
  // the pieces above and below the middle never run behind the headline block (button and email line included)
  fieldPad: .01,
};

// a smooth curve through a table of [x, y] points (cubic Hermite; straight lines beyond the ends). Dec 10: monotone
// (Fritsch-Carlson) tangents, so it never overshoots between two points. The plain Catmull-Rom tangents made the hero's
// path run BACKWARDS for a moment halfway through its act (u .775 -> .745 between two steep stretches dipped and came
// back up): Ryder, "halfway through the first strand it literally goes backwards for a sec"
export function curve(T, x) {
  const n = T.length;
  if (x <= T[0][0]) return T[0][1] + (x - T[0][0]) * (T[1][1] - T[0][1]) / (T[1][0] - T[0][0]);
  if (x >= T[n - 1][0]) return T[n - 1][1] + (x - T[n - 1][0]) * (T[n - 1][1] - T[n - 2][1]) / (T[n - 1][0] - T[n - 2][0]);
  let i = 0; while (x > T[i + 1][0]) i++;
  const d = j => (T[j + 1][1] - T[j][1]) / (T[j + 1][0] - T[j][0]);
  const m = j => {
    if (j <= 0) return d(0);
    if (j >= n - 1) return d(n - 2);
    const a = d(j - 1), b = d(j);
    if (a * b <= 0) return 0;
    return 2 * a * b / (a + b);   // harmonic mean of the two slopes (same sign): never overshoots
  };
  const [x0, y0] = T[i], [x1, y1] = T[i + 1], h = x1 - x0, t = (x - x0) / h;
  const t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * m(i) + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * m(i + 1);
}
