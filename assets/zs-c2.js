/* Ziman Sites, concept 2 "First Light" (/concept2). Vanilla, no libraries. Every class it uses starts with c2-.
   - Pictures below the first screen are hydrated on zs:shown (the loader would otherwise wait for all of them).
   - Desktop with a fine pointer and motion allowed (FX): one requestAnimationFrame engine drives the pinned scenes. It reads
     layout only in measure(), writes transforms only (plus opacity on two decorations), and sleeps when nothing moves.
   - Phones and tablets: no scroll work at all. One IntersectionObserver starts the one-shot picture rises and the finale intro.
   - The page dial picks the package and drives the real checkout link. */
(() => {
  'use strict';
  const d = document, root = d.documentElement, body = d.body;
  if (!body || !body.classList.contains('c2')) return;
  const $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const FXQ = matchMedia('(min-width:1101px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  let fx = FXQ.matches;
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const seg = (u, a, b) => clamp((u - a) / (b - a));
  const out3 = t => 1 - (1 - t) * (1 - t) * (1 - t);
  const io3 = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const lerp = (a, b, t) => a + (b - a) * t;
  const sine = t => 0.5 - 0.5 * Math.cos(Math.PI * t);
  const r2 = v => Math.round(v * 100) / 100;
  const tf = (el, s) => { if (el && el.__t !== s) { el.__t = s; el.style.transform = s; } };
  const op = (el, v) => { const s = v.toFixed(3); if (el && el.__o !== s) { el.__o = s; el.style.opacity = s; } };
  const cls = (el, c, on) => { if (el && el.__c !== on) { el.__c = on; el.classList.toggle(c, on); } };

  /* ---------- pictures ---------- */
  let shown = false;
  const wanted = img => { const f = img.dataset.fx, m = img.dataset.mq; return (!f || (f === '1') === fx) && (!m || matchMedia(m).matches); };
  // after zs:shown (the shared loader has already made every image eager by then), so these load lazily as they come near;
  // ready() still fetches a pinned scene's pictures early on desktop
  const hydrate = () => {
    if (!shown) return;
    for (const img of $$('img[data-src]')) {
      if (!wanted(img)) continue;
      img.loading = 'lazy';
      const pic = img.parentElement && img.parentElement.tagName === 'PICTURE' ? img.parentElement : null;
      if (pic) for (const s of pic.querySelectorAll('source[data-srcset]')) { s.srcset = s.dataset.srcset; s.removeAttribute('data-srcset'); }
      if (img.dataset.srcset) { img.srcset = img.dataset.srcset; img.removeAttribute('data-srcset'); }
      img.src = img.dataset.src; img.removeAttribute('data-src');
    }
  };
  // a scene's pictures are fetched and decoded before it is reached, so no hard cut ever shows an empty frame
  const ready = el => { for (const img of el.querySelectorAll('img')) { if (img.dataset.src) continue; img.loading = 'eager'; if (img.decode) img.decode().catch(() => {}); } };

  /* ---------- the engine (FX only) ---------- */
  let VW = root.clientWidth, VH = innerHeight, K = 1, OX = 0, OY = 0;
  // the heavy pinned stages (boxed: true) never draw wider than 1920 css px: on bigger screens they use their own, smaller design
  // box, centred in the navy (KS holds both boxes; use() switches the globals to the one a scene draws in)
  const KCAP = 1920 / 1440, KS = [[1, 0, 0], [1, 0, 0]];
  const use = s => { const b = KS[s && s.boxed ? 1 : 0]; K = b[0]; OX = b[1]; OY = b[2]; };
  const scenes = [];
  const scene = (sel, o) => { const el = $(sel); if (!el) return null; const s = Object.assign({ el, top: 0, h: 0, lo: -1, hi: 2, cur: 0, tgt: 0, drawn: NaN, live: false, going: false, to: 0 }, o); scenes.push(s); return s; };
  const kx = v => v * K;

  // how far (in % of its own height) the Dew Theory frame is moved in the band at the stop. In the shot, the word "dew" written in
  // the fog spans image y 7.7% (top of the d) to 52.5% (the bottom of all three letters); the e and w start at 20%, and the
  // demo's two small labels sit at 9.5% to 12.5%. The band shows 380 of the frame's hk design units: 42% of the shot on 16:10,
  // 32% to 38% on wider screens, so the whole word only fits on tall screens. Otherwise the band's bottom edge goes just under
  // the word, so the e and w (and the d's bowl) are always whole and only the top of the d's tall stroke is trimmed; the top
  // edge never runs through the labels.
  let JY = -20;
  const jy = () => {
    const hk = 0.625 * VW / K, b = 380 / hk;
    let t = b >= 0.47 ? 0.3 - b / 2 : 0.53 - b;
    if (t > 0.093 && t < 0.127) t = t < 0.11 ? 0.093 : 0.127;
    JY = (190 - hk / 2 + t * hk) / hk * 100;
  };
  // P1 opening: the aperture. eB opens the band (to the stop, so one scroll plays it), eC grows it into a framed screen.
  // the stop sits half a screen down, but never more than 440 px (one ordinary trackpad swipe or about five wheel notches)
  let STOP = 0.5;
  const open = scene('.c2-open', {
    lo: 0, hi: 1.6,
    init() {
      const el = this.el, q = s => $(s, el);
      this.bars = ['t', 'b', 'l', 'r'].map(k => q('.c2-bar-' + k));
      this.cn = ['tl', 'tr', 'bl', 'br'].map(k => q(`.c2-cnr[data-c=${k}]`));
      this.fv = ['tl', 'tr', 'bl', 'br'].map(k => q(`.c2-fv[data-v=${k}]`));
      this.fh = ['tl', 'tr', 'bl', 'br'].map(k => q(`.c2-fh[data-h=${k}]`));
      this.x = ['tl', 'tr', 'bl', 'br'].map(k => q(`.c2-x[data-x=${k}]`));
      this.img = q('.c2-fimg'); this.l1 = q('.c2-l1'); this.l2 = q('.c2-l2'); this.under = q('.c2-under');
      this.cap = q('.c2-cap'); this.hud = $$('.c2-hud', el); this.glow = q('.c2-glow');
    },
    measure() {
      const el = this.el;
      if (fx) {
        el.dataset.stopY = Math.round(this.top + STOP * VH); el.dataset.stopUp = '1';
        el.__refreshStop = () => { el.dataset.stopY = Math.round(this.top + STOP * VH); };
      } else { delete el.dataset.stopY; delete el.dataset.stopUp; delete el.__refreshStop; }
    },
    render(u) {
      const eB = out3(seg(u, 0, STOP)), eC = io3(seg(u, STOP + 0.1, 1.6));
      const topD = lerp(430, 256, eB) - 148 * eC, botD = lerp(434, 636, eB) + 222 * eC;
      const topY = OY + kx(topD), botY = OY + kx(botD);
      const lX = (OX + kx(120)) * eC, rX = lerp(VW, OX + kx(1320), eC);
      const [bt, bb, bl, br] = this.bars;
      tf(bt, `translate3d(0,${r2(topY - VH)}px,0)`); tf(bb, `translate3d(0,${r2(botY)}px,0)`);
      tf(bl, `translate3d(${r2(lX - VW / 2)}px,0,0)`); tf(br, `translate3d(${r2(rX)}px,0,0)`);
      const c = kx(16);
      tf(this.cn[0], `translate3d(${r2(lX)}px,${r2(topY)}px,0) scale(${eC.toFixed(4)})`);
      tf(this.cn[1], `translate3d(${r2(rX - c)}px,${r2(topY)}px,0) scale(${eC.toFixed(4)})`);
      tf(this.cn[2], `translate3d(${r2(lX)}px,${r2(botY - c)}px,0) scale(${eC.toFixed(4)})`);
      tf(this.cn[3], `translate3d(${r2(rX - c)}px,${r2(botY - c)}px,0) scale(${eC.toFixed(4)})`);
      const s = eC > 0 ? lerp(1, kx(1200) / VW, eC) : 1.12 - 0.12 * eB;
      tf(this.img, `translate3d(0,${r2(kx(37) * eC)}px,0) translate3d(0,${(-JY * (1 - eC)).toFixed(3)}%,0) scale(${s.toFixed(5)})`);
      const o1 = kx(lerp(430, 256, eB) - 256) - kx(300) * eC, o2 = kx(lerp(434, 636, eB) - 636) + kx(300) * eC;
      tf(this.l1, `translate3d(0,${r2(o1)}px,0)`); tf(this.l2, `translate3d(0,${r2(o2)}px,0)`); tf(this.under, `translate3d(0,${r2(o2)}px,0)`);
      tf(this.cap, `translate3d(${r2(-kx(76) * eC)}px,${r2(kx(topD - 256))}px,0)`);
      for (const h of this.hud) tf(h, `translate3d(0,${r2(-kx(208) * eC)}px,0)`);
      const fT = Math.max(0, (topD - 96) / 900) * (1 - eC), fB = Math.max(0, (868 - botD) / 900) * (1 - eC);
      tf(this.fv[0], `scaleY(${fT.toFixed(4)})`); tf(this.fv[1], `scaleY(${fT.toFixed(4)})`);
      tf(this.fv[2], `scaleY(${fB.toFixed(4)})`); tf(this.fv[3], `scaleY(${fB.toFixed(4)})`);
      for (const h of this.fh) tf(h, `scaleX(${(1 - eC).toFixed(4)})`);
      const mx = kx(64) * eC;
      tf(this.x[0], `translate3d(${r2(mx)}px,${r2(kx(4) * eC)}px,0)`); tf(this.x[1], `translate3d(${r2(-mx)}px,${r2(kx(4) * eC)}px,0)`);
      tf(this.x[2], `translate3d(${r2(mx)}px,${r2(-kx(2) * eC)}px,0)`); tf(this.x[3], `translate3d(${r2(-mx)}px,${r2(-kx(2) * eC)}px,0)`);
      op(this.glow, 1 - eB);
      cls(this.el, 'c2-lit', u < 0.02);
    }
  });

  // P2 Premium: Joule's pages stand up as the grid arrives (flat, so razor sharp, by the time the first row is in:
  // any 3D transform makes Chrome raster the tiles at low resolution, so the tilt ends early)
  scene('.c2-stand', {
    lo: -1.2, hi: 0,
    render(u) { const e = out3(clamp((1 + u) / 0.4)); tf(this.el, e >= 1 ? 'none' : `perspective(1600px) rotateX(${(14 * (1 - e)).toFixed(3)}deg) scale(${(0.94 + 0.06 * e).toFixed(4)})`); }
  });

  // P3 Professional: GRAIN's four real layers, pulled apart, assemble into the finished hero
  scene('.c2-xpl', {
    lo: -1, hi: 1.2, boxed: true,
    init() {
      const el = this.el;
      this.pin = $('.c2-pin', el); this.rig = $('.c2-rig', el); this.ly = $$('.c2-ly', el); this.pl = $$('.c2-plate', el);
      this.pt = $$('.c2-pt', el); this.lead = $$('.c2-lead', el); this.leg = $$('.c2-legend li', el); this.rf = $('.c2-rigf', el);
    },
    // each layer carries the whole pose itself (no preserve-3d on the rig): four flat 3D layers drawn in page order are far
    // cheaper than a 3D-sorted scene, which costs one extra render pass per layer on every frame
    pose(e) {
      const base = `translate3d(0,${r2(kx(110) * e)}px,0) rotateX(${(56 * e).toFixed(3)}deg) rotateZ(${(-30 * e).toFixed(3)}deg) scale(${(1 - 0.24 * e).toFixed(4)})`;
      this.ly.forEach((l, i) => tf(l, `${base} translate3d(0,0,${r2(kx(118) * i * e)}px)`));
    },
    measure() {
      if (!fx || !this.rig) return;
      this.pose(1);
      const pr = this.pin.getBoundingClientRect(), legX = OX + kx(1232);
      const pts = this.pt.map(p => { const r = p.getBoundingClientRect(); return { x: r.left - pr.left, y: r.top - pr.top }; });
      // labels never overlap: keep them at least 48px apart, top to bottom
      const order = pts.map((p, i) => i).sort((a, b) => pts[a].y - pts[b].y); let last = -1e9;
      const ys = []; for (const i of order) { ys[i] = Math.max(pts[i].y, last + 64); last = ys[i]; }
      this.ysA = ys.map(y => y - 9);
      // assembled: the same order, spread evenly from the screen's top to its bottom
      this.pose(0);
      const rr = this.rig.getBoundingClientRect(), top = rr.top - pr.top, hs = this.leg.map(li => li.offsetHeight);
      const bot = rr.bottom - pr.top - Math.max(...hs), n = order.length;
      this.ysB = []; order.forEach((i, k) => { this.ysB[i] = top + (bot - top) * k / Math.max(1, n - 1); });
      this.pose(1);
      this.lead.forEach((ld, i) => {
        const x0 = pts[i].x + 6, x1 = legX - 16;
        ld.style.left = r2(x0) + 'px'; ld.style.top = r2(ys[i]) + 'px'; ld.style.width = r2(Math.max(0, x1 - x0)) + 'px';
      });
      this.drawn = NaN;
    },
    render(u) {
      const lr = 1 - out3(seg(u, 0, 0.25));
      for (const ld of this.lead) tf(ld, `scaleX(${lr.toFixed(4)})`);
      const e = 1 - io3(seg(u, 0.15, 1.1));
      this.pose(e);
      // the plates' edges fade out in four steps over the last part of the assembly: each step repaints the layers once,
      // where a per-frame fade repainted all four every frame (and a CSS fade would split each layer in two)
      const pv = Math.ceil(Math.min(1, e / 0.3) * 4) / 4;
      for (const p of this.pl) op(p, pv);
      op(this.rf, seg(u, 1.1, 1.2));
      if (this.ysA) { const g = io3(seg(u, 0.8, 1.15)); this.leg.forEach((li, i) => tf(li, `translate3d(0,${r2(lerp(this.ysA[i], this.ysB[i], g))}px,0)`)); }
    }
  });

  // P4 Starter: an iris that matches the ring in Aurel's own design, then Aurel's later screens arrive one by one: the first two
  // (the same view with Quiet switched on) dissolve in place, the last (a different screen) wipes up over the one before.
  // Each change is spread over 0.4 screens of scroll and can never play faster than CHG ms however hard the page is flicked
  // (frames and pictures are layers; only their opacity and transforms change)
  const DB = '<span class="c2-unit">dB</span>';
  const WIPE = [[0.8, 1.2], [1.45, 1.85], [2.1, 2.5]], CHG = 600;
  const READ = ['Aurel · Starter demo', 'Aurel · 01 / 03 · Quiet off, 86 ' + DB, 'Aurel · 02 / 03 · Quiet on, 21 ' + DB, 'Aurel · 03 / 03 · Built to disappear'];
  scene('.c2-iris', {
    lo: -1, hi: 2.7, P: 600, idx: -1, q: [0, 0, 0], t: 0, boxed: true,
    init() {
      const el = this.el;
      this.circ = $('.c2-circ', el); this.inn = $('.c2-circ-in', el); this.h1 = $('.c2-ih1', el); this.h2 = $('.c2-ih2', el);
      this.lab = $('.c2-ilab', el); this.fw = $$('.c2-fw', el).map(w => ({ w, im: $('.c2-fr', w) })); this.read = $('.c2-iread', el);
      this.edge = $('.c2-edge', el);
      // the readout holds all four labels from the start and only shows one: swapping a class never inserts nodes, which on
      // this page would restyle the whole document (the shared CSS has html:has() rules)
      if (this.read) { this.read.innerHTML = READ.map((t, i) => `<span class="c2-ir${i ? '' : ' on'}">${t}</span>`).join(''); this.ir = $$('.c2-ir', this.read); }
      this.sl = ['t', 'b', 'l', 'r'].map(k => $(`.c2-sl[data-s=${k}]`, el));
    },
    measure() {
      if (!fx) { if (this.lab) this.lab.style.left = ''; return; }
      this.P = Math.max(kx(510), kx(453) + OX, VW - kx(893) - OX) + 24;
      const w = this.h1 ? this.h1.offsetWidth : 0;
      if (this.lab) this.lab.style.left = r2(OX + kx(453) - w) + 'px';
    },
    render(u, now) {
      // the halves slide out (CSS transition) as soon as the iris starts, so they are always fully on or fully off the screen;
      // the circle opens over 0.6 screens (not 0.8) so it is already growing fast as they leave, never a small ring alone.
      // On a fast flick it may not outrun their 0.75 s slide: its edge stays behind their inner edges (io3 of the slide time
      // is always at or under the CSS curve), and it catches up with the scroll as they go.
      const on = u > 0.12, P = on ? this.P : 0;
      if (on !== this.pOn) { this.pOn = on; this.t0 = this.snap ? -1e9 : now; }   // a jump (load, resize) waits for nothing
      let e = io3(seg(u, 0, 0.6)), capped = false;
      if (on && !this.snap) {
        const sc = (kx(214) + P * io3(clamp((now - this.t0) / 750))) / kx(690), ec = (sc - 360 / 1380) / (1 - 360 / 1380);
        if (e > ec) { e = Math.max(0, ec); capped = true; }
      }
      const s = lerp(360 / 1380, 1, e);
      tf(this.circ, `scale(${s.toFixed(5)})`); tf(this.inn, `scale(${(1 / s).toFixed(5)})`);
      // once the iris is fully open the round mask covers the whole screen: switch it off so the changes below never redraw it
      cls(this.circ, 'c2-open-iris', e >= 1);
      tf(this.h1, `translate3d(${r2(-P)}px,-50%,0)`); tf(this.h2, `translate3d(${r2(P)}px,-50%,0)`); tf(this.lab, `translate3d(${r2(-P)}px,0,0)`);
      const f = seg(u, 0.7, 0.9).toFixed(4);
      tf(this.sl[0], `scaleX(${f})`); tf(this.sl[1], `scaleX(${f})`); tf(this.sl[2], `scaleY(${f})`); tf(this.sl[3], `scaleY(${f})`);
      // the changes: each one's progress follows the scroll across WIPE[k] (in screens of scroll) but may move at most
      // dt / CHG per frame (dt capped at two 60 Hz frames, so a slow frame never makes it jump), so a fast flick still plays it
      // in full, and it keeps playing after the scroll stops
      const n = this.fw.length, W = [1];
      const dt = this.snap || !this.t ? 1e9 : Math.min(34, now - this.t), mx = dt / CHG;
      this.t = now; this.snap = false;
      // They also play strictly one after another: going forward a change waits until the one before it has finished, going
      // back it waits until the one after it is undone, so a fast jump plays 1, 2, 3 in turn instead of blurring them together
      let more = false;
      const tg = []; for (let k = 1; k < n; k++) tg.push(seg(u, WIPE[k - 1][0], WIPE[k - 1][1]));
      for (let k = n - 1; k >= 1; k--) {
        const q = this.q[k - 1], g = tg[k - 1];
        if (g < q && (k === n - 1 || this.q[k] <= 0)) this.q[k - 1] = q - g <= mx ? g : q - mx;
      }
      for (let k = 1; k < n; k++) {
        const q = this.q[k - 1], g = tg[k - 1];
        if (g > q && (k === 1 || this.q[k - 2] >= 1)) this.q[k - 1] = g - q <= mx ? g : q + mx;
      }
      for (let k = 1; k < n; k++) { const v = this.q[k - 1]; if (v !== tg[k - 1]) more = true; W.push(sine(v)); }
      let idx = 0, eo = 0, ep = 0;
      for (let k = 0; k < n; k++) {
        const p = W[k], f = this.fw[k], last = k === n - 1;
        let cov = false; for (let j = k + 1; j < n; j++) if (W[j] >= 1) cov = true;
        if (k && p > 0) idx = k;
        if (last && p > 0 && p < 1) { eo = Math.sin(Math.PI * p); ep = p; }
        // where each screen sits: still to come, it waits below the screen (clipped away, so it costs nothing to draw), except
        // from 0.15 screens of scroll before its change, when it waits in place at opacity 0 so its picture is decoded and
        // rastered before it is needed; once fully covered by a later screen it moves out of the way the same way.
        // Screens 1 and 2 dissolve in place (opacity only); screen 3 slides up while its picture holds still. Nothing drifts,
        // so the two layers never show the same interface twice.
        let y = 0, o = 1;
        if (k && p <= 0) { if (u > WIPE[k - 1][0] - 0.15) o = 0; else y = 100; }
        else if (cov) y = -100;
        else if (k && !last) o = p;
        else if (last) y = (1 - p) * 100;
        tf(f.w, `translate3d(0,${y.toFixed(3)}%,0)`);
        op(f.w, o);
        tf(f.im, `translate3d(0,${(y > 0 ? -y : 0).toFixed(3)}%,0)`);
      }
      tf(this.edge, `translate3d(0,${r2((1 - ep) * kx(650) - kx(120))}px,0)`); op(this.edge, eo);
      const shown = idx === 0 ? 0 : W[idx] >= 0.5 ? idx : idx - 1;
      if (shown !== this.idx) { if (this.ir) this.ir.forEach((x, i) => x.classList.toggle('on', i === shown)); this.idx = shown; }
      return more || capped;
    }
  });

  // P5 Lineup: one big Sentinel screen shrinks into its slot while the wall of 21 gathers round it
  scene('.c2-gather', {
    lo: -1, hi: 1.1, boxed: true,
    init() {
      const el = this.el;
      this.pin = $('.c2-pin', el); this.big = $('.c2-big', el); this.items = $$('.c2-gm', el); this.sli = $('.c2-lt[data-s]', el);
      this.sim = this.sli ? $('.c2-lim', this.sli) : null;
    },
    measure() {
      if (!fx || !this.big || !this.sim) return;
      for (const it of this.items) { it.__t = ''; it.style.transform = ''; }
      this.big.__t = ''; this.big.style.transform = '';
      const pr = this.pin.getBoundingClientRect(), rel = r => ({ x: r.left - pr.left + r.width / 2, y: r.top - pr.top + r.height / 2, w: r.width });
      const b = rel(this.big.getBoundingClientRect()), s = rel(this.sim.getBoundingClientRect());
      this.bc = b; this.sc = s; this.wB = b.w; this.wS = s.w;
      this.slots = this.items.map(it => (it === this.sli ? s : rel(it.getBoundingClientRect())));
      this.drawn = NaN;
    },
    render(u) {
      if (!this.bc) return;
      const e = io3(seg(u, 0, 1)), w = this.wB * Math.pow(this.wS / this.wB, e), r = w / this.wS;
      const cx = lerp(this.bc.x, this.sc.x, e), cy = lerp(this.bc.y, this.sc.y, e);
      tf(this.big, `translate3d(${r2(cx - this.bc.x)}px,${r2(cy - this.bc.y)}px,0) scale(${(w / this.wB).toFixed(5)})`);
      const rad = r2(lerp(12 * K, 12 * this.wB / w, e) || 12) + 'px';
      if (this.big.__r !== rad) { this.big.__r = rad; this.big.style.borderRadius = rad; }
      cls(this.big, 'off', e > 0.995);
      cls(this.sli, 'c2-capon', e > 0.97);
      this.items.forEach((it, i) => {
        const sl = this.slots[i], dx = cx + (sl.x - this.sc.x) * r - sl.x, dy = cy + (sl.y - this.sc.y) * r - sl.y;
        tf(it, e >= 1 ? 'none' : `translate3d(${r2(dx)}px,${r2(dy)}px,0)`);
      });
    }
  });

  // P6 How it works: the photo holds still (one static picture, painted once) while the steps scroll over it; a beam joins the three rounds
  scene('.c2-proc', {
    lo: -1.2, hi: 3,
    init() { this.row = $('.c2-steps', this.el); this.beam = $('.c2-beam', this.el); this.mk = $$('.c2-mk', this.el); },
    measure() {
      this.hi = this.h / VH + 0.2;
      const off = el => (el ? el.getBoundingClientRect().top + scrollY - this.top : 0);
      this.rowOff = off(this.row); this.drawn = NaN;
    },
    render(u) {
      const b = clamp((0.85 * VH - this.rowOff + u * VH) / (0.45 * VH));
      tf(this.beam, `scaleX(${b.toFixed(4)})`);
      this.mk.forEach((m, i) => cls(m, 'on', b >= [0.001, 0.5, 0.999][i]));
    }
  });

  // P7 / P8: the photo bands dolly in while they cross the screen
  const dolly = sel => scene(sel, {
    lo: -1.1, hi: 2,
    init() { this.img = $('.c2-bimg img', this.el); },
    measure() { this.hi = this.h / VH + 0.1; },
    render(u) { tf(this.img, `scale(${(1.06 - 0.06 * seg(u, -1, this.h / VH)).toFixed(4)})`); }
  });
  dolly('.c2-band-p'); dolly('.c2-band-r');

  // P9 finale: the same aperture as the opening, opening as the section arrives (no pin, no stop)
  scene('.c2-fin', {
    lo: -1.2, hi: 0.2,
    init() { const el = this.el; this.l1 = $('.c2-l1', el); this.l2 = $('.c2-l2', el); this.under = $('.c2-under', el); this.img = $('.c2-fimg', el); this.st = $('.c2-sh-t', el); this.sb = $('.c2-sh-b', el); },
    render(u) {
      const a = out3(clamp((1 + u) / 0.9)), H = kx(380);
      const gT = lerp(H / 2 - 2, 0, a), gB = lerp(H / 2 + 2, H, a);
      tf(this.st, `translate3d(0,${r2(gT - 0.505 * H)}px,0)`); tf(this.sb, `translate3d(0,${r2(gB - 0.495 * H)}px,0)`);
      tf(this.l1, `translate3d(0,${r2(gT)}px,0)`); tf(this.l2, `translate3d(0,${r2(gB - H)}px,0)`); tf(this.under, `translate3d(0,${r2(gB - H)}px,0)`);
      tf(this.img, `scale(${(1.08 - 0.08 * a).toFixed(4)})`);
    }
  });

  scenes.forEach(s => s.init && s.init());

  let raf = 0, sy = scrollY;
  const setTargets = () => { sy = scrollY; for (const s of scenes) s.tgt = clamp((sy - s.top) / VH, s.lo, s.hi); };
  // a scene's render may return true while it is still playing something on its own clock (the Aurel changes)
  const draw = (s, now) => { if (s.drawn !== s.cur || s.anim) { s.drawn = s.cur; use(s); s.anim = !!s.render(s.cur, now || performance.now()); use(null); } };
  const tick = now => {
    raf = 0; let busy = false;
    for (const s of scenes) {
      if (!s.live) continue;
      const dl = s.tgt - s.cur;
      if (Math.abs(dl) > 0.0004) {
        s.cur += dl * 0.14; busy = true;
        if (!s.going) { s.going = true; clearTimeout(s.to); s.el.classList.add('c2-go'); }
      } else {
        s.cur = s.tgt;
        if (s.going) { s.going = false; const el = s.el; s.to = setTimeout(() => el.classList.remove('c2-go'), 250); }
      }
      draw(s, now);
      if (s.anim) busy = true;
    }
    if (busy) kick();
  };
  const kick = () => { if (!raf && fx && !d.hidden) raf = requestAnimationFrame(tick); };
  const onScroll = () => { setTargets(); kick(); };
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
    for (const en of es) {
      const s = scenes.find(x => x.el === en.target); if (!s) continue;
      s.live = en.isIntersecting;
      if (s.live && fx) { s.cur = s.tgt; s.snap = true; draw(s); kick(); }
    }
  }, { rootMargin: '25% 0px' }) : null;
  const near = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
    for (const en of es) if (en.isIntersecting && fx) { ready(en.target); near.unobserve(en.target); }
  }, { rootMargin: '100% 0px' }) : null;

  const box = k => [k, (VW - 1440 * k) / 2, (VH - 900 * k) / 2];
  const setBox = (st, b) => { st.setProperty('--k', b[0].toFixed(5) + 'px'); st.setProperty('--ox', r2(b[1]) + 'px'); st.setProperty('--oy', r2(b[2]) + 'px'); };
  const vars = () => {
    VW = root.clientWidth; VH = innerHeight;
    const k = Math.min(VW / 1440, VH / 900);
    KS[0] = box(k); KS[1] = box(Math.min(k, KCAP)); use(null); jy(); STOP = Math.min(0.5, 440 / VH);
    setBox(body.style, KS[0]);
    for (const s of scenes) if (s.boxed) {
      const st = s.el.style;
      if (fx) { setBox(st, KS[1]); st.setProperty('--c2-ed', r2(KS[1][1] + 64 * KS[1][0]) + 'px'); }
      else for (const v of ['--k', '--ox', '--oy', '--c2-ed']) st.removeProperty(v);
    }
  };
  const clearAll = () => {
    for (const s of scenes) {
      for (const el of [s.el, ...s.el.querySelectorAll('[style]')]) { if (el.__t !== undefined) { el.__t = undefined; el.style.transform = ''; } if (el.__o !== undefined) { el.__o = undefined; el.style.opacity = ''; } }
      s.drawn = NaN;
    }
    $$('.c2-lead,.c2-legend li,.c2-ilab').forEach(el => { el.style.left = el.style.top = el.style.width = el.style.transform = ''; });
  };
  const measure = () => {
    vars();
    if (!fx) { if (open) open.measure(); return; }
    for (const s of scenes) { const r = s.el.getBoundingClientRect(); s.top = r.top + scrollY; s.h = r.height; }
    for (const s of scenes) if (s.measure) { use(s); s.measure(); use(null); }
    setTargets();
    for (const s of scenes) { s.cur = s.tgt; s.drawn = NaN; s.snap = true; draw(s); }
    kick();
  };
  /* ---------- the chapter readout in the nav (desktop 1280+): it swaps instantly when a chapter's top passes 40% of the screen ---------- */
  const WIDE = matchMedia('(min-width:1280px)');
  const chap = (() => {
    const brand = $('.nav .brand'), links = $('.nav nav ul'), secs = $$('[data-ch]');
    if (!brand || !secs.length) return null;
    const el = d.createElement('span'); el.className = 'c2-mono c2-read'; el.setAttribute('aria-hidden', 'true');
    brand.after(el);
    let tops = [], idx = -1, rq = 0;
    const update = () => {
      rq = 0; if (!WIDE.matches || !tops.length) return;
      const y = scrollY + innerHeight * 0.4; let i = 0;
      for (let k = 0; k < tops.length; k++) if (tops[k] <= y) i = k;
      // the text node's data is changed in place (no node inserted, so no whole-page restyle)
      if (i !== idx) { idx = i; if (el.firstChild) el.firstChild.data = secs[i].dataset.ch; else el.textContent = secs[i].dataset.ch; }
    };
    const measure = () => {
      if (!WIDE.matches) { cls(el, 'on', false); return; }
      tops = secs.map(s => s.getBoundingClientRect().top + scrollY);
      // sit just right of the wordmark; hide it if the longest label would come near the links
      el.style.left = r2(brand.offsetLeft + brand.offsetWidth + 22) + 'px';
      const was = el.textContent; el.textContent = '05 How it works';
      const r = el.getBoundingClientRect(), u = links && links.getBoundingClientRect();
      el.textContent = was;
      cls(el, 'on', !u || !u.width || r.right + 24 <= u.left);
      idx = -1; update();
    };
    addEventListener('scroll', () => { if (!rq && WIDE.matches) rq = requestAnimationFrame(update); }, { passive: true });
    return { measure };
  })();

  let mq = 0;
  const remeasure = () => { if (!mq) mq = requestAnimationFrame(() => { mq = 0; hydrate(); measure(); if (chap) chap.measure(); }); };

  const start = () => {
    if (fx) {
      addEventListener('scroll', onScroll, { passive: true });
      if (io) for (const s of scenes) io.observe(s.el);
      if (near) for (const s of scenes) near.observe(s.el);
    } else {
      removeEventListener('scroll', onScroll);
      if (io) io.disconnect();
      if (near) near.disconnect();
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      for (const s of scenes) { s.live = false; s.el.classList.remove('c2-go', 'c2-lit'); }
    }
  };

  /* ---------- phones and tablets: one-shot rises and the finale intro ---------- */
  const RISE = '.c2-stand .c2-pg,.c2-xstill,.c2-ring,.c2-pro .c2-after .c2-pg,.c2-ishots .c2-pg,.c2-row,.c2-proc-bg';
  let rio = null;
  const calm = () => {
    if (fx || rio || !('IntersectionObserver' in window)) return;
    rio = new IntersectionObserver(es => {
      for (const en of es) {
        if (!en.isIntersecting) continue;
        const t = en.target;
        if (t.classList.contains('c2-fin')) t.classList.add('c2-in'); else t.classList.add('c2-up');
        rio.unobserve(t);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (!rm) for (const el of $$(RISE)) { const r = el.getBoundingClientRect(); if (r.top > innerHeight) { el.classList.add('c2-rise'); rio.observe(el); } }
    const fin = $('.c2-fin'); if (fin) rio.observe(fin);
  };

  /* ---------- the page dial ---------- */
  const dial = $('#c2-pages');
  if (dial) {
    const PK = {
      s: ['Starter', '$284', 'A single page that introduces your business and gets people in touch.', 'plan_PI6FfWmjEqWBP', 0],
      p: ['Professional', '$568', 'A home page plus your services and a contact or booking page.', 'plan_nhAPjhAm2Hdoo', 1],
      m: ['Premium', '$994', 'A full business site: services, about, gallery, pricing and more.', 'plan_kayas42uF3j2w', 2]
    };
    const out = $('.c2-out'), q = s => $(s, out), cards = $$('.c2-pks .zh-pk');
    const n_ = q('.c2-o-n'), pk_ = q('.c2-o-pk'), amt_ = q('.c2-o-amt'), ln_ = q('.c2-o-ln'), go_ = q('.c2-o-go');
    let lastKey = '';
    const set = () => {
      const n = Math.round(+dial.value) || 4, key = n === 1 ? 's' : n <= 3 ? 'p' : 'm', [name, price, line, plan, ci] = PK[key];
      n_.textContent = n + (n === 1 ? ' page' : ' pages');
      dial.setAttribute('aria-valuetext', `${n} ${n === 1 ? 'page' : 'pages'}, ${name}`);
      dial.style.setProperty('--c2-p', `calc(14px + (100% - 28px) * ${((n - 1) / 6).toFixed(4)})`);
      if (key !== lastKey) {
        lastKey = key;
        pk_.textContent = name; amt_.textContent = price; ln_.textContent = line;
        go_.textContent = `Choose ${name} · ${price}`; go_.href = `https://whop.com/checkout/${plan}/`;
        go_.classList.toggle('ghost', key !== 'm');
        cards.forEach((c, i) => c.classList.toggle('c2-match', i === ci));
      }
    };
    dial.addEventListener('input', set); dial.addEventListener('change', set); set();
  }

  /* ---------- wiring ---------- */
  const onShown = () => {
    if (shown) return; shown = true;
    hydrate(); measure(); start(); calm(); if (chap) chap.measure();
    if (fx) { setTargets(); kick(); }
  };
  addEventListener('zs:shown', onShown);
  if (!root.classList.contains('loading')) setTimeout(onShown, 60);
  // before the loader lifts: lay out the first frame (state A) with the right numbers
  vars(); if (open) open.measure();
  addEventListener('load', remeasure);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(remeasure);
  addEventListener('zs:remeasure', remeasure);
  addEventListener('resize', remeasure);
  if ('ResizeObserver' in window) { let lastH = 0; new ResizeObserver(() => { const h = body.scrollHeight; if (h !== lastH) { lastH = h; remeasure(); } }).observe(body); }
  d.addEventListener('visibilitychange', () => { if (d.hidden) { if (raf) { cancelAnimationFrame(raf); raf = 0; } } else { setTargets(); kick(); } });
  const onFx = () => {
    const was = fx; fx = FXQ.matches; if (was === fx) return;
    clearAll(); if (fx) { const f = $('.c2-fin'); if (f) f.classList.remove('c2-in'); } hydrate(); start(); measure(); calm();
  };
  if (FXQ.addEventListener) FXQ.addEventListener('change', onFx); else if (FXQ.addListener) FXQ.addListener(onFx);
})();
