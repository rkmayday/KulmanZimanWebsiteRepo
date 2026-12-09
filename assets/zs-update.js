// Ziman Sites /update: the opening (the ZS pill stretches into a search bar and the headline types in, one scroll),
// the blank browser window that builds a site as you read, and the demo tabs. Only transforms, clip-paths and a few
// custom properties change while scrolling; nothing runs while its section is off screen.
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const eio = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const eo = t => 1 - Math.pow(1 - t, 3);
  const absTop = el => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; };

  /* ---------- demo tabs ---------- */
  const tabs = $$('.zu-tabs .zu-tab'), panes = $$('.zu-pane'), url = $('#zuUrl');
  const URLS = ['zimansites.com/samples/joule', 'zimansites.com/newsamples/grain', 'zimansites.com/samples/aurel'];
  tabs.forEach((t, i) => t.addEventListener('click', () => {
    tabs.forEach((x, j) => { x.classList.toggle('on', i === j); x.setAttribute('aria-selected', i === j); });
    panes.forEach((x, j) => { x.hidden = i !== j; x.classList.toggle('on', i === j); });
    if (url) url.textContent = URLS[i];
  }));

  /* ---------- opening ---------- */
  const open = $('#top'), search = $('#zuSearch'), bar = search && search.querySelector('.zu-bar'), logo = search && search.querySelector('.zu-pill-logo');
  const drop = $('#zuDrop'), under = $('#zuUnder'), peeks = $$('.zu-peek'), go = $('#zuGo'), cue = $('#zuCue');
  const typed = $('#zuTyped'), wordEl = $('#zuWord'), rows = drop ? [...drop.children] : [];
  const LEAD = 'Websites people ', WORDS = ['remember.', 'talk about.', 'come back to.', 'trust.'];
  let wi = 0, cycling = false, shown = -1;
  const setTyped = n => {   // n letters of "Websites people remember." (the word part keeps its blue span)
    if (n === shown) return; shown = n;
    const full = LEAD + WORDS[wi];
    const a = full.slice(0, Math.min(n, LEAD.length)), b = n > LEAD.length ? full.slice(LEAD.length, n) : '';
    typed.firstChild.nodeValue = a; wordEl.textContent = b;
  };
  let G = { top: 0, range: 1 };
  const measure = () => {
    if (!open) return;
    const vh = innerHeight, navh = parseFloat(getComputedStyle(document.body).getPropertyValue('--navh')) || 64;
    G.top = absTop(open); G.range = Math.max(1, open.offsetHeight - (vh - navh));
    if (RM) return;
    const lw = logo.offsetWidth, bw = bar.clientWidth;
    search.style.setProperty('--pw', Math.round(lw * 1.45 + 90) + 'px');
    logo.style.setProperty('--lx', Math.round(bw / 2 - (logo.offsetLeft + lw / 2)) + 'px');
    search.style.setProperty('--dh', drop.offsetHeight + 'px');
    open.dataset.stopY = Math.round(G.top + G.range * .9);
  };
  if (open) open.__refreshStop = () => { open.dataset.stopY = Math.round(absTop(open) + G.range * .9); };

  const cycle = () => {   // after the opening: the last word is deleted and the next one typed, like a search box
    if (cycling || RM) return; cycling = true;
    const step = () => {
      if (scrollY > G.top + G.range + innerHeight) { cycling = false; return; }   // off screen: stop until it comes back
      let n = WORDS[wi].length;
      const del = () => { if (n > 0) { n--; wordEl.textContent = WORDS[wi].slice(0, n); setTimeout(del, 38); } else { wi = (wi + 1) % WORDS.length; rows.forEach((r, i) => r.classList.toggle('on', i === wi)); typeIn(0); } };
      const typeIn = k => { if (k <= WORDS[wi].length) { wordEl.textContent = WORDS[wi].slice(0, k); setTimeout(() => typeIn(k + 1), 62); } else setTimeout(step, 2300); };
      del();
    };
    setTimeout(step, 1800);
  };

  let p0 = -1;
  const renderOpen = () => {
    if (!open || RM) return;
    const p = clamp((scrollY - G.top) / G.range);
    if (p === p0) return; p0 = p;
    search.style.setProperty('--wp', eio(seg(p, .04, .36)).toFixed(4));
    search.style.setProperty('--dp', eio(seg(p, .5, .7)).toFixed(4));
    under.style.setProperty('--up', eo(seg(p, .56, .76)).toFixed(4));
    peeks.forEach((k, i) => k.style.setProperty('--sl', eo(seg(p, .6 + i * .06, .8 + i * .06)).toFixed(4))); go.style.setProperty('--sl', eo(seg(p, .7, .9)).toFixed(4));
    cue.style.transform = `translate(-50%,${seg(p, 0, .06) * 80}px)`;
    if (!cycling) setTyped(Math.round(seg(p, .2, .52) * (LEAD + WORDS[wi]).length));
    if (p > .86) { setTyped((LEAD + WORDS[wi]).length); cycle(); }
  };

  /* ---------- the window that builds a site ---------- */
  const story = $('#story'), build = $('#zuBuild'), stepBar = $('#zuStepBar');
  let s0 = -1;
  const renderStory = () => {
    if (!story || RM) return;
    const r = story.getBoundingClientRect(), vh = innerHeight;
    if (r.bottom < -50 || r.top > vh + 50) return;
    let p = clamp((vh * .55 - r.top) / Math.max(1, r.height - vh * .7));
    if (innerWidth <= 860) { const b = build.getBoundingClientRect(); if (b.bottom < -50 || b.top > vh + 50) return; p = clamp((vh * .9 - b.top) / (vh * .75)); }   // phones: the window scrolls with the page
    if (Math.abs(p - s0) < .002) return; s0 = p;
    build.style.setProperty('--p', p.toFixed(3));
    build.classList.toggle('built', p > .42);
    stepBar.style.transform = `scaleX(${p.toFixed(3)})`;
  };

  if (RM) { if (build) build.classList.add('built'); if (stepBar) stepBar.style.transform = 'none'; }
  else if (typed) setTyped(0);

  let ticking = false;
  const frame = () => { ticking = false; renderOpen(); renderStory(); };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  const relayout = () => { measure(); p0 = s0 = -1; frame(); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', relayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  addEventListener('load', relayout);
  relayout();
})();
