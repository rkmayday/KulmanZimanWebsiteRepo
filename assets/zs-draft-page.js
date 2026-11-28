// Ziman Sites redesign (draft), every page: the loader, the menu bar, titles that fly in, headings that light up word by word, the showroom read-out, the steps, the tilting price cards
document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  addEventListener('scroll', () => $('.nav').classList.toggle('stuck', scrollY > 20), { passive: true });
  // ---------- menu on small screens ----------
  const burger = $('.burger');
  burger && burger.addEventListener('click', () => { const o = document.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', String(o)); });
  $$('.drawer a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));
  // ---------- settings (saved on this device): theme, text size, custom cursor, 3D scene, animations, smooth scrolling ----------
  const html = document.documentElement, fineP = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const DEF = { theme: 'dark', size: 'm', cursor: true, three: true, motion: !reduce, smooth: true };
  let set = { ...DEF }; try { Object.assign(set, JSON.parse(localStorage.getItem('zs-settings') || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem('zs-settings', JSON.stringify(set)); } catch (e) {} };
  let dot, ring;
  if (fineP) {
    dot = document.createElement('div'); dot.className = 'cur-dot'; ring = document.createElement('div'); ring.className = 'cur-ring'; document.body.append(dot, ring);
    let x = -100, y = -100, rx = -100, ry = -100;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; dot.style.translate = x + 'px ' + y + 'px';
      html.classList.toggle('cur-hot', !!(e.target.closest && e.target.closest('a,button,summary,input,label,.idc,.tier,.tool'))); }, { passive: true });
    const follow = () => { rx += (x - rx) * .22; ry += (y - ry) * .22; ring.style.translate = rx + 'px ' + ry + 'px'; requestAnimationFrame(follow); }; follow();
  }
  // smooth scrolling off: a wheel listener that runs first and lets the browser scroll normally
  addEventListener('wheel', e => { if (!set.smooth) e.stopImmediatePropagation(); }, { capture: true, passive: true });
  const apply = () => {
    html.classList.toggle('light', set.theme === 'light');
    html.classList.toggle('tx-l', set.size === 'l'); html.classList.toggle('tx-xl', set.size === 'xl');
    html.classList.toggle('has-cur', set.cursor && fineP);
    html.classList.toggle('no3d', !set.three); html.classList.toggle('zs-no3d', !set.three || html.classList.contains('webgl-missing'));
    html.classList.toggle('calm', !set.motion);
    $$('[data-theme]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.theme === set.theme)));
    $$('[data-size]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.size === set.size)));
    $$('[data-set]').forEach(b => b.setAttribute('aria-checked', String(!!set[b.dataset.set])));
    dispatchEvent(new Event('zs:remeasure'));
  };
  $$('[data-theme]').forEach(b => b.addEventListener('click', () => { set.theme = b.dataset.theme; save(); apply(); }));
  $$('[data-size]').forEach(b => b.addEventListener('click', () => { set.size = b.dataset.size; save(); apply(); }));
  $$('[data-set]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.set; set[k] = !set[k]; save(); apply(); }));
  const panel = $('.setp');
  const openP = () => { if (!panel) return; document.body.classList.remove('menu-open'); panel.hidden = false; requestAnimationFrame(() => panel.classList.add('open')); setTimeout(() => $('.setp-x').focus(), 60); };
  const closeP = () => { if (!panel) return; panel.classList.remove('open'); setTimeout(() => { panel.hidden = true; }, 450); };
  $$('[data-open-settings]').forEach(b => b.addEventListener('click', openP));
  panel && panel.addEventListener('click', e => { if (e.target === panel) closeP(); });
  $('.setp-x') && $('.setp-x').addEventListener('click', closeP);
  addEventListener('keydown', e => { if (e.key === 'Escape' && panel && !panel.hidden) closeP(); });
  $('.setp-reset') && $('.setp-reset').addEventListener('click', () => { set = { ...DEF }; save(); apply(); });
  apply();

  // loading screen
  const ld = $('.ld'), root = document.documentElement; let real = 0, shown = 0, finished = false; const tStart = performance.now();
  addEventListener('zs:progress', e => { real = Math.max(real, e.detail); });
  addEventListener('load', () => { if (root.classList.contains('zs-no3d')) real = 1; });
  setTimeout(() => { real = 1; }, 7000);
  const finish = () => { if (finished) return; finished = true; root.classList.remove('loading'); ld.classList.add('out'); scrollTo(0, 0);
    dispatchEvent(new Event('zs:shown')); setTimeout(() => ld.remove(), 1100); };
  const tickL = now => { const minT = Math.min(1, (now - tStart) / 900); shown += (Math.min(real, minT) - shown) * .12; if (real >= 1 && minT >= 1 && shown > .995) shown = 1;
    $('.ld-n').textContent = Math.round(shown * 100); ld.style.setProperty('--lp', shown.toFixed(3));
    if (shown >= 1) setTimeout(finish, 180); else requestAnimationFrame(tickL); };
  if (reduce) { real = 1; } requestAnimationFrame(tickL);

  // letters
  $$('[data-split]').forEach(el => { let n = 0; el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="sp" aria-hidden="true">${[...w].map(c => `<i style="--n:${n++}">${c}</i>`).join('')}</span>`).join(' '); });
  // words
  const sws = $$('[data-sw]').map(el => { const ws = el.textContent.trim().split(/\s+/); el.innerHTML = ws.map(w => `<span>${w}</span>`).join(' '); return el; });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .25 });
  $$('[data-split],.rv').forEach(el => reduce ? el.classList.add('in') : io.observe(el));
  $$('[data-split]').forEach(el => { const txt = el.getAttribute('aria-label'), n = el.querySelectorAll('.sp > i').length;
    const settle = () => { el.textContent = txt; el.removeAttribute('aria-label'); };
    if (reduce) return settle();
    const later = () => setTimeout(settle, 1000 + n * 28 + 80);
    new MutationObserver((m, o) => { if (el.classList.contains('in')) { o.disconnect();
      if (document.documentElement.classList.contains('loading')) addEventListener('zs:shown', later, { once: true }); else later(); } }).observe(el, { attributes: true, attributeFilter: ['class'] }); });
  // showroom read-out
  const items = $$('.show-list li'), N = items.length, bar = $('.si-bar'); if (bar) bar.innerHTML = items.map(() => '<i></i>').join('');
  let cur = -1;
  const setDemo = i => { if (i === cur) return; cur = i; const d = items[i].dataset;
    $('.si-n').textContent = String(i + 1).padStart(2, '0'); $('.si-name').innerHTML = `<span>${d.name}</span>`; $('.si-ind').innerHTML = d.ind; $('.si-desc').textContent = d.desc;
    $('.si-open').href = items[i].querySelector('a').getAttribute('href'); $('.si-feat').classList.toggle('on', !!d.feat);
    [...bar.children].forEach((b, k) => b.classList.toggle('on', k === i)); };
  if (N) setDemo(0);
  const steps = $$('.step'), proc = $('#process');
  const tick = () => {
    const vh = innerHeight;
    sws.forEach(el => { const r = el.getBoundingClientRect(), p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (vh * .45))), sp = el.children;
      [...sp].forEach((s, k) => s.classList.toggle('on', reduce || k < p * (sp.length + 1))); });
    if (N && $('.show')) { const sh = $('.show').getBoundingClientRect(), p = Math.min(1, Math.max(0, -sh.top / Math.max(1, sh.height - vh))); setDemo(Math.min(N - 1, Math.round(p * (N - 1)))); }
    if (proc) { const pr = proc.getBoundingClientRect(), q = (vh * .6 - pr.top) / Math.max(1, pr.height * .7); steps.forEach((s, k) => s.classList.toggle('on', reduce || q > k / 3)); }
  };
  let raf = 0; addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; tick(); }); }, { passive: true }); tick();
  // industries: the panel under the pointer opens (tap on phones)
  const idcs = $$('.idc'); const openI = c => idcs.forEach(x => x.classList.toggle('open', x === c));
  idcs.forEach(c => { c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') openI(c); });
    c.addEventListener('click', e => { if (!c.classList.contains('open')) { e.preventDefault(); openI(c); } }); });
  // showroom: clicking the demo in front opens it
  $('.show-pin') && $('.show-pin').addEventListener('click', e => { if (e.target.closest('a,button')) return; const r = $('.show-pin').getBoundingClientRect(), y = (e.clientY - r.top) / r.height, x = e.clientX / innerWidth;
    if (y > .25 && y < .7 && x > .3 && x < .7) location.href = $('.si-open').href; });
  if ($('.show-pin')) $('.show-pin').style.cursor = 'pointer';
  // price cards tilt toward the pointer
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce) $$('.tier').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--ry', ((x - .5) * 10).toFixed(2) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 8).toFixed(2) + 'deg'); c.style.setProperty('--lx', x * 100 + '%'); c.style.setProperty('--ly', y * 100 + '%'); });
    c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); }); });
  // the --vh unit
  // the screen height unit: computers follow every resize (a window dragged taller or shorter); phones only follow a new
  // width or a turn, because their address bar changes the height all the time while scrolling
  const desk = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const vh = () => { document.documentElement.style.setProperty('--vh', innerHeight / 100 + 'px'); dispatchEvent(new Event('zs:remeasure')); };
  vh(); let w = innerWidth, hh = innerHeight; addEventListener('resize', () => { if (innerWidth !== w || (desk && innerHeight !== hh)) { w = innerWidth; hh = innerHeight; vh(); } });
});
