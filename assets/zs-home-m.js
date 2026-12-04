// Ziman Sites home, PHONES (Dec 4): the phone-only sections (.zm, styled at the end of zs-home.css). No 3D here.
//   The top demos sit in a stack: swipe or tap the front one away and it flies to the back (it also turns on its own
//   every few seconds until you touch it). The story paragraph lights up word by word as it scrolls up the screen.
//   Cards and demos rise in as they arrive. Scroll work happens at most once a frame and only touches a few spans.
(() => {
  if (!matchMedia('(max-width:760px)').matches) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // the last word of the headline changes
  const rs = $$('.zm-rot > span'); let ri = 0;
  if (rs.length > 1 && !reduce) setInterval(() => { const a = rs[ri]; ri = (ri + 1) % rs.length; const b = rs[ri];
    a.className = 'out'; b.className = ''; setTimeout(() => { a.className = 'pre'; }, 760); }, 2700);

  // ---------- the demo stack ----------
  const stack = $('.zm-stack'), cards = $$('.zm-card'), now = $('#zmNow'), dots = $$('.zm-dots i');
  if (stack && cards.length) {
    let order = cards.map((_, i) => i), busy = false, auto = !reduce, timer = 0;
    const paint = () => {
      order.forEach((ci, pos) => { const c = cards[ci]; c.className = 'zm-card p' + pos; c.tabIndex = pos ? -1 : 0; });
      const f = cards[order[0]];
      if (now) { now.textContent = f.dataset.name + ' · Open demo →'; now.href = f.href; }
      dots.forEach((d, i) => d.classList.toggle('on', i === order[0]));
    };
    const next = (right) => {
      if (busy) return; busy = true;
      const f = cards[order[0]];
      f.classList.add('go'); if (right) f.classList.add('r');
      setTimeout(() => { order.push(order.shift()); paint(); setTimeout(() => { busy = false; }, 380); }, reduce ? 0 : 400);
    };
    const tick = () => { clearTimeout(timer); if (auto) timer = setTimeout(() => { if (!document.hidden && inView) next(false); tick(); }, 3400); };
    let inView = true;
    new IntersectionObserver(es => { inView = es[0].isIntersecting; }).observe(stack);
    // a swipe sideways flings the front card; a tap does too (the link under the stack opens the demo)
    let x0 = 0, y0 = 0, t0 = 0, moved = false;
    stack.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); moved = false; }, { passive: true });
    stack.addEventListener('touchmove', e => { const t = e.touches[0]; if (Math.abs(t.clientX - x0) > 8 || Math.abs(t.clientY - y0) > 8) moved = true; }, { passive: true });
    stack.addEventListener('touchend', e => {
      const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) { auto = false; clearTimeout(timer); next(dx > 0); }
    }, { passive: true });
    stack.addEventListener('click', e => { e.preventDefault(); if (moved && Date.now() - t0 > 0) { moved = false; return; } auto = false; clearTimeout(timer); next(false); });
    stack.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); auto = false; next(e.key === 'ArrowRight'); } });
    paint(); tick();
  }

  // ---------- the story paragraph lights up word by word ----------
  const read = $('.zm-read'); let words = [], lit = -1;
  if (read) {
    read.innerHTML = read.textContent.trim().split(/\s+/).map(w => '<span class="w">' + w + '</span>').join(' ');
    words = $$('.w', read);
    if (reduce) words.forEach(w => w.classList.add('on'));
  }
  let ask = false;
  const frame = () => {
    ask = false;
    if (!words.length || reduce) return;
    const r = read.getBoundingClientRect(), vh = innerHeight;
    // the first word lights when the paragraph's top is 80% down the screen, the last when its bottom is at 45%
    const q = Math.min(1, Math.max(0, (vh * .8 - r.top) / Math.max(1, r.height + vh * .35)));
    const n = Math.round(q * words.length);
    if (n === lit) return;
    for (let i = 0; i < words.length; i++) { const on = i < n; if (on !== (i < lit)) words[i].classList.toggle('on', on); }
    lit = n;
  };
  addEventListener('scroll', () => { if (!ask) { ask = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener('resize', () => { lit = -1; frame(); });
  frame();

  // ---------- things rise in as they arrive ----------
  const rv = $$('.zm-rv');
  if (reduce || !('IntersectionObserver' in window)) rv.forEach(el => el.classList.add('in'));
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    rv.forEach(el => io.observe(el)); }
})();
