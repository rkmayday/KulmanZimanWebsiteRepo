// Ordering on the new pages (Ryder, Dec 2: "clicking a package doesn't make me fill out a form or brief").
// Any Whop checkout link (the Get started popup, Pricing, the home's packages) opens a short form first: package, name,
// email, business, domain, what they need. It is emailed to us (FormSubmit), then the visitor continues to the Whop
// checkout they picked. If sending fails they still continue. Without JavaScript the links go straight to checkout.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const om = $('#order-modal');
  if (!om || typeof om.showModal !== 'function') return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const form = $('#order-form', om), pkgEl = $('[data-om-pkg]', om), skip = $('[data-om-skip]', om);
  let plans = {}; try { plans = JSON.parse(om.dataset.plans || '{}'); } catch (e) {}
  let target = '', label = '';
  const close = () => { om.classList.remove('open'); setTimeout(() => { if (om.open) om.close(); }, reduce ? 0 : 220); };
  const open = href => {
    target = href;
    const k = Object.keys(plans).find(p => href.indexOf(p) === 0); label = k ? plans[k] : 'your package';
    pkgEl.textContent = label;
    if (skip) { skip.href = target; if (window.top !== window) { skip.target = '_blank'; skip.rel = 'noopener'; } }
    // close the Get started popup and the menu if open
    const x = $('.stp:not([hidden]) .stp-x'); if (x) x.click();
    document.body.classList.remove('menu-open');
    om.showModal(); requestAnimationFrame(() => om.classList.add('open'));
  };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="https://whop.com/checkout/"]');
    if (!a || om.contains(a) || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); e.stopImmediatePropagation();
    open(a.href);
  }, true);
  om.addEventListener('click', e => { if (e.target === om || (e.target.closest && e.target.closest('[data-om-close]'))) close(); });
  om.addEventListener('cancel', e => { e.preventDefault(); close(); });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const f = new FormData(form), g = k => (f.get(k) || '').toString().trim();
    if (g('_honey')) return;
    const need = [['name', 'Please enter your name.'], ['email', 'Please enter your email so we can reply.'], ['details', 'Please tell us a little about the site you need.']];
    for (const [k, msg] of need) {
      const el = form.querySelector('[name=' + k + ']');
      const bad = k === 'email' ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g(k)) : !g(k);
      if (bad) { el.setCustomValidity(msg); el.reportValidity(); el.addEventListener('input', () => el.setCustomValidity(''), { once: true }); return; }
    }
    const btn = $('button[type=submit]', form), html = btn.innerHTML;
    btn.disabled = true; btn.textContent = 'Sending…';
    // inside a frame (the preview) Whop's checkout refuses to load, so it opens in a new tab, opened now during the click
    let tab = null;
    if (window.top !== window) { try { tab = window.open('', '_blank'); } catch (err) { tab = null; } }
    const fields = { package: label, name: g('name'), email: g('email'), business: g('business') || '-', domain: g('domain') || 'Not sure yet',
      details: g('details'), _subject: 'New order - ' + label + ' - ' + (g('business') || g('name')), _replyto: g('email'), _template: 'table', _captcha: 'false' };
    let sent = false;
    try {   // our own backend first (whop-site/server/forms.js)
      const r = await fetch('/api/form', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: 'order', ...fields, _honey: g('_honey') }) });
      sent = r.ok && (await r.json().catch(() => ({}))).ok === true;
    } catch (err) { sent = false; }
    if (!sent) try {   // fallback: FormSubmit
      const ctl = 'AbortController' in window ? new AbortController() : null, timer = ctl && setTimeout(() => ctl.abort(), 8000);
      const r = await fetch('https://formsubmit.co/ajax/ryder@zimansites.com', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(fields), signal: ctl ? ctl.signal : undefined });
      timer && clearTimeout(timer);
      const d = await r.json().catch(() => ({}));
      sent = r.ok && String(d.success) === 'true';
    } catch (err) { sent = false; }
    if (!sent) { try { navigator.sendBeacon && navigator.sendBeacon('https://formsubmit.co/ryder@zimansites.com', new URLSearchParams(fields)); } catch (err) {} }
    if (tab) { tab.location.href = target; btn.disabled = false; btn.innerHTML = html; close(); return; }
    btn.textContent = 'Opening checkout…'; location.href = target;
  });
})();
