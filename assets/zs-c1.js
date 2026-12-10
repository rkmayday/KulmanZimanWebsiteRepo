// Ziman Sites, concept 1 "Mission Control" (zimansites.com/concept1). Vanilla JS, no libraries, no copied code.
// Desktop mode (html.c1-desk: a wide window, a mouse, no reduced motion) runs the scroll scenes from one rAF loop that only
// reads measurements cached on resize. The calm version (phones, tablets, touch, reduced motion) has no scroll work at all:
// observers only. Text is never faded or revealed: only photos, lines, the wall and the camera move.
(() => {
  const d = document, html = d.documentElement;
  const $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const RMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const DQ = matchMedia('(min-width:1100px) and (hover:hover) and (pointer:fine)');
  const wantDesk = () => DQ.matches && !RMQ.matches;
  let desk = html.classList.contains('c1-desk');
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const seg = (v, a, b) => clamp((v - a) / (b - a));
  const inOutCubic = v => (v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
  const inOutSine = v => -(Math.cos(Math.PI * v) - 1) / 2;
  // style writes only when the value changes (custom properties too)
  const css = (el, prop, val) => {
    if (!el) return; const c = el.__c1 || (el.__c1 = {});
    if (c[prop] === val) return; c[prop] = val;
    if (prop[0] === '-') el.style.setProperty(prop, val); else el.style[prop] = val;
  };
  // text writes change the existing text node in place: replacing the node (textContent) counts as adding and removing
  // children, which makes the site's html:has(dialog[open]) cursor rules restyle the whole page on every frame
  const txt = (el, v) => { if (!el || el.textContent === v) return; const n = el.firstChild;
    if (n && n.nodeType === 3 && !n.nextSibling) n.data = v; else el.textContent = v; };
  const on = (t, ev, fn, o) => t && t.addEventListener(ev, fn, o || { passive: true });
  const mqOn = (m, fn) => (m.addEventListener ? m.addEventListener('change', fn) : m.addListener(fn));

  // ---------------------------------------------------------------------------------------------- pictures
  // Every picture waits in data-src / data-srcset. The first view of the current mode is set right now (the loader then waits
  // for it); everything else streams in after the loader, as it comes near the screen. The other mode's pictures sit in
  // display:none boxes, so they are never fetched.
  const load = img => {
    if (!img || (!img.dataset.src && !img.dataset.srcset)) return;
    const pic = img.parentElement && img.parentElement.tagName === 'PICTURE' ? img.parentElement : null;
    if (pic) pic.querySelectorAll('source[data-srcset]').forEach(s => { s.srcset = s.dataset.srcset; s.removeAttribute('data-srcset'); });
    img.decoding = 'async';
    if (img.dataset.srcset) { img.srcset = img.dataset.srcset; img.removeAttribute('data-srcset'); }
    if (img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); }
  };
  const firstView = () => (desk ? [$('.c1-plate img'), ...$$('.c1-tile img')] : [$('.c1-corr-img'), ...$$('.c1-door img')]);
  firstView().forEach(load);
  let lateOn = false;
  const late = () => {
    if (lateOn) return; lateOn = true;
    if (!('IntersectionObserver' in window)) { $$('img[data-src],img[data-srcset]').forEach(load); return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      if (e.target.tagName === 'IMG') load(e.target); else $$('img', e.target).forEach(load);
    }), { rootMargin: '150% 0px' });
    // a swipeable row loads all of its cards together (the row clips the ones off to the side)
    const rows = $$('.c1-row');
    rows.forEach(r => io.observe(r));
    $$('img[data-src],img[data-srcset]').forEach(im => { if (!im.closest('.c1-row')) io.observe(im); });
  };
  addEventListener('zs:shown', () => setTimeout(late, 60), { once: true });
  addEventListener('load', () => setTimeout(late, 3000), { once: true });   // in case the loader script never says so

  // ---------------------------------------------------------------------------------------------- real readouts
  const two = n => String(n).padStart(2, '0');
  const clocks = $$('[data-c1="clock"]'), hms = $$('[data-c1="clock-hm"]');
  const tick = () => {
    const t = new Date(), hm = two(t.getHours()) + ':' + two(t.getMinutes());
    clocks.forEach(el => txt(el, hm + ':' + two(t.getSeconds()))); hms.forEach(el => txt(el, hm));
  };
  tick(); setInterval(() => { if (!d.hidden) tick(); }, 1000);
  const viewEl = $('[data-c1="view"]');
  const view = () => txt(viewEl, innerWidth + ' × ' + innerHeight + ' · DPR ' + (+(devicePixelRatio || 1).toFixed(2)));
  view();
  // your delivery deadline if you order today: the same day next month (clamped to that month's length), in your time zone
  (() => {
    const now = new Date(), y = now.getFullYear(), m = now.getMonth() + 1;
    const due = new Date(y, m, Math.min(now.getDate(), new Date(y, m + 1, 0).getDate()));
    let f; try { f = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); } catch (e) { return; }
    txt($('[data-c1="order"]'), f.format(now)); txt($('[data-c1="due"]'), f.format(due));
  })();

  // ---------------------------------------------------------------------------------------------- 00 the opening (desk)
  const O = { sec: $('#top'), stage: $('#top .c1-stage'), wall: $('.c1-wall'), grid: $('.c1-grid'), md: $('.c1-md'),
    plate: $('.c1-plate'), pimg: $('.c1-plate img'), hud: $('.c1-hud'), bar: $('.c1-prog i'),
    seq: $('[data-c1="seq"]'), cue: $('[data-c1="cue"]'), p: -1, top: 0, R: 1, idle: 0, mv: false };
  const measureOpen = sh => {
    if (!O.sec) return;
    O.R = Math.round(1.2 * sh);
    css(O.sec, 'height', (sh + O.R) + 'px');
    const sw = O.stage.clientWidth;
    const cx = O.grid.offsetLeft + O.md.offsetLeft + O.md.offsetWidth / 2;
    const cy = O.grid.offsetTop + O.md.offsetTop + O.md.offsetHeight / 2;
    // the corridor plate: the doorway (790 x 700 of the 1580 x 1200 plate, centred on 790, 650) sits around the main display
    const ps = Math.max(.5 * sw / 790, cy / 650, (sh - cy) / 550, cx / 790, (sw - cx) / 790);
    // the wall starts exactly inside the doorway (never wider or taller than it, so the plate can darken without showing it)
    const k = Math.min(.95, 790 * ps / sw, 350 * ps / Math.max(cy, sh - cy), 395 * ps / Math.max(cx, sw - cx));
    const pg = Math.max(1.05, cx / (395 * ps), (sw - cx) / (395 * ps), cy / (350 * ps), (sh - cy) / (350 * ps));
    O.k = k; O.pg = pg; O.Z = 1.12 * pg * (1 - k) / (1.12 * pg - 1);
    css(O.plate, 'left', (cx - 790 * ps).toFixed(1) + 'px'); css(O.plate, 'top', (cy - 650 * ps).toFixed(1) + 'px');
    css(O.plate, 'width', (1580 * ps).toFixed(1) + 'px'); css(O.plate, 'height', (1200 * ps).toFixed(1) + 'px');
    css(O.plate, 'transformOrigin', (790 * ps).toFixed(1) + 'px ' + (650 * ps).toFixed(1) + 'px');
    css(O.wall, 'transformOrigin', cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px');
    O.p = -1;
  };
  const frameOpen = y => {
    if (!O.sec) return;
    const p = clamp((y - O.top) / O.R);
    if (p === O.p) return; O.p = p;
    const e = inOutCubic(p), W = Math.pow(O.k, 1 - e), c = 1 - O.k / W, P = O.Z / (O.Z - c);
    css(O.wall, 'transform', W > .999 ? 'none' : 'scale(' + W.toFixed(5) + ')');
    if (P >= O.pg) css(O.plate, 'visibility', 'hidden');
    else { css(O.plate, 'visibility', 'visible'); css(O.plate, 'transform', P < 1.0001 ? 'none' : 'scale(' + P.toFixed(5) + ')'); }
    css(O.pimg, 'opacity', (1 - .45 * seg(e, .25, .75)).toFixed(3));
    css(O.hud, '--c1-hs', (1 - seg(e, .4, .9)).toFixed(3));
    css(O.bar, 'transform', 'scaleX(' + p.toFixed(4) + ')');
    txt(O.seq, 'SEQ ' + String(Math.round(p * 100)).padStart(3, '0') + '%');
    txt(O.cue, p >= .995 ? 'On station' : 'Scroll to enter');
    // a compositor layer only while it moves (the headline re-rasterises razor sharp once the page rests)
    const moving = p > 0 && p < 1;
    if (moving !== O.mv) { O.mv = moving; css(O.wall, 'willChange', moving ? 'transform' : 'auto'); css(O.plate, 'willChange', moving ? 'transform' : 'auto'); }
    clearTimeout(O.idle);
    if (moving) O.idle = setTimeout(() => { O.mv = false; css(O.wall, 'willChange', 'auto'); css(O.plate, 'willChange', 'auto'); }, 240);
  };
  if (O.stage) {
    // one scroll plays the opening, then the page stops with the wall filling the screen (smooth.js reads these)
    O.stage.__refreshStop = () => {
      if (desk) { O.stage.dataset.stopY = String(Math.round(O.top + O.R)); O.stage.dataset.stopUp = '1'; }
      else { delete O.stage.dataset.stopY; delete O.stage.dataset.stopUp; }
    };
    // keyboard users never tab around a half-size wall
    on(O.wall, 'focusin', () => { if (desk && O.p < 1) scrollTo({ top: O.top + O.R, behavior: 'instant' }); });
  }
  // the 21 feeds on the wall only run while the opening is on screen and the tab is visible
  let openVis = false;
  const feedRun = () => O.sec && O.sec.classList.toggle('on', desk && openVis && !d.hidden);
  if (O.sec && 'IntersectionObserver' in window) new IntersectionObserver(es => { openVis = es[es.length - 1].isIntersecting; feedRun(); }).observe(O.sec);
  on(d, 'visibilitychange', feedRun);

  // ---------------------------------------------------------------------------------------------- 01 selected feeds (desk)
  const F = { sec: $('#work'), layers: $$('.c1-layer'), films: $$('.c1-film'), infos: $$('.c1-fi'), sels: $$('.c1-sel button'),
    selBar: $('.c1-sel-bar'), ticks: $$('.c1-ticks3 i'), code: $('[data-c1="feed-code"]'), name: $('[data-c1="feed-name"]'),
    src: $('[data-c1="feed-src"]'), frame: $('[data-c1="frame"]'), i: 0, top: 0, R: 1, selY: [0, 48, 96], anim: null };
  const FEED = [['PRM-01', 'Joule', '/samples/joule'], ['PRO-01', 'GRAIN', '/newsamples/grain'], ['STR-01', 'Aurel', '/samples/aurel']];
  const measureFeeds = sh => {
    if (!F.sec) return;
    F.R = Math.round(2.1 * sh);
    css(F.sec, 'height', (sh + F.R) + 'px');
    if (F.sels.length) F.selY = F.sels.map(b => b.offsetTop - F.sels[0].offsetTop);
    css(F.selBar, 'transform', 'translateY(' + F.selY[F.i] + 'px)');
  };
  const pickFeed = (raw, cur) => {   // a little hysteresis at 1/3 and 2/3 so a feed never flickers on a boundary
    let i = Math.max(0, Math.min(2, Math.floor(raw)));
    if (i > cur && raw - i < .03) i = Math.max(cur, i - 1);
    else if (i < cur && i + 1 - raw < .03) i = Math.min(cur, i + 1);
    return i;
  };
  const showFeed = (i, slide) => {
    const prev = F.i; if (i === prev) return; F.i = i;
    // the words swap at once (never faded)
    F.infos.forEach((el, k) => { el.hidden = k !== i; });
    F.sels.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    css(F.selBar, 'transform', 'translateY(' + (F.selY[i] || 0) + 'px)');
    F.ticks.forEach((t, k) => t.classList.toggle('on', k === i));
    txt(F.code, FEED[i][0]); txt(F.name, FEED[i][1]); txt(F.src, FEED[i][2]);
    // the picture comes in like a downlink: the new feed slides down over the old one, a blue scan line on its edge
    if (F.anim) { F.anim.cancel(); F.anim = null; }
    F.layers.forEach((L, k) => { L.classList.toggle('on', k === i); L.classList.toggle('out', slide && k === prev); L.classList.remove('dl'); });
    const L = F.layers[i]; if (!slide || !L || !L.animate) { F.layers.forEach(x => x.classList.remove('out')); return; }
    L.classList.add('dl');
    const a = F.anim = L.animate([{ transform: 'translateY(-100%)' }, { transform: 'translateY(0)' }], { duration: 700, easing: 'cubic-bezier(.65,0,.35,1)' });
    a.onfinish = () => { if (F.anim !== a) return; F.anim = null; L.classList.remove('dl'); F.layers.forEach(x => x.classList.remove('out')); };
  };
  const frameFeeds = y => {
    if (!F.sec || !F.films.length) return;
    const raw = clamp((y - F.top) / F.R) * 3, i = pickFeed(raw, F.i);
    if (i !== F.i) showFeed(i, true);
    const v = inOutSine(seg(clamp(raw - i), .15, .85));   // scroll inside the site, from its hero to its next part
    css(F.films[i], 'transform', 'translate3d(0,' + (-50 * v).toFixed(3) + '%,0)');
    txt(F.frame, v >= .5 ? '02 / 02' : '01 / 02');
  };
  F.sels.forEach((b, k) => on(b, 'click', () => { if (desk) scrollTo({ top: Math.round(F.top + (k + .5) / 3 * F.R), behavior: 'smooth' }); else showFeed(k, false); }));
  // "See the work" lands where the feeds are pinned (not under the menu bar)
  d.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href="#work"]');
    if (!a || !desk || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); scrollTo({ top: F.top, behavior: 'smooth' });
  }, true);

  // ---------------------------------------------------------------------------------------------- photo bands (desk parallax)
  const B = $$('.c1-band').map(el => ({ el, img: $('.c1-band-img img', el), top: 0, h: 0 }));
  const frameBands = (y, vh) => B.forEach(b => {
    if (!b.img || y + vh < b.top - 40 || y > b.top + b.h + 40) return;
    const pb = clamp((y + vh - b.top) / (vh + b.h));
    css(b.img, 'transform', 'translate3d(0,' + (-.16 * b.h * (1 - pb)).toFixed(1) + 'px,0)');
  });

  // ---------------------------------------------------------------------------------------------- 04 launch sequence (desk)
  const L = { sec: $('#launch'), bg: $('.c1-lbg-in'), sts: $$('.c1-st'), mks: $$('.c1-lmk li'), fill: $('.c1-lfill'),
    head: $('.c1-head'), rail: $('.c1-lrail'), top: 0, R: 1, rw: 0, a: -1, e: -1 };
  const measureLaunch = sh => {
    if (!L.sec) return;
    L.R = Math.round(2.1 * sh);
    css(L.sec, 'height', (sh + L.R) + 'px');
    L.rw = L.rail ? L.rail.clientWidth : 0; L.e = -1;
  };
  if (L.sec) L.sec.__refreshStop = () => {
    // the page stops when the sequence starts and again at Launch, and glides through it no faster than 1400 px a second
    if (desk) { L.sec.dataset.stops = Math.round(L.top) + ',' + Math.round(L.top + L.R); L.sec.dataset.glide = '1400'; }
    else { delete L.sec.dataset.stops; delete L.sec.dataset.glide; }
  };
  const frameLaunch = (y, vw, vh) => {
    if (!L.sec || y + vh < L.top - 40 || y > L.top + L.R + vh) return;
    const p = clamp((y - L.top) / L.R), e = clamp((p - .04) / .92);
    css(L.bg, 'transform', 'translate3d(' + (-.03 * vw * p).toFixed(1) + 'px,0,0)');
    if (e === L.e) return; L.e = e;
    css(L.head, 'transform', 'translate3d(' + (e * L.rw).toFixed(1) + 'px,0,0)');
    css(L.fill, 'transform', 'scaleX(' + e.toFixed(4) + ')');
    L.mks.forEach((m, k) => m.classList.toggle('on', e * 5 >= k - .001));
    const a = Math.min(5, Math.floor(e * 5 + .5));
    if (a !== L.a) { L.a = a; L.sts.forEach((s, k) => s.classList.toggle('on', k === a)); L.mks.forEach((m, k) => m.classList.toggle('cur', k === a)); }
  };

  // ---------------------------------------------------------------------------------------------- 07 the final push (desk)
  const E = { sec: $('#start'), img: $('.c1-end-ph'), top: 0 };
  const frameEnd = (y, vh) => {
    if (!E.img || y + vh < E.top - 40) return;
    const pe = clamp((y + vh - E.top) / vh);
    css(E.img, 'transform', 'scale(' + (1.08 - .08 * pe).toFixed(4) + ')');
  };

  // ---------------------------------------------------------------------------------------------- the loop and the measuring
  let vw = 0, vh = 0, raf = 0, mainH = 0;
  const main = $('.c1-main');
  const docTop = (el, y) => el.getBoundingClientRect().top + y;
  const frame = () => {
    raf = 0; if (!desk) return;
    const y = scrollY;
    frameOpen(y); frameFeeds(y); frameBands(y, vh); frameLaunch(y, vw, vh); frameEnd(y, vh);
    d.body.classList.toggle('c1-over', !!O.sec && y < O.top + O.R + 4);
  };
  const measure = () => {
    vw = html.clientWidth; vh = innerHeight; view();
    if (!desk) { mainH = main ? main.offsetHeight : 0; return; }
    // heights first (each pinned scene is exactly one screen plus its scroll length), then the positions they produce
    measureOpen(vh); measureFeeds(vh); measureLaunch(vh);
    const y = scrollY;
    if (O.sec) O.top = docTop(O.sec, y);
    if (F.sec) F.top = docTop(F.sec, y);
    if (L.sec) L.top = docTop(L.sec, y);
    if (E.sec) E.top = docTop(E.sec, y);
    B.forEach(b => { b.top = docTop(b.el, y); b.h = b.el.offsetHeight; });
    if (O.stage) O.stage.__refreshStop();
    if (L.sec) L.sec.__refreshStop();
    mainH = main ? main.offsetHeight : 0;
    frame();
  };
  // back to the calm layout (a desktop window made narrow, or reduced motion switched on): undo every scene
  const teardown = () => {
    [O.sec, F.sec, L.sec].forEach(s => s && css(s, 'height', ''));
    [O.wall, O.plate, L.bg, L.head, L.fill, E.img, ...F.films, ...B.map(b => b.img)].forEach(el => el && css(el, 'transform', ''));
    [O.wall, O.plate].forEach(el => el && css(el, 'willChange', ''));
    if (O.stage) O.stage.__refreshStop(); if (L.sec) L.sec.__refreshStop();
    d.body.classList.remove('c1-over'); O.p = -1; L.e = -1; L.a = -1;
    if (F.anim) { F.anim.cancel(); F.anim = null; } F.layers.forEach(x => x.classList.remove('out', 'dl'));
    feedRun();
  };
  const setMode = () => {
    const want = wantDesk(); if (want === desk) return;
    desk = want;
    html.classList.toggle('c1-desk', desk); html.classList.toggle('c1-calm', !desk);
    if (!desk) teardown();
    firstView().forEach(load);
    measure(); feedRun(); doorRun(); barUpd();
  };
  mqOn(DQ, setMode); mqOn(RMQ, setMode);
  let mraf = 0; const remeasure = () => { if (!mraf) mraf = requestAnimationFrame(() => { mraf = 0; measure(); }); };
  on(window, 'resize', remeasure); on(window, 'zs:remeasure', remeasure); on(window, 'load', remeasure); on(window, 'pageshow', remeasure);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(remeasure);
  // content that changes height (the live reviews, a bigger text size) moves everything below it
  if (main && 'ResizeObserver' in window) new ResizeObserver(() => { if (main.offsetHeight !== mainH) remeasure(); }).observe(main);
  on(window, 'scroll', () => { if (desk && !raf) raf = requestAnimationFrame(frame); });
  measure();

  // ---------------------------------------------------------------------------------------------- calm hero: the doorway feed
  const doors = $$('.c1-door img'), doorLab = $('[data-c1="door"]');
  const DOORL = ['PRM-01 · Joule', 'PRO-01 · GRAIN', 'STR-01 · Aurel'];
  let di = 0, doorT = 0, heroVis = false;
  const doorStep = () => {
    const n = (di + 1) % doors.length, im = doors[n]; if (!im) return;
    const go = () => { if (!doorT) return; doors[di].classList.remove('on'); im.classList.add('on'); di = n; txt(doorLab, DOORL[n]); };
    if (im.complete && im.naturalWidth) go(); else if (im.decode) im.decode().then(go, () => {});
  };
  const doorRun = () => {
    const run = !desk && heroVis && !d.hidden && !RMQ.matches && doors.length > 1;
    if (run && !doorT) doorT = setInterval(doorStep, 3500);
    else if (!run && doorT) { clearInterval(doorT); doorT = 0; }
  };
  const hero = $('#hero');
  if (hero && 'IntersectionObserver' in window) new IntersectionObserver(es => { heroVis = es[es.length - 1].isIntersecting; doorRun(); }).observe(hero);
  on(d, 'visibilitychange', doorRun); mqOn(RMQ, doorRun);

  // ---------------------------------------------------------------------------------------------- calm: the sticky Get started bar
  const sbar = $('.c1-bar'); let past = false; const near = new Map();
  const barUpd = () => sbar && sbar.classList.toggle('c1-up', !desk && past && ![...near.values()].some(Boolean));
  if (sbar && 'IntersectionObserver' in window) {
    const acts = $('.c1-hero-acts');
    if (acts) new IntersectionObserver(es => { const e = es[es.length - 1]; past = !e.isIntersecting && e.boundingClientRect.bottom < 0; barUpd(); }).observe(acts);
    const endIO = new IntersectionObserver(es => { es.forEach(e => near.set(e.target, e.isIntersecting)); barUpd(); });
    [$('#start'), $('footer.zf')].forEach(el => el && endIO.observe(el));
  }

  // ---------------------------------------------------------------------------------------------- 02 inspect, 03 preflight poll
  const ins = $('.c1-inspect');
  if (ins && !RMQ.matches && 'IntersectionObserver' in window) {
    ins.classList.add('armed');
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return; io.disconnect();
      const shot = $('.c1-ins-shot', ins); if (shot) ins.style.setProperty('--c1-sh', shot.offsetHeight + 'px');
      ins.classList.add('on');
    }, { threshold: .3 });
    io.observe(ins);
  }
  const bw = $('.c1-boardw');
  if (bw && !RMQ.matches && 'IntersectionObserver' in window) {
    bw.classList.add('armed');
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return; io.disconnect();
      const board = $('.c1-board', bw), bar = $('.c1-poll', bw), H = board.offsetHeight, T = board.offsetTop;
      // each row's square fills as the sweep passes its middle (the sweep eases, so the delays follow the same curve)
      $$('li', board).forEach(li => {
        const f = clamp((li.offsetTop - T + li.offsetHeight / 2) / H), t = Math.acos(1 - 2 * f) / Math.PI;
        const sq = $('.c1-sq', li); if (sq) sq.style.transitionDelay = Math.round(1400 * t) + 'ms';
      });
      bw.classList.add('on');
      if (bar && bar.animate) {
        bar.style.top = T + 'px'; bar.style.visibility = 'visible';
        bar.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(' + H + 'px)' }], { duration: 1400, easing: 'cubic-bezier(.45,0,.55,1)' })
          .onfinish = () => { bar.style.visibility = 'hidden'; };
      }
    }, { threshold: .4 });
    io.observe(bw);
  }

  // ---------------------------------------------------------------------------------------------- 05 flight plan: the page tuner
  // packages, prices, pages and checkout links are read from the shared price cards, so they always match the live site
  const best = $('.c1-pks .zh-pk.best');
  if (best && !$('.c1-rec', best)) best.insertAdjacentHTML('afterbegin', '<em class="c1-rec">Recommended</em>');
  const PK = $$('.c1-pks .zh-pk').map(el => {
    const name = ($('h3', el) || {}).textContent || '', pages = (($('small', el) || {}).textContent || '').trim();
    const m = pages.match(/(\d+)(?:\D+(\d+))?/), a = $('a.btn', el);
    return { el, name: name.trim(), pages, lo: m ? +m[1] : 0, hi: m ? +(m[2] || m[1]) : 0,
      price: parseInt((($('.amt', el) || {}).textContent || '').replace(/\D/g, ''), 10) || 0, href: a ? a.getAttribute('href') : '' };
  }).filter(p => p.lo && p.price && p.href);
  const radios = $$('.c1-pages [role=radio]');
  const RO = { name: $('[data-c1="pk-name"]'), rec: $('[data-c1="pk-rec"]'), pages: $('[data-c1="pk-pages"]'),
    live: $('[data-c1="pk-live"]'), btn: $('[data-c1="pk-btn"]'), cols: $$('[data-c1="odo"] > span') };
  let pg = 4;
  const choose = (n, focus) => {
    const pk = PK.find(p => n >= p.lo && n <= p.hi); if (!pk) return;
    pg = n;
    radios.forEach(b => { const s = +b.dataset.pg === n; b.setAttribute('aria-checked', String(s)); b.tabIndex = s ? 0 : -1; if (s && focus) b.focus(); });
    txt(RO.name, pk.name); txt(RO.pages, pk.pages);
    if (RO.rec) RO.rec.hidden = !(best && pk.el === best);
    if (RO.btn) { if (RO.btn.getAttribute('href') !== pk.href) RO.btn.setAttribute('href', pk.href); txt(RO.btn, 'Choose ' + pk.name + ' · $' + pk.price); }
    txt(RO.live, pk.name + ', ' + pk.price + ' dollars, paid once');
    const digits = String(pk.price).padStart(RO.cols.length, '0').slice(-RO.cols.length);
    RO.cols.forEach((col, k) => { const t = 'translateY(' + (-100 * +digits[k]) + '%)'; [...col.children].forEach(i => css(i, 'transform', t)); });
    PK.forEach(p => p.el.classList.toggle('c1-on', p === pk));
  };
  if (PK.length && radios.length) {
    radios.forEach(b => on(b, 'click', () => choose(+b.dataset.pg, false)));
    const grp = radios[0].parentElement;
    grp.addEventListener('keydown', e => {
      let n = pg;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = pg % 7 + 1;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (pg + 5) % 7 + 1;
      else if (e.key === 'Home') n = 1; else if (e.key === 'End') n = 7; else return;
      e.preventDefault(); choose(n, true);
    });
    choose(pg, false);
  }
})();
