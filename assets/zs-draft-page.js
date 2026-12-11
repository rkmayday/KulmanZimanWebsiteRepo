// Ziman Sites redesign (draft), every page: the loader, the menu bar, titles that fly in, headings that light up word by word, the showroom read-out, the steps, the tilting price cards
document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let navEl = null;   // (looked up once, not on every scroll event)
  addEventListener('scroll', () => { if (!navEl || !navEl.isConnected) navEl = $('.nav'); if (navEl) navEl.classList.toggle('stuck', scrollY > 20); }, { passive: true });
  // ---------- menu on small screens ----------
  const burger = $('.burger');
  burger && burger.addEventListener('click', () => { const o = document.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', String(o)); });
  $$('.drawer a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));
  // ---------- settings (saved on this device): theme, text size, custom cursor, 3D scene, animations, smooth scrolling ----------
  const html = document.documentElement, fineP = matchMedia('(hover: hover) and (pointer: fine)').matches;
  // (v571 saved a lower 3D quality on slow computers; that was undone in v572, so its saved values are cleared)
  try { ['zs-lite', 'zs-q3d', 'zs-q3d-home'].forEach(k => localStorage.removeItem(k)); } catch (e) {}
  const DEF = { theme: 'dark', size: 'm', cursor: true, smooth: true };   // the custom cursor is ON by default (Ryder, Dec 9 night: 'the site should automatically have the custom cursor on'); it was off for a few hours for the hover lag, now fixed without the colour-invert blend   // the 3D scene and animations are part of the site: always on
  let set = { ...DEF }; try { Object.assign(set, JSON.parse(localStorage.getItem('zs-settings') || '{}')); } catch (e) {}
  set.theme = 'dark'; if (!['m', 'l', 'xl'].includes(set.size)) set.size = 'm';
  if (!set.cursorPicked2) set.cursor = true;   // a saved 'off' from before this counts only if it was chosen in Settings after the cursor came back on   // no white theme any more; a bad saved text size is reset
  const save = () => { try { localStorage.setItem('zs-settings', JSON.stringify(set)); } catch (e) {} };
  // the custom cursor (Dec 11): the computer's own cursor showing our dot (a ring over anything clickable), so the system
  // draws it at full speed however busy the page is (a dot drawn by the page moved at a few frames a second on Ryder's
  // Mac). zs-draft.css holds the images; here only its colour: dark over light backgrounds, white over dark
  if (fineP) {
    let x = 0, y = 0, toneAt = 0, toneT = 0, dk = null, rnd = false;
    // over a round button (settings, menu, close...) the cursor stays a small dot, no ring: a second ring off-centre around a centred icon looked wrong (Ryder, Dec 9)
    // (the answer is kept per element until the window is resized: content sliding under a still pointer while the page
    // scrolls fires pointerover all the time, and measuring there forced a layout in the middle of the scroll)
    let roundK = new WeakMap();
    const round = el => { if (!el) return null; if (roundK.has(el)) return roundK.get(el) ? el : null;
      const r = el.getBoundingClientRect(); let ok = false;
      if (!(r.width > 72 || Math.abs(r.width - r.height) > 2)) ok = (parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0) >= r.width / 2 - 1;
      if (r.width) roundK.set(el, ok); return ok ? el : null; };   // (a size of 0, e.g. mid scale-in, is not kept)
    addEventListener('resize', () => { roundK = new WeakMap(); }); addEventListener('zs:remeasure', () => { roundK = new WeakMap(); });
    const lum = c => { const m = c && c.match(/[\d.]+/g); if (!m || (m.length > 3 && +m[3] < .5)) return null; return (.2126 * m[0] + .7152 * m[1] + .0722 * m[2]) / 255; };
    // the background under the pointer, looked up at most every 90 ms (and after a scroll); the class only changes when it flips
    const tone = () => { toneT = 0; toneAt = performance.now();
      let el = document.elementFromPoint(x, y), L = null;
      for (; el && L === null; el = el.parentElement) L = lum(getComputedStyle(el).backgroundColor);
      if (L === null) L = lum(getComputedStyle(document.body).backgroundColor) ?? 0;
      const v = L > .5; if (v !== dk) { dk = v; html.classList.toggle('zc-dk', v); } };
    dk = (lum(getComputedStyle(document.body).backgroundColor) ?? 0) > .5; html.classList.toggle('zc-dk', dk);   // the page's own background until the pointer moves
    // (it runs just after the next frame is drawn, when the layout is already up to date, so elementFromPoint never forces
    // a layout in the middle of a scroll frame)
    const toneSoon = () => { if (toneT) return; const w = Math.max(0, 90 - (performance.now() - toneAt));
      toneT = setTimeout(() => requestAnimationFrame(() => setTimeout(tone, 0)), w); };
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || !set.cursor) return; x = e.clientX; y = e.clientY; toneSoon(); }, { passive: true });
    addEventListener('scroll', () => { if (set.cursor) toneSoon(); }, { passive: true });
    const HOT = 'a,button,summary,label,select,[role=tab],[role=button],[role=switch],.idc,.tier,.tool,.dc,.cbox,input[type=range],input[type=checkbox],input[type=radio]';
    document.addEventListener('pointerover', e => { if (!set.cursor) return; const t = e.target instanceof Element ? e.target : null;
      const r = !!round(t && t.closest(HOT)); if (r !== rnd) { rnd = r; html.classList.toggle('zc-round', r); } }, { passive: true });
  }
  // smooth scrolling off: a wheel listener that runs first and lets the browser scroll normally
  addEventListener('wheel', e => { if (!set.smooth) e.stopImmediatePropagation(); }, { capture: true, passive: true });
  const apply = () => {
    html.classList.remove('light');   // the site is always black (Ryder, Dec 2: the white theme is gone for good)
    html.classList.toggle('tx-l', set.size === 'l'); html.classList.toggle('tx-xl', set.size === 'xl');
    html.classList.toggle('zc', !!(set.cursor && fineP));
    $$('button[data-theme]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.theme === set.theme)));
    $$('[data-size]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.size === set.size)));
    $$('[data-set]').forEach(b => b.setAttribute('aria-checked', String(!!set[b.dataset.set])));
    dispatchEvent(new Event('zs:remeasure'));
  };
  // only the theme BUTTONS: the Claude preview puts data-theme on the page's <html> too, which made every click switch to white mode
  $$('button[data-theme]').forEach(b => b.addEventListener('click', () => { set.theme = b.dataset.theme; save(); apply(); }));
  // the text size: a pill slides to the picked size and the label pops (Ryder, Dec 2: it switched with no animation)
  const seg = $('.setp .seg'), pill = seg ? document.createElement('i') : null;
  if (pill) { pill.className = 'seg-pill'; pill.setAttribute('aria-hidden', 'true'); seg.prepend(pill); seg.classList.add('has-pill'); }
  const placePill = slide => { if (!pill) return; const b = seg.querySelector('[aria-pressed="true"]'); if (!b || !b.offsetWidth) return;
    if (!slide) pill.style.transition = 'none';
    pill.style.width = b.offsetWidth + 'px'; pill.style.transform = 'translateX(' + b.offsetLeft + 'px)';
    if (!slide) { void pill.offsetWidth; pill.style.transition = ''; } };
  addEventListener('resize', () => placePill(false));
  $$('[data-size]').forEach(b => b.addEventListener('click', () => { const was = set.size; set.size = b.dataset.size; save(); apply(); placePill(true);
    if (was !== set.size) { b.classList.toggle('pop', false); void b.offsetWidth; b.classList.toggle('pop', true); } }));
  $$('[data-set]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.set; set[k] = !set[k]; if (k === 'cursor') set.cursorPicked2 = true; save(); apply(); }));
  const panel = $('.setp');
  const openP = () => { if (!panel) return; document.body.classList.remove('menu-open'); panel.hidden = false; placePill(false); requestAnimationFrame(() => panel.classList.add('open')); setTimeout(() => $('.setp-x').focus(), 60); };
  const closeP = () => { if (!panel) return; panel.classList.remove('open'); setTimeout(() => { panel.hidden = true; }, 450); };
  $$('[data-open-settings]').forEach(b => b.addEventListener('click', openP));
  panel && panel.addEventListener('click', e => { if (e.target === panel) closeP(); });
  $('.setp-x') && $('.setp-x').addEventListener('click', closeP);
  addEventListener('keydown', e => { if (e.key === 'Escape' && panel && !panel.hidden) closeP(); });
  $('.setp-reset') && $('.setp-reset').addEventListener('click', () => { set = { ...DEF }; save(); apply(); placePill(true); });
  apply();
  // ---------- the Get started popup ----------
  const stp = $('.stp');
  const openS = e => { if (!stp) return; e && e.preventDefault(); document.body.classList.remove('menu-open'); stp.hidden = false; requestAnimationFrame(() => stp.classList.add('open')); setTimeout(() => $('.stp-x').focus(), 60); };
  const closeS = () => { if (!stp) return; stp.classList.remove('open'); setTimeout(() => { stp.hidden = true; }, 380); };
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-start]'); if (a) openS(e); });
  stp && stp.addEventListener('click', e => { if (e.target === stp) closeS(); });
  $('.stp-x') && $('.stp-x').addEventListener('click', closeS);
  addEventListener('keydown', e => { if (e.key === 'Escape' && stp && !stp.hidden) closeS(); });

  // loading screen
  // only on entering the site (once per visit) or after clicking a Ziman Sites logo (ZS); other pages and Home in the menu open straight away
  const ld = $('.ld'), root = document.documentElement; let real = 0, shown = 0, finished = !root.classList.contains('loading'); const tStart = performance.now();
  if (finished) { ld && ld.remove(); setTimeout(() => dispatchEvent(new Event('zs:shown')), 0); }
  // the loading screen shows again only after a click on either ZS (top left, or the footer's); Home in the menu skips it (Ryder, Dec 11)
  $$('.nav .brand, .zf-brand').forEach(a => a.addEventListener('click', () => { try { sessionStorage.removeItem('zs-in'); } catch (e) {} }));
  // the loader waits for EVERYTHING on the page (Ryder, Dec 9: "all the stuff loads AFTER the loading screen"): the 3D scene,
  // every image (lazy ones are fetched now, while the loader is up), the fonts and the page's own load event
  let p3 = 0, fontsOK = false, loaded = false; const imgs = finished ? [] : [...document.images];
  imgs.forEach(im => { if (im.loading === 'lazy') im.loading = 'eager'; if (!im.complete) { im.addEventListener('load', upd, { once: true }); im.addEventListener('error', upd, { once: true }); } });
  function upd() { const n = imgs.filter(im => im.complete).length + (fontsOK ? 1 : 0) + (loaded ? 1 : 0), pa = n / (imgs.length + 2);
    real = Math.max(real, Math.min(p3, pa)); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fontsOK = true; upd(); }); else fontsOK = true;
  addEventListener('zs:progress', e => { p3 = Math.max(p3, e.detail); upd(); });
  addEventListener('load', () => { loaded = true; if (root.classList.contains('zs-no3d')) p3 = 1; upd(); });
  if (document.readyState === 'complete') { loaded = true; if (root.classList.contains('zs-no3d')) p3 = 1; }
  setTimeout(() => { real = 1; }, 9000);   // never hold anyone on the loader longer than this (a very slow connection)
  const finish = () => { if (finished) return; finished = true; try { sessionStorage.setItem('zs-in', '1'); } catch (e) {} root.classList.remove('loading'); ld.classList.add('out'); scrollTo(0, 0);
    dispatchEvent(new Event('zs:shown')); setTimeout(() => ld.remove(), 1100); };
  let lastL = 0; const tickL = now => { const minT = Math.min(1, (now - tStart) / 900), dt = Math.min(.1, lastL ? (now - lastL) / 1000 : .016); lastL = now;
    shown += (Math.min(real, minT) - shown) * (1 - Math.pow(.88, dt * 60)); if (real >= 1 && minT >= 1 && shown > .96) shown = 1;   // eases by time, not frames, so a busy page can't stall it
    $('.ld-n').textContent = Math.round(shown * 100); ld.style.setProperty('--lp', shown.toFixed(3));
    if (shown >= 1) setTimeout(finish, 180); else requestAnimationFrame(tickL); };
  if (reduce) { real = 1; } if (!finished) requestAnimationFrame(tickL);


  // reviews: shown live from Whop; the copy built into the page stays if that fails. The browser asks Whop's public review
  // query itself (Whop allows any site to read it): Whop hosting never runs our worker, so /api/reviews only answers
  // "App error" on the live site (Dec 7). /api/reviews stays as a second try for any host that does run the worker.
  const WHOP_Q = 'query fetchCompanyReviews($id: ID!) { publicCompany(id: $id) { reviews(first: 20) { nodes { id description stars createdAt userAccount { name username } } totalCount } } }';
  const whopReviews = () => fetch('https://whop.com/api/graphql/fetchCompanyReviews', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ operationName: 'fetchCompanyReviews', query: WHOP_Q, variables: { id: 'biz_jn6NIJFck0n2cB' } }) })
    .then(r => r.ok ? r.json() : Promise.reject()).then(j => { const rv = j.data.publicCompany.reviews;
      return { reviews: rv.nodes.filter(n => n.description).map(n => ({ id: n.id, text: n.description, stars: n.stars, date: n.createdAt,
          name: (n.userAccount && (n.userAccount.name || n.userAccount.username)) || '' })),
        count: rv.totalCount, rating: rv.nodes.length ? rv.nodes.reduce((t, n) => t + n.stars, 0) / rv.nodes.length : 0 }; })
    .catch(() => fetch('/api/reviews').then(r => r.ok ? r.json() : null));
  const RVL = $('[data-reviews]');
  if (RVL && location.protocol.indexOf('http') === 0) {
    const NAMES = { rev_HL5sG3oCsyaejk: ['Moshe', 'Sports Culture'] };   // reviewers we know by name (Whop only shows a username)
    const STAR = RVL.querySelector('.rstars') ? RVL.querySelector('.rstars').outerHTML : '';
    whopReviews().then(d => {
      if (!d || !d.reviews || !d.reviews.length) return;
      const sc = $('[data-rv="rating"]'), ct = $('[data-rv="count"]');
      if (sc) sc.textContent = (Math.round(d.rating * 10) / 10).toFixed(1);
      if (ct) ct.textContent = d.count + (d.count === 1 ? ' verified review' : ' verified reviews') + ' on Whop ↗';
      RVL.innerHTML = '';
      d.reviews.forEach(rv => {
        const f = document.createElement('figure'); f.className = 'rcard rv in';
        const who = NAMES[rv.id] || [rv.name ? '@' + rv.name : 'Verified buyer', ''];
        f.innerHTML = STAR.replace('5 out of 5', rv.stars + ' out of 5') + '<blockquote></blockquote><figcaption><b></b><span></span></figcaption>';
        f.querySelectorAll('.rstars svg').forEach((s, i) => { if (i >= rv.stars) s.style.opacity = '.25'; });
        f.querySelector('blockquote').textContent = '“' + rv.text + '”';
        f.querySelector('figcaption b').textContent = who[0];
        f.querySelector('figcaption span').textContent = (who[1] ? who[1] + ' · ' : '') + 'Verified purchase on Whop';
        RVL.appendChild(f);
      });
    }).catch(() => {});
  }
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

// "Save contact" (Ryder, Dec 2: "the save contact button ain't work"): the host sends the .vcf as an unknown file type, so
// phones did not open it as a contact. The button now hands the browser the card as a real contact file (text/vcard):
// it is saved as "Ryder Ziman.vcf" (an iPhone then offers to add it to Contacts).
(() => {
  document.addEventListener('click', async e => {
    const a = e.target.closest && e.target.closest('a[href$="ryder-ziman.vcf"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    let text = '';
    try { const r = await fetch(a.href, { cache: 'no-store' }); if (r.ok) text = await r.text(); } catch (err) {}
    if (!/BEGIN:VCARD/.test(text)) { location.href = a.href; return; }
    const url = URL.createObjectURL(new Blob([text], { type: 'text/vcard;charset=utf-8' }));
    const d = document.createElement('a'); d.href = url; d.download = 'Ryder Ziman.vcf'; document.body.appendChild(d); d.click(); d.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }, true);
})();
