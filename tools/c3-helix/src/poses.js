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
  // Act 1: one big helix on a 47.5 deg diagonal, its lower left leaning towards the camera; with the scroll it slides
  // down-left along its own axis (1.8 vh per vh of scroll) and drifts up-left (0.33 vh per vh), no zoom (SPEC 6.3).
  // u0: where its top-right end sits along the axis at scroll 0 (vh from the screen centre); v0: the axis' offset across.
  hero: { turns: 2.6, R: .33, ang: 49.5, tilt: 12, u0: 1.66, v0: -.21, du: 1.8, dv: .33, spin: 3.75, ph: .4, x: 0, y: 0 },
  // Act 2: straight up through the screen at a constant speed, axis vertical at the centre, one turn and a bit per act
  rise: { turns: 1.9, R: .287, spinAct: 1.05, ph: 0 },
  // Act 3: six still pieces around the last call to action, fixed on the screen. [inner end x, y (vh from the centre),
  // direction out (deg, 0 = right, 90 = up), lean (deg, + = the outer end towards the camera), turn (rad), depth (vh)]
  bitTurns: 2.2, bitR: .1,
  field: [
    [-.165, -.225, 154, 6, .4, 0], [.0, -.31, 90, -18, 2.1, 0], [.2, -.2, 26, 4, 3.6, 0],
    [-.19, .008, 203, 10, 5.0, 0], [.0, .15, 270, 2, 1.2, 0], [.2, .012, -30, 8, 2.7, 0],
  ],
};
