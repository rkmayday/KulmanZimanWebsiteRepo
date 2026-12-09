// Ziman Sites pages (Dec 2, Ryder: "add the navy blue touch to every page, every page unique and mindblowing";
// black first, white second, navy third). One signature piece per page, styled in zs-pages.css:
//   Pricing    a receipt printer prints the package you pick; pull the receipt down (or press Tear off) and it tears away
//   About      a sent brief is folded into a navy envelope, sealed with a ZS wax seal and sent off
//   Portfolio  a tunnel you fly through as you scroll, one demo at a time
//   Affiliates a split-flap board shows your earnings; a tuning tape sets how many customers you refer
//   Help       ask a question and the answer comes back from our own questions and answers
//   Legal      a rail that shows which section you are reading and how far through it you are
// Nothing here follows the mouse. "Reduce motion" gets the same pieces without the movement.
document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const onScroll = fn => { let q = 0; const run = () => { q = 0; fn(); }; addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(run); }, { passive: true }); addEventListener('resize', run); fn(); };

  // ================= Pricing: the receipt printer =================
  if (page === 'pricing' && $('#rc-paper')) {
    const paper = $('#rc-paper'), feed = $('.rc-feed'), pr = $('.rc-printer'), go = $('#rc-go'), btns = $$('.rc-pick button');
    const PK = btns.map(b => ({ n: b.dataset.n, size: b.dataset.pg, price: +b.dataset.price, url: b.dataset.url }));
    let cur = Math.max(0, btns.findIndex(b => b.getAttribute('aria-pressed') === 'true')), order = 1, busy = false, seen = false, timer = 0;
    const money = v => '$' + v.toFixed(2);
    const stamp = () => { const d = new Date(); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase().replace(',', '') + ' · ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); };
    const L = (a, b, cls) => `<div class="rc-l${cls ? ' ' + cls : ''}"><span>${a}</span>${b ? `<span>${b}</span>` : ''}</div>`, SEP = '<div class="rc-sep"></div>';
    const build = k => { const p = PK[k];
      return L('ZIMAN SITES', '', 'c h') + L('Custom websites, built to order', '', 'c m') + L('ORDER Nº ' + String(order).padStart(4, '0'), '', 'c m') + L(stamp(), '', 'c m') + SEP
        + L(p.n.toUpperCase() + ' WEBSITE', p.size.toUpperCase()) + L('Paid once', money(p.price), 'm') + SEP
        + L('Design and code for your site', 'INCL') + L('Concept, iteration, delivery', 'INCL') + L('Three rounds of refinement', 'INCL')
        + L('Domain registration*', 'INCL') + L('First-year domain under $20', '$0.00') + SEP
        + L('TOTAL', money(p.price), 't') + L('MONTHLY', '$0.00') + SEP
        + L('NOT ON THIS RECEIPT', '', 'm') + L('Hosting: you choose where it lives', '', 'wrap') + L('Maintenance: optional Care Plan, $48/mo', '', 'wrap')
        + L('Domain renewal after the first year', '', 'wrap') + L('Domains $20+: registrar cost +20%, paid by a separate Whop invoice once you approve the quote', '', 'wrap m') + SEP
        + L('* once you approve our quote', '', 'm') + '<div class="rc-bar" aria-hidden="true"></div>' + L('THANK YOU · ZIMANSITES.COM', '', 'c')
        + '<span class="rc-stamp" aria-hidden="true">PAID ONCE</span>'; };
    const done = () => { busy = false; pr.classList.remove('busy'); const s = $('.rc-stamp', paper); if (s && !reduce) s.classList.add('on'); else if (s) s.style.opacity = .88; };
    const print = () => {
      clearTimeout(timer); busy = true; pr.classList.add('busy');
      paper.classList.remove('fall'); paper.style.transition = 'none'; paper.style.transform = ''; paper.style.opacity = '';
      paper.innerHTML = build(cur);
      const lines = [...paper.children].filter(el => !el.classList.contains('rc-stamp')), ends = lines.map(el => el.offsetTop + el.offsetHeight), full = paper.offsetHeight + 12;
      const tl = $('.rc-l.t', paper); paper.style.setProperty('--st', (tl.offsetTop - 8) + 'px');
      if (reduce) { feed.style.setProperty('--fh', full + 'px'); done(); return; }
      let i = 0; feed.style.transition = 'none'; feed.style.setProperty('--fh', '30px');
      const step = () => { if (i >= lines.length) { feed.style.setProperty('--fh', full + 'px'); timer = setTimeout(done, 140); return; }
        feed.style.setProperty('--fh', (ends[i] + 12) + 'px'); lines[i].classList.add('fresh'); i++; timer = setTimeout(step, 34 + Math.random() * 34); };
      step();
    };
    const rewind = cb => { if (reduce) return cb(); clearTimeout(timer); feed.style.transition = 'height .32s cubic-bezier(.6,0,.4,1)'; feed.style.setProperty('--fh', '0px'); timer = setTimeout(() => { feed.style.transition = 'none'; cb(); }, 340); };
    const pick = k => { if (k === cur && seen && !busy) return; cur = k;
      btns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === k)));
      go.href = PK[k].url; go.textContent = 'Choose ' + PK[k].n + ' · $' + PK[k].price;
      if (seen) rewind(print); };
    btns.forEach((b, k) => b.addEventListener('click', () => pick(k)));
    const pages = document.getElementById('pages');   // the pages slider at the top: only when someone moves it (it starts on 1 page)
    pages && pages.addEventListener('input', () => { const n = +pages.value; pick(n === 1 ? 0 : n <= 3 ? 1 : 2); });
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !seen) { seen = true; print(); } }), { threshold: .2 }).observe(pr);
    // tear it off: it falls away and a fresh one prints
    const tear = () => { if (busy || !seen) return; busy = true; clearTimeout(timer);
      feed.style.setProperty('--fh', (paper.offsetHeight + 700) + 'px'); paper.style.transition = 'none'; void paper.offsetWidth; paper.classList.add('fall');
      timer = setTimeout(() => { order++; feed.style.setProperty('--fh', '0px'); paper.classList.remove('fall'); timer = setTimeout(print, 220); }, 820); };
    $('.rc-tear') && $('.rc-tear').addEventListener('click', tear);
    if (FINE) {
      let y0 = null, dy = 0;
      paper.addEventListener('pointerdown', e => { if (busy || e.button > 0) return; y0 = e.clientY; dy = 0; paper.setPointerCapture(e.pointerId); paper.style.transition = 'none'; feed.style.setProperty('--fh', (paper.offsetHeight + 700) + 'px'); });
      paper.addEventListener('pointermove', e => { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); paper.style.transform = `translateY(${(dy * .5).toFixed(1)}px) rotate(${(dy * .018).toFixed(2)}deg)`; });
      const up = () => { if (y0 === null) return; y0 = null;
        if (dy > 120) { paper.style.transform = ''; busy = false; tear(); }
        else { paper.style.transition = 'transform .4s cubic-bezier(.2,.8,.2,1)'; paper.style.transform = ''; setTimeout(() => { if (!busy) feed.style.setProperty('--fh', (paper.offsetHeight + 12) + 'px'); }, 400); } };
      paper.addEventListener('pointerup', up); paper.addEventListener('pointercancel', up);
    } else { paper.style.touchAction = 'auto'; paper.style.cursor = 'default'; const n = $('.rc-note'); if (n) n.remove(); }
  }

  // ================= About: the brief, sealed in a navy envelope =================
  if (page === 'about' && $('#brief')) {
    const f = $('#brief'); let busy = false, tm = [];
    const stage = document.createElement('div'); stage.className = 'env-stage'; stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = '<div class="env-letter"></div><div class="env"><div class="env-back"></div><div class="env-front"></div><div class="env-flap"></div><div class="env-seal">ZS</div></div>'
      + '<div class="env-done"><b>Sealed and sent.</b><span>Your brief is on its way to our inbox.</span></div>';
    f.append(stage);
    const reset = () => { tm.forEach(clearTimeout); tm = []; stage.className = 'env-stage'; f.classList.remove('sealing'); busy = false; };
    const play = () => { busy = true; f.classList.add('sealing');
      if (reduce) { stage.classList.add('s6'); tm.push(setTimeout(reset, 5000)); return; }
      [['s1', 0], ['s2', 420], ['s3', 900], ['s4', 1450], ['s5', 2050], ['s6', 2750]].forEach(([c, t]) => tm.push(setTimeout(() => stage.classList.add(c), t)));
      tm.push(setTimeout(reset, 8000)); setTimeout(() => f.addEventListener('pointerdown', reset, { once: true }), 2800); };
    new MutationObserver(() => { if (f.classList.contains('ok') && !busy) play(); }).observe(f, { attributes: true, attributeFilter: ['class'] });
  }

  // ================= Portfolio: fly through a tunnel of every demo =================
  if (page === 'portfolio' && $('.tn')) {
    const tn = $('.tn'), ps = $$('.tn-p'), rings = $$('.tn-ring'), cap = $('.tn-cap .wrap'), dash = $$('.tn-bar i');
    let D = 900, W = 0, H = 0, pw = 0, ph = 0, cur = -1;
    const lay = () => { W = innerWidth; H = innerHeight; const small = W < 760; D = small ? 720 : 960;
      pw = small ? Math.min(W * .72, 340) : Math.min(W * .4, 640); ph = pw / 1.6; const sx = small ? W * .24 : Math.min(W * .25, 480);
      ps.forEach((p, k) => { const side = k % 2 ? 1 : -1; p.style.width = pw + 'px'; p.style.height = ph + 'px';
        p._z = -(k + 1) * D; p._x = side * sx; p._y = ((k % 3) - 1) * (small ? 36 : 54); p._ry = -side * (small ? 22 : 32); });
      const rw = small ? W * 1.05 : W * .9, rh = small ? H * .6 : H * .76;
      rings.forEach((r, k) => { r.style.width = rw + 'px'; r.style.height = rh + 'px'; r._z = -(k + .5) * D; });
      tn.style.height = Math.round(H + (ps.length + .6) * D * (small ? .5 : .52)) + 'px'; };
    const show = k => { if (k === cur) return; cur = k; const d = ps[k].dataset;
      ps.forEach((p, j) => p.classList.toggle('cur', j === k)); dash.forEach((x, j) => x.classList.toggle('on', j === k));
      // the caption is built once and updated in place: replacing the button mid-click used to swallow the click (Dec 4)
      if (!cap.firstChild) cap.innerHTML = '<div class="swap"><span class="n"></span><b></b><small></small></div><div class="swap"><p></p><a class="btn"></a></div>';
      const q = s => cap.querySelector(s), go = q('.btn');
      q('.n').textContent = String(k + 1).padStart(2, '0') + ' / ' + String(ps.length).padStart(2, '0'); q('b').textContent = d.name; q('small').textContent = d.ind;
      q('p').textContent = d.desc; go.href = ps[k].getAttribute('href'); go.textContent = 'Open ' + d.name + ' →';
      cap.querySelectorAll('.swap').forEach(el => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; }); };
    const tick = () => { const r = tn.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - H)), z = p * (ps.length + .6) * D;
      let best = -1, bd = 1e9;
      ps.forEach((el, k) => { const dz = el._z + z, ahead = -dz, op = clamp((ahead - 40) / 300) * clamp(1 - (ahead - D * 3.4) / (D * 1.6));
        el.style.transform = `perspective(620px) translate3d(${el._x.toFixed(1)}px,${el._y.toFixed(1)}px,${dz.toFixed(1)}px) rotateY(${el._ry}deg) translate(${(-pw / 2).toFixed(1)}px,${(-ph / 2).toFixed(1)}px)`;
        el.style.zIndex = Math.round(20000 + dz);   // each panel has its own perspective (Safari flattened the shared 3D): nearer ones on top
        el.style.opacity = op.toFixed(3); el.style.visibility = op < .01 ? 'hidden' : '';
        if (ahead > 160 && ahead < bd) { bd = ahead; best = k; } });
      rings.forEach(el => { const dz = el._z + z, ahead = -dz, op = clamp((ahead - 20) / 400) * clamp(1 - (ahead - D * 4) / (D * 2)) * .9;
        el.style.transform = `perspective(620px) translate3d(${-parseFloat(el.style.width) / 2}px,${-parseFloat(el.style.height) / 2}px,${dz.toFixed(1)}px)`; el.style.zIndex = Math.round(20000 + dz); el.style.opacity = op.toFixed(3); });
      show(best < 0 ? ps.length - 1 : best); };
    addEventListener('resize', () => { lay(); tick(); }); addEventListener('zs:remeasure', () => { lay(); tick(); });
    lay(); onScroll(tick);
  }

  // ================= Affiliates: a split-flap earnings board and a tuning tape =================
  if (page === 'affiliates' && $('#refs') && $('#refs-out')) {
    const r = $('#refs'), out = $('#refs-out'), N = 9;
    // the board: one flap per character, right-aligned; it flips through the digits on the way to the new number
    const board = document.createElement('div'); board.className = 'sfb'; board.setAttribute('aria-hidden', 'true');
    const cells = Array.from({ length: N }, () => { const c = document.createElement('span'); c.className = 'sf';
      c.innerHTML = '<i class="t"><span></span></i><i class="b"><span></span></i><i class="ft"><span></span></i><i class="fb"><span></span></i>'; board.append(c);
      return { el: c, s: [...c.querySelectorAll('span')], ch: ' ', q: [], run: false }; });
    out.classList.add('sr-only'); out.setAttribute('aria-live', 'polite'); out.after(board);
    const put = (c, ch) => { c.s.forEach(s => { s.textContent = ch; }); c.ch = ch; c.el.classList.toggle('sym', /[$.,]/.test(ch)); };
    const flip = c => { if (c.run || !c.q.length) return; c.run = true; const to = c.q.shift(), from = c.ch;
      if (reduce) { put(c, to); c.run = false; return flip(c); }
      c.s[0].textContent = to; c.s[1].textContent = from; c.s[2].textContent = from; c.s[3].textContent = to;
      c.el.classList.remove('go'); void c.el.offsetWidth; c.el.classList.add('go');
      setTimeout(() => { c.el.classList.remove('go'); put(c, to); c.run = false; flip(c); }, 185); };
    const DIG = '0123456789';
    const show = txt => { const t = txt.trim().padStart(N, ' ').slice(-N);
      cells.forEach((c, i) => { const to = t[i], last = c.q.length ? c.q[c.q.length - 1] : c.ch; if (to === last) return;
        const a = DIG.indexOf(last), b = DIG.indexOf(to), path = [];
        if (a >= 0 && b >= 0) { let k = a; const n = Math.min(4, (b - a + 10) % 10); for (let j = 1; j < n; j++) { k = (k + 1) % 10; path.push(DIG[k]); } }
        path.push(to); c.q.push(...path); setTimeout(() => flip(c), i * 40); }); };
    cells.forEach(c => put(c, ' ')); show(out.textContent);
    new MutationObserver(() => show(out.textContent)).observe(out, { childList: true, characterData: true, subtree: true });
    // the tuning tape: drag or fling it, tap - and +, or use the arrow keys
    const min = +r.min || 1, max = +r.max || 30, TW = 24;
    const tape = document.createElement('div'); tape.className = 'tape'; tape.tabIndex = 0;
    tape.setAttribute('role', 'slider'); tape.setAttribute('aria-label', 'Customers you refer'); tape.setAttribute('aria-valuemin', min); tape.setAttribute('aria-valuemax', max);
    const track = document.createElement('div'); track.className = 'tape-track';
    for (let v = min; v <= max; v++) { const i = document.createElement('i'); i.style.setProperty('--tw', TW + 'px'); if (v === min || v % 5 === 0) { i.className = 'f'; i.innerHTML = `<b>${v}</b>`; } track.append(i); }
    tape.append(track);
    const row = document.createElement('div'); row.className = 'tape-row';
    const minus = document.createElement('button'), plus = document.createElement('button');
    minus.type = plus.type = 'button'; minus.className = 'tape-step minus'; plus.className = 'tape-step plus';   // the - and + are drawn by the CSS, exactly centred minus.setAttribute('aria-label', 'One fewer'); plus.setAttribute('aria-label', 'One more');
    row.append(minus, tape, plus); r.classList.add('sr-only'); r.tabIndex = -1; r.setAttribute('aria-hidden', 'true'); r.after(row);
    let pos = (+r.value - min) * TW, vel = 0, anim = 0, drag = false, lx = 0, lt = 0;
    const draw = () => { track.style.transform = `translate3d(${(-pos - TW / 2).toFixed(1)}px,0,0)`; };
    const val = v => { v = clamp(Math.round(v), min, max); tape.setAttribute('aria-valuenow', v); tape.setAttribute('aria-valuetext', v + (v === 1 ? ' customer' : ' customers'));
      if (+r.value !== v) { r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); } };
    const glide = to => { cancelAnimationFrame(anim); const from = pos, t0 = performance.now(), d = reduce ? 1 : 360;
      const st = now => { const k = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - k, 3); pos = from + (to - from) * e; draw(); if (k < 1) anim = requestAnimationFrame(st); }; anim = requestAnimationFrame(st); };
    const goTo = v => { v = clamp(Math.round(v), min, max); val(v); glide((v - min) * TW); };
    tape.addEventListener('pointerdown', e => { if (e.button > 0) return; drag = true; cancelAnimationFrame(anim); tape.setPointerCapture(e.pointerId); lx = e.clientX; lt = performance.now(); vel = 0; });
    tape.addEventListener('pointermove', e => { if (!drag) return; const now = performance.now(), dx = e.clientX - lx;
      pos = clamp(pos - dx, -TW * 1.5, (max - min) * TW + TW * 1.5); vel = -dx / Math.max(1, now - lt); lx = e.clientX; lt = now; draw(); val(min + pos / TW); });
    const release = () => { if (!drag) return; drag = false;
      if (reduce || Math.abs(vel) < .05) return goTo(min + pos / TW);
      let v = vel * 16; const coast = () => { v *= .93; pos = clamp(pos + v, 0, (max - min) * TW); draw(); val(min + pos / TW); if (Math.abs(v) > .4) anim = requestAnimationFrame(coast); else goTo(min + pos / TW); };
      anim = requestAnimationFrame(coast); };
    tape.addEventListener('pointerup', release); tape.addEventListener('pointercancel', release);
    tape.addEventListener('keydown', e => { const v = +r.value, k = e.key;
      const n = k === 'ArrowRight' || k === 'ArrowUp' ? v + 1 : k === 'ArrowLeft' || k === 'ArrowDown' ? v - 1 : k === 'PageUp' ? v + 5 : k === 'PageDown' ? v - 5 : k === 'Home' ? min : k === 'End' ? max : null;
      if (n !== null) { e.preventDefault(); goTo(n); } });
    minus.addEventListener('click', () => goTo(+r.value - 1)); plus.addEventListener('click', () => goTo(+r.value + 1));
    val(+r.value); draw();
  }

  // ================= Help: ask a question =================
  if (page === 'help' && $('.faq')) {
    const faq = $('.faq'), items = $$('details', faq).map(d => { const s = d.querySelector('summary').cloneNode(true); s.querySelectorAll('.cat').forEach(x => x.remove());
      return { d, q: s.textContent.replace(/\s+/g, ' ').trim(), a: ((d.querySelector('.a') || d).textContent || '').replace(/\s+/g, ' ').trim() }; });
    const STOP = new Set('a an the is are am do does did i you your we our us my me to of for in on at it its can how what when where why will would could should be been with and or if this that there any about get have has please tell know need needs want wants after before then'.split(' '));
    const SYN = { cost: 'price', costs: 'price', much: 'price', pricing: 'price', prices: 'price', priced: 'price', expensive: 'price', cheap: 'price', pay: 'payment', paying: 'payment', payments: 'payment', paid: 'payment',
      long: 'time', done: 'time', finished: 'time', ready: 'time', until: 'time', fast: 'time', quick: 'time', quickly: 'time', timeline: 'time', days: 'time', weeks: 'time', take: 'time', money: 'refund', refunds: 'refund', guarantee: 'refund',
      host: 'hosting', hosted: 'hosting', own: 'own', owns: 'own', ownership: 'own', domains: 'domain', url: 'domain', changes: 'refinement', change: 'refinement', revisions: 'refinement', revision: 'refinement', rounds: 'refinement', edits: 'refinement',
      maintain: 'maintenance', care: 'care', subscription: 'care', subscriptions: 'care', monthly: 'care', cancel: 'care', maintains: 'maintenance', update: 'maintenance', updates: 'maintenance', commission: 'affiliate', affiliates: 'affiliate', earn: 'affiliate', refer: 'affiliate', referral: 'affiliate',
      email: 'contact', reach: 'contact', call: 'contact', builds: 'build', built: 'build', building: 'build', make: 'build', makes: 'build', buy: 'order', ordering: 'order', start: 'order', safe: 'safe', secure: 'safe', card: 'safe', site: 'website', websites: 'website', sites: 'website', packages: 'package', tools: 'tool' };
    const toks = s => s.toLowerCase().replace(/[^a-z0-9$ ]+/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w)).map(w => SYN[w] || (w.length > 4 ? w.replace(/s$/, '') : w));
    const QS = items.map(it => new Set(toks(it.q))), AS = items.map(it => new Set(toks(it.a)));
    const idf = w => { let n = 0, m = 0; QS.forEach((q, i) => { if (q.has(w)) n++; if (AS[i].has(w)) m++; }); return Math.log((items.length + 1) / (n * 2 + m * .5 + .5)); };
    const best = text => { const t = [...new Set(toks(text))], wt = t.map((w, k) => idf(w) * (k === t.length - 1 ? 1.6 : 1));   // the last word is usually what the question is about
    let top = null, bs = 0;
      items.forEach((it, i) => { let s = 0; t.forEach((w, k) => { if (QS[i].has(w)) s += 3 * wt[k]; else if (AS[i].has(w)) s += wt[k]; }); if (s > bs) { bs = s; top = it; } });
      return bs >= 2.4 ? top : null; };
    const box = document.createElement('div'); box.className = 'ask';
    box.innerHTML = '<div class="ask-top"><b>Ask us anything.</b><span>From our help pages</span></div><div class="ask-log" aria-live="polite"></div>'
      + '<form class="ask-bar"><input type="text" placeholder="Ask a question, like how long does it take?" aria-label="Ask a question" autocomplete="off"><button type="submit" aria-label="Ask"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>'
      + '<div class="ask-chips"></div>';
    const anchor = $('.carry .search') || $('.faq-filter') || faq; anchor.before(box);
    const log = $('.ask-log', box), input = $('input', box), send = $('button', box), chips = $('.ask-chips', box);
    const add = (cls, html) => { const m = document.createElement('div'); m.className = 'ask-m ' + cls; m.innerHTML = html; log.append(m); log.scrollTop = log.scrollHeight; return m; };
    add('a', '<span class="from">Ziman Sites</span>Hi! Ask about prices, timelines, refunds, domains or anything else. The answer comes straight from the questions below.');
    const short = s => { if (s.length <= 460) return s; const cut = s.slice(0, 460), i = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? ')); return (i > 180 ? cut.slice(0, i + 1) : cut + '…'); };
    const ask = text => { text = text.trim(); if (!text) return; add('q', text.replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c])); input.value = ''; send.classList.remove('ready');
      const wait = add('a', '<span class="ask-dots" aria-label="Typing"><i style="--n:0"></i><i style="--n:1"></i><i style="--n:2"></i></span>'), hit = best(text);
      setTimeout(() => { wait.remove();
        if (!hit) { add('a', '<span class="from">Ziman Sites</span>I could not find that one in our answers. Email <a href="mailto:ryder@zimansites.com">ryder@zimansites.com</a> and we will get back to you.'); return; }
        const m = add('a', '<span class="from">' + hit.q.replace(/[<>&]/g, '') + '</span><span class="tx"></span>'), tx = $('.tx', m), words = short(hit.a).split(' ');
        let i = 0; const type = () => { tx.textContent = words.slice(0, i += 3).join(' '); log.scrollTop = log.scrollHeight;
          if (i < words.length && !reduce) setTimeout(type, 28); else { tx.textContent = words.join(' ');
            const b = document.createElement('button'); b.type = 'button'; b.className = 'open'; b.textContent = 'Show it in the list ↓'; m.append(b);
            b.addEventListener('click', () => { hit.d.hidden = false; if (!hit.d.open) hit.d.querySelector('summary').click(); hit.d.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
              hit.d.classList.remove('flash'); void hit.d.offsetWidth; hit.d.classList.add('flash'); }); } };
        type(); }, reduce ? 0 : 650); };
    $('form', box).addEventListener('submit', e => { e.preventDefault(); ask(input.value); });
    input.addEventListener('input', () => send.classList.toggle('ready', input.value.trim().length > 2));
    ['How much does a website cost?', 'How long does it take?', 'Can I get a refund?', 'Do you host my website?'].forEach(t => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.addEventListener('click', () => ask(t)); chips.append(b); });
  }

  // ================= Legal: a rail that shows where you are =================
  if (page === 'legal') {
    const hs = $$('.carry h2[id]').filter(h => h.offsetParent && !h.closest('[hidden],dialog,.stp,.setp'));
    if (hs.length > 1) {
      const rail = document.createElement('nav'); rail.className = 'lg-rail'; rail.setAttribute('aria-label', 'Sections on this page');
      rail.innerHTML = '<p>On this page</p>' + hs.map((h, i) => `<a href="#${h.id}"><i>${String(i + 1).padStart(2, '0')}</i><span>${h.textContent.trim()}</span></a>`).join('');
      document.body.append(rail); const as = $$('a', rail), carry = $('.carry'), navh = () => ($('.nav') || {}).offsetHeight || 72;
      hs.forEach(h => { h.style.scrollMarginTop = (navh() + 70) + 'px'; });
      as.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: hs[i].getBoundingClientRect().top + scrollY - navh() - (innerWidth < 1260 ? 74 : 30), behavior: reduce ? 'auto' : 'smooth' }); }));
      let act = -1;
      onScroll(() => { const tops = hs.map(h => h.getBoundingClientRect().top), cb = carry.getBoundingClientRect();
        // the reading line sits a third of the way down; near the end of the page it slides down to the end of the text,
        // so the last sections are always reached and their bars fill (Ryder, Dec 2: Disclaimer and Contact never got a bar)
        const base = innerHeight * .32, rem = document.documentElement.scrollHeight - (scrollY + innerHeight);
        const toEnd = Math.max(clamp(1 - rem / (innerHeight * .5)), clamp((innerHeight - cb.bottom) / (innerHeight * .55)));
        const line = base + Math.max(0, cb.bottom - base) * toEnd;
        // it hides once the text ends above the rail's bottom, so it never sits over the footer (Ryder, Dec 9: it overlapped the footer)
        const railEnd = (parseFloat(getComputedStyle(rail).top) || 0) + rail.offsetHeight + 24;
        rail.classList.toggle('on', tops[0] < innerHeight * .85 && cb.bottom > Math.max(innerHeight * .3, railEnd));
        let a = 0; tops.forEach((t, i) => { if (t < line) a = i; });
        as.forEach((el, i) => { const start = tops[i], end = i + 1 < tops.length ? tops[i + 1] : cb.bottom; el.style.setProperty('--p', clamp((line - start) / Math.max(1, end - start)).toFixed(3)); });
        if (a !== act) { act = a; as.forEach((el, i) => el.classList.toggle('on', i === a)); if (innerWidth < 1260) rail.scrollTo({ left: as[a].offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' }); } });
    }
  }
});
