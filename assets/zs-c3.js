/* Ziman Sites, concept 3 "DNA" (zimansites.com/concept3): the page's own script, in two independent parts.
   1. the demo pictures (below): filled in once the loader has lifted.
   2. THE HELIX (further down): one self-contained block that draws the glossy white double helix behind the words.
   Everything is scoped to this page (classes c3-*); the shared parts (loader, menu, popup, cursor) are zs-draft-page.js. */
(() => {
  'use strict';
  const D = document, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];

  // ---------- the demo pictures: filled in once the loader has lifted (the loader waits for every <img> in the page) ----------
  let imgsDone = false;
  const fillImgs = () => {
    if (imgsDone) return; imgsDone = true;
    $$('.c3-card').forEach(card => {
      const img = $('img', card); if (img) { img.loading = 'lazy'; }
      $$('[data-srcset]', card).forEach(el => { el.srcset = el.dataset.srcset; el.removeAttribute('data-srcset'); });
    });
  };
  addEventListener('zs:shown', fillImgs);
  addEventListener('load', () => setTimeout(fillImgs, 4000));   // a safety net if the loader's event never comes

  // The hero's end (data-hero-end, kept up to date by the helix block on resize; Dec 10: no longer a scroll stop, Ryder: "there should be no scroll stop on the site")
  // The hero's stop (data-stop-y, kept up to date by the helix block on resize) is where the opening ends; above it the
  // hero is pinned and nothing scrolls under the bar. Reads only scrollY and that cached number: no layout reads.
  const hero = $('.c3-hero'), html = D.documentElement;
  if (hero) {
    let on = null;
    const inHero = () => {
      const stop = +hero.dataset.heroEnd || 0, v = stop > 0 && scrollY < stop - 1;
      if (v !== on) { on = v; html.classList.toggle('c3-inhero', v); }
    };
    addEventListener('scroll', inHero, { passive: true });
    if (window.MutationObserver) new MutationObserver(inHero).observe(hero, { attributes: true, attributeFilter: ['data-hero-end'] });
    inHero();
  }
})();

/* =====================================================================================================================
   THE HELIX: this block only boots it; the helix itself is assets/c3/helix/helix.js (three.js + pmndrs postprocessing +
   N8AO, MIT/BSD, bundled and self-hosted; sources and build in tools/c3-helix/), lit by assets/c3/helix/studio.hdr (a CC0
   Poly Haven studio, greyed). Every shape is our own code. Owned by the helix team: please do not re-tune it here.
   What the rest of the page relies on:
   - markup: .c3-gl[data-three][data-env] > canvas (fixed, full screen, behind the words; data-three = the bundle URL,
     data-env = the studio HDR); the acts follow .c3-hero > .c3-pin (sticky, act 1), .c3-inter (act 2, the rise) and
     .c3-end (act 3, the ending field); on touch screens the field is drawn once into .c3-end > .c3-endf canvas (inside
     the section, scrolled natively by the browser, sticky once the section reaches the top), never into the fixed canvas;
   - after the first frame is drawn: dispatchEvent(new CustomEvent('zs:progress', { detail: 1 })) (the loader waits for it);
     under the loader only that first frame is drawn, the rest starts on 'zs:shown';
   - no WebGL 2: add "zs-no3d" and "c3-calm" to <html>; reduced motion: add "c3-calm" (both also fire zs:progress). The CSS
     then hides the canvas, shows the stills (assets/c3/helix-*.webp, rendered from this scene) and makes the hero one
     plain screen;
   - smooth.js: the hero carries data-stop-y and hero.__refreshStop() re-measures it (the end of the hero act), so one
     scroll on a computer plays the opening and glides to a stop there (0 = no stop, in calm mode).
   Phones: same acts, lighter geometry, one direct pass (MSAA, baked AO, no depth of field), native scroll, one rAF loop,
   no layout reads in the frame, nothing drawn while the menu or a panel covers the page.
   ===================================================================================================================== */
(() => {
  'use strict';
  const D = document, html = D.documentElement;
  const $ = (s, r = D) => r.querySelector(s);
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const touch = !fine;
  const offTop = e => { let t = 0; while (e) { t += e.offsetTop; e = e.offsetParent; } return t; };

  const box = $('.c3-gl'), cv = box && $('canvas', box);
  const hero = $('.c3-hero'), pin = hero && $('.c3-pin', hero), inter = $('.c3-inter'), end = $('.c3-end');
  let fired = false;
  const ready3d = () => { if (fired) return; fired = true; dispatchEvent(new CustomEvent('zs:progress', { detail: 1 })); };
  const still = nogl => { if (nogl) html.classList.add('zs-no3d'); html.classList.add('c3-calm'); ready3d(); };
  // the desktop opening: scrolling plays the hero's act (no scroll stop since Dec 10)
  // the desktop opening: one scroll plays the hero's act, then the page glides to a stop right where it ends (smooth.js)
  const M = { hero: { top: 0, h: 1, pin: 1 }, inter: { top: 1e9, h: 1 }, end: { top: 1e9, h: 1 }, vis: innerHeight };
  if (hero) hero.__heroEnd = () => { hero.dataset.heroEnd = Math.round(offTop(hero) + hero.offsetHeight - innerHeight); };

  // touch screens (Dec 15, Ryder, recording 19-47: "the text moves. IT SHOULD NEVER MOVE"): the interlude's line never
  // scrolls. It stays still in the middle of the screen (fixed, zs-c3.css) and only fades in while the helix rises through
  // its section, and out after. Reduced motion or no WebGL ("c3-calm") keep the plain line in the page.
  const one = inter && $('.c3-say-one', inter);
  if (touch && one && !RM) {
    html.classList.add('c3-one');
    let shown = false, q = 0;
    // Dec 15 (Ryder: phones, "the texts need to fade in nicely and fade out nicely. It needs to be exactly when the strand
    // starts and ends"): with the videos (c3-vid) the fade follows the scroll itself: it starts the moment the strand's top
    // reaches the line and is fully in a fifth of a screen later; on the way out it starts a fifth of a screen before the
    // strand's bottom reaches the line and is gone exactly as it does (both ends measured past the video's own soft edges)
    let rv = null, lit = -1;
    const look = () => {
      q = 0;
      if (html.classList.contains('c3-vid')) {
        rv = rv || $('.c3v-rise', inter); const r = (rv || inter).getBoundingClientRect(), c = innerHeight / 2 + one.offsetHeight / 2;
        const a = r.top + r.height * .04, b = r.bottom - r.height * .04, F = innerHeight * .2;
        let k = Math.max(0, Math.min(1, (c - a) / F, (b - c) / F)); k = Math.round(k * k * (3 - 2 * k) * 100) / 100;
        if (k !== lit) { lit = k; one.style.opacity = k; one.style.pointerEvents = k > .5 ? 'auto' : 'none'; }
        return;
      }
      const r = inter.getBoundingClientRect(), c = innerHeight / 2;
      const v = r.top + innerHeight * .1 < c && r.bottom - innerHeight * .15 > c;
      if (v !== shown) { shown = v; one.classList.toggle('c3-on', v); }
    };
    const ask = () => { if (!q) q = requestAnimationFrame(look); };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('load', ask); ask();
  }
  // computers (Dec 15, Ryder: "the text never stays still on desktop right here. it moves with the strand... make it still
  // with the strand behind it like on the mobile version"): the same fixed line in the middle of the screen, faded by where
  // the live 3D strand is (helix.js calls X.onRise every frame with its top and bottom on screen): in from the moment its
  // top reaches the line, full a fifth of a screen later; out a fifth of a screen before its bottom passes the line
  let onRise = null;
  if (!touch && one && !RM) {
    html.classList.add('c3-one');
    let lit = -1;
    onRise = (top, bot) => {
      let k = 0;
      if (top != null) {
        const h = bot - top, a = top + h * .04, b = bot - h * .04, c = innerHeight / 2 + one.offsetHeight / 2, F = innerHeight * .2;
        k = Math.max(0, Math.min(1, (c - a) / F, (b - c) / F)); k = Math.round(k * k * (3 - 2 * k) * 100) / 100;
      }
      if (k !== lit) { lit = k; one.style.opacity = k; one.style.pointerEvents = k > .5 ? 'auto' : 'none'; }
    };
  }

  const webgl = () => {
    try { const c = D.createElement('canvas'), g = c.getContext('webgl2');   // the helix needs WebGL 2
      if (!g) return false; const l = g.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); return true; } catch (e) { return false; }
  };

  // phones (Dec 15, Ryder: "Instead of having the 3d dna as the background and it keeps glitching, Lets make it a VIDEO"):
  // no WebGL at all. The three DNA parts are videos rendered from the same 3D scene (2x, one full turn in 40 s, a
  // seamless loop) and they scroll with the page like any picture: the opening's spin in its pinned screen (exactly the
  // phone opening of Dec 14), the rising one in the interlude (behind the line that never moves), the ending's pieces
  // behind the last call to action. They play on their own and run 1.75x while the page scrolls, easing back after.
  const VID = touch && innerWidth < 768;
  function videos() {
    html.classList.add('c3-vid');
    const base = box.dataset.three.replace(/helix\/helix\.js.*$/, 'vid/'), vids = [];
    let rate = 1, goal = 1, raf = 0, idleT = 0;
    const mkv = (holder, name, eager, ver) => {
      if (!holder) return null;
      const v = D.createElement('video');
      v.className = 'c3v c3v-' + name; v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
      ['muted', 'playsinline', 'loop'].forEach(a => v.setAttribute(a, ''));
      v.setAttribute('aria-hidden', 'true'); v.disablePictureInPicture = true; v.preload = eager ? 'auto' : 'metadata';
      v.poster = base + name + '.webp' + (ver || ''); v.src = base + name + '.mp4' + (ver || '');   // (videos carry no hash: a changed one gets a new ?v)
      v.addEventListener('playing', () => { v.playbackRate = Math.round(rate * 20) / 20; });
      holder.insertBefore(v, holder.firstChild); vids.push(v); return v;
    };
    const hv = mkv(pin, 'hero', true);
    mkv(inter, 'rise', false);
    mkv(end && $('.c3-endf > i', end), 'field', false, '?v=2');   // v2 (Dec 15): the top strand centred, no two strands ever touch
    // the loader waits for the opening's first picture (never more than 2.5 s)
    if (hv) { hv.addEventListener('loadeddata', ready3d, { once: true }); hv.addEventListener('error', ready3d, { once: true }); }
    setTimeout(ready3d, 2500);
    // each plays only while near the screen (a phone never decodes one nobody sees)
    const play = v => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    if (window.IntersectionObserver) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.preload = 'auto'; play(e.target); } else e.target.pause(); }), { rootMargin: '60% 0px' });
      vids.forEach(v => io.observe(v));
    } else vids.forEach(play);
    // scrolling: 1.75x, easing up and back down (playback rate in steps of .05, never a jump)
    const step = () => {
      raf = 0; rate += (goal - rate) * .14; if (Math.abs(goal - rate) < .02) rate = goal;
      const r = Math.round(rate * 20) / 20;
      vids.forEach(v => { if (!v.paused && v.playbackRate !== r) v.playbackRate = r; });
      if (rate !== goal) raf = requestAnimationFrame(step);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
    addEventListener('scroll', () => { goal = 1.75; kick(); clearTimeout(idleT); idleT = setTimeout(() => { goal = 1; kick(); }, 180); }, { passive: true });
  }

  function boot() {
    if (VID && hero && !RM && box) { videos(); return; }
    const gl = webgl();   // tested first, so "zs-no3d" is set whenever WebGL 2 is missing, whatever path is taken
    if (!cv || !hero || RM || !gl) { still(!gl); return; }
    const go = () => {
      try {
        window.ZSHelix.start({ D, cv, box, hero, pin, inter, end, M, touch, still, ready3d, offTop, onRise, env: box.dataset.env,
          dev: /[?&]c3dev/.test(location.search) });   // ?c3dev: tuning hooks on window.__c3 (never used by visitors)
      } catch (e) { box.style.display = 'none'; still(true); }
    };
    if (window.ZSHelix) { go(); return; }
    const s = D.createElement('script'); s.src = box.dataset.three; s.async = true;
    s.onload = () => window.ZSHelix ? go() : still(true); s.onerror = () => still(true);
    D.head.appendChild(s);
  }

  // start after the shared page script has set up the loader (its listener for 'zs:progress' comes first)
  let booted = false;
  const boot1 = () => { if (!booted) { booted = true; boot(); } };
  if (D.readyState === 'complete') boot1(); else D.addEventListener('DOMContentLoaded', boot1, { once: true });
  addEventListener('load', boot1, { once: true });
})();
