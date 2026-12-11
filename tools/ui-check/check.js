// Ziman Sites UI check (Ryder, Dec 11: "pill outlines are not even. MAKE SURE THIS APPLIES NO WHERE ON THE SITE. SAME WITH
// THE CIRCLES THAT HAVE SYMBOLS THAT ARENT CENTERED. BEFORE SENDING A PAGE TO ME, RUN THOSE 2 CHECKS FIRST").
//
//   node tools/ui-check/check.js <base-url> <page> [page ...]        e.g. node tools/ui-check/check.js http://localhost:8879 concept concept-pricing
//
// Serve the build with clean URLs first (python3 tools/ui-check/serve.py dist-v 8879). Exit code 1 when anything is found.
//
// CHECK 1, PILL / CIRCLE OUTLINES: an outline on a pill or circle must be a real border with a whole-pixel width (borders are
//   snapped to the screen's pixels). A ring drawn with an inset box-shadow, or a border of 1.5px, lands between pixels on
//   1x and 1.25x screens, so one side comes out thicker than another. Scans every CSS rule (hover / focus / open states too):
//   a rule with an inset ring shadow or a fractional border whose elements are pills or circles is reported, with its file.
// CHECK 2, SYMBOLS IN CIRCLES: every small round thing (a circle button or badge) that holds a symbol (svg, img, icon, pseudo-
//   element drawing, or text) is rendered at 2x and the symbol's ink is measured: its centre must be within 0.6px of the
//   circle's centre. A +, x, - or arrow typed as a text character in a circle is reported too (draw it instead).
const { chromium, devices } = require('playwright');
const [base, ...pages] = process.argv.slice(2);
if (!base || !pages.length) { console.log('usage: node tools/ui-check/check.js <base-url> <page> [page ...]'); process.exit(2); }
const TOL = 0.6;

const scanRules = () => {
  // every rule that draws an inset ring (box-shadow: inset 0 0 0 Npx) or a fractional border width
  const out = [];
  // a shadow layer that is a ring: inset, no offset, no blur, a spread (any order the browser writes it in)
  const isRing = v => { if (!/inset/.test(v || '')) return false; let depth = 0, cur = '', parts = [];
    for (const ch of v) { if (ch === '(') depth++; if (ch === ')') depth--; if (ch === ',' && !depth) { parts.push(cur); cur = ''; } else cur += ch; } parts.push(cur);
    return parts.some(pt => { if (!/inset/.test(pt)) return false; const t = pt.replace(/(rgba?|hsla?|var|color-mix|calc)\([^)]*\)+/g, ' ').match(/-?[\d.]+(px)?(?=\s|$)/g) || [];
      const n = t.map(parseFloat); return n.length >= 4 && n[0] === 0 && n[1] === 0 && n[2] === 0 && n[3] > 0; }); };
  const isPill = el => { const r = el.getBoundingClientRect(); if (r.width < 10 || r.height < 10) return null;
    const s = getComputedStyle(el), rad = Math.min(parseFloat(s.borderTopLeftRadius) || 0, parseFloat(s.borderBottomRightRadius) || 0);
    const pct = /%/.test(s.borderTopLeftRadius) ? parseFloat(s.borderTopLeftRadius) / 100 * Math.min(r.width, r.height) : rad;
    return pct >= Math.min(r.width, r.height) / 2 - .6 ? (Math.abs(r.width - r.height) < 1.5 ? 'circle' : 'pill') : null; };
  const walk = (rules, file) => { for (const ru of rules) {
    if (ru.cssRules && !ru.selectorText) { try { walk(ru.cssRules, file); } catch (e) {} continue; }
    if (!ru.style || !ru.selectorText) continue;
    const bs = ru.style.boxShadow || '', bw = ['borderWidth', 'borderTopWidth', 'borderBottomWidth', 'borderLeftWidth', 'borderRightWidth'].map(k => ru.style[k]).filter(Boolean).join(' ') + ' ' + (ru.style.border || '');
    const ring = isRing(bs);
    const frac = /(^|\s)(\d*\.\d+)px/.test(bw) && !/(^|\s)0?\.0+px/.test(bw);
    if (!ring && !frac) continue;
    // the elements this rule styles (state pseudo-classes removed, pseudo-elements mapped to their host)
    for (const sel0 of ru.selectorText.split(',')) {
      const pseudo = /::?(before|after)\b/.test(sel0);
      const sel = sel0.replace(/::?(before|after|placeholder|marker|selection|-webkit-[a-z-]+)\b/g, '').replace(/:(hover|focus|focus-visible|focus-within|active|visited|checked)\b/g, '').replace(/:not\(\)/g, '').trim() || '*';
      let els = []; try { els = [...document.querySelectorAll(sel)]; } catch (e) { continue; }
      for (const el of els) {
        let kind = null;
        if (pseudo) { const ps = getComputedStyle(el, sel0.includes('after') ? '::after' : '::before'); const r = el.getBoundingClientRect();
          const rad = parseFloat(ps.borderTopLeftRadius) || 0; const ins = ps.inset === '0px' || (ps.top === '0px' && ps.left === '0px');
          const w = ins ? r.width : parseFloat(ps.width), h = ins ? r.height : parseFloat(ps.height);
          if (w >= 10 && h >= 10) { const rr = /%/.test(ps.borderTopLeftRadius) ? parseFloat(ps.borderTopLeftRadius) / 100 * Math.min(w, h) : rad;
            if (rr >= Math.min(w, h) / 2 - .6) kind = Math.abs(w - h) < 1.5 ? 'circle' : 'pill'; } }
        else { kind = isPill(el);
          // a plain-state ring rule that another rule overrides (e.g. box-shadow: none !important, ring drawn another way) never shows
          if (kind && ring && !/:(hover|focus|focus-visible|focus-within|active|visited|checked)\b/.test(sel0) && !isRing(getComputedStyle(el).boxShadow)) kind = null; }
        if (kind) {
          const states = ring && !pseudo ? (sel0.match(/:(hover|focus-visible|focus-within|focus|active|visited)\b/g) || []).map(x => x.slice(1)) : [];
          const o = { file: (file || '').split('/').pop(), selector: sel0.trim(), what: ring ? 'inset-shadow ring' : 'fractional border', value: ring ? bs : bw.trim(), kind, sample: el.className && el.className.baseVal === undefined ? String(el.className).slice(0, 60) : el.tagName };
          if (states.length && !/:checked\b/.test(sel0)) {
            // every matching pill gets an id (its ancestors too: '.card:hover .btn' needs the card hovered)
            o.states = [...new Set(states)]; o.force = [];
            for (const e2 of els) { if (!isPill(e2)) continue; const id = 'r' + (window.__uickN = (window.__uickN || 0) + 1); o.force.push(id);
              e2.setAttribute('data-uickr', ((e2.getAttribute('data-uickr') || '') + ' ' + id).trim());
              for (let a2 = e2.parentElement; a2; a2 = a2.parentElement) a2.setAttribute('data-uicka', ((a2.getAttribute('data-uicka') || '') + ' ' + id).trim()); }
          }
          out.push(o); break; }
      }
    }
  } };
  for (const sh of document.styleSheets) { try { walk(sh.cssRules, sh.href || 'inline <style>'); } catch (e) {} }
  // inline style attributes
  document.querySelectorAll('[style*="inset"]').forEach(el => { if (isRing(el.style.boxShadow) && isPill(el)) out.push({ file: 'inline style', selector: el.tagName.toLowerCase() + '.' + String(el.className).split(' ')[0], what: 'inset-shadow ring', value: el.style.boxShadow, kind: isPill(el) }); });
  const seen = new Set(); return out.filter(o => { const k = o.file + o.selector + o.what; if (seen.has(k)) return false; seen.add(k); return true; });
};

const findCircles = () => {
  // small round things that hold a symbol
  const res = []; document.querySelectorAll('[data-uick]').forEach(e => e.removeAttribute('data-uick'));
  document.querySelectorAll('body *').forEach(el => {
    const r = el.getBoundingClientRect(); if (r.width < 14 || r.width > 110 || Math.abs(r.width - r.height) > 1.5) return;
    const s = getComputedStyle(el); if (s.visibility === 'hidden' || +s.opacity === 0 || s.display === 'none') return;
    const rad = /%/.test(s.borderTopLeftRadius) ? parseFloat(s.borderTopLeftRadius) / 100 * r.width : parseFloat(s.borderTopLeftRadius) || 0;
    if (rad < r.width / 2 - .6) return;
    const kids = [...el.children].filter(k => { const kr = k.getBoundingClientRect(); return kr.width > 0 && kr.height > 0 && getComputedStyle(k).visibility !== 'hidden'; });
    const txt = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.data).join('').trim();
    const pse = ['::before', '::after'].some(p => { const ps = getComputedStyle(el, p); return ps.content && ps.content !== 'none' && ps.content !== 'normal' && (ps.backgroundImage !== 'none' || (ps.content.length > 2 && ps.content !== '""') || parseFloat(ps.width) > 0); });
    if (!kids.length && !txt && !pse && s.backgroundImage === 'none') return;
    if (kids.some(k => k.getBoundingClientRect().width > r.width * .95)) return;   // a photo / avatar filling the circle
    if (r.bottom < 0 || r.top > document.documentElement.scrollHeight) return;
    el.setAttribute('data-uick', res.length);
    res.push({ inLayer: !!el.closest('[role=dialog], dialog, .setp, #order-modal, .pm, [aria-modal=true]'), i: res.length, tag: el.tagName.toLowerCase(), cls: String(el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className).slice(0, 60), label: (el.getAttribute('aria-label') || txt || '').slice(0, 30), txtChar: /^[+×x✕−\-–→←↗↓↑›‹»«✓]$/.test(txt), w: r.width });
  });
  return res;
};

(async () => {
  const PNG = null; let fails = 0;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const pg of pages) {
    for (const [vp, opts] of [['desktop', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }], ['phone', { ...devices['iPhone 13'], deviceScaleFactor: 2 }]]) {
      const ctx = await b.newContext({ ...opts, reducedMotion: 'reduce' }); const p = await ctx.newPage();
      await p.addInitScript(() => { try { sessionStorage.setItem('zs-in', '1'); } catch (e) {} });
      const url = base.replace(/\/$/, '') + '/' + pg.replace(/^\//, '') + (pg.includes('?') ? '&' : '?') + 'c3psw';
      try { await p.goto(url, { waitUntil: 'load', timeout: 45000 }); } catch (e) { console.log(`✗ ${pg} [${vp}] did not load: ${e.message.split('\n')[0]}`); fails++; await ctx.close(); continue; }
      await p.waitForTimeout(1500);
      // reveal everything that animates in on scroll, so its final state is measured
      await p.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
      await p.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation-play-state:paused!important}' });
      await p.waitForTimeout(400);
      let rules = vp === 'desktop' ? await p.evaluate(scanRules) : [];
      if (rules.some(r => r.force)) {
        const cdp = await ctx.newCDPSession(p); await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
        const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
        const ringNow = id => p.evaluate(id => { const v = getComputedStyle(document.querySelector(`[data-uickr~="${id}"]`)).boxShadow || '';
          if (!/inset/.test(v)) return false; let d = 0, c = '', ps = []; for (const ch of v) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && !d) { ps.push(c); c = ''; } else c += ch; } ps.push(c);
          return ps.some(pt => { if (!/inset/.test(pt)) return false; const n = (pt.replace(/(rgba?|hsla?)\([^)]*\)/g, ' ').match(/-?[\d.]+(px)?(?=\s|$)/g) || []).map(parseFloat); return n.length >= 4 && !n[0] && !n[1] && !n[2] && n[3] > 0; }); }, id);
        const keep = [];
        for (const r of rules) {
          if (!r.force) { keep.push(r); continue; }
          let shows = false;
          for (const id of r.force) {
            const ids = [(await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: `[data-uickr~="${id}"]` })).nodeId,
              ...(await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: `[data-uicka~="${id}"]` })).nodeIds].filter(Boolean);
            for (const n of ids) await cdp.send('CSS.forcePseudoState', { nodeId: n, forcedPseudoClasses: r.states });
            shows = await ringNow(id);
            for (const n of ids) await cdp.send('CSS.forcePseudoState', { nodeId: n, forcedPseudoClasses: [] });
            if (shows) break;
          }
          if (shows || !r.force.length) keep.push(r); else if (process.env.UICK_DEBUG) console.log('    (overridden, not drawn)', r.selector);
        }
        rules = keep;
      }
      for (const r of rules) { fails++; console.log(`✗ OUTLINE  ${pg}  ${r.file}  ${r.selector}  (${r.kind}, ${r.what}: ${r.value})`); }
      // circles on the page, then inside the Get started popup and the Settings panel (hidden until opened)
      let circles = [], ncirc = 0; const seenRule = new Set(rules.map(r => r.file + r.selector));
      for (const where of ['page', '[data-start]', '.gear']) {
        if (where !== 'page') { const opener = p.locator(where).filter({ visible: true }).first(); if (!(await opener.count())) continue;
          try { await opener.click({ timeout: 3000 }); } catch (e) { continue; } await p.waitForTimeout(700); }
        circles = await p.evaluate(findCircles); if (where !== 'page') circles = circles.filter(c => c.inLayer); ncirc += circles.length;
        if (where !== 'page' && vp === 'desktop') {   // rings that only exist inside the opened layer
          const more = (await p.evaluate(scanRules)).filter(r => !r.force && !seenRule.has(r.file + r.selector));
          for (const r of more) { seenRule.add(r.file + r.selector); fails++; console.log(`✗ OUTLINE  ${pg}${where === '.gear' ? ' (settings)' : ' (popup)'}  ${r.file}  ${r.selector}  (${r.kind}, ${r.what}: ${r.value})`); } }
        const lbl = where === 'page' ? '' : (where === '.gear' ? ' (settings)' : ' (popup)');
        for (const c of circles) {
          if (c.txtChar) { fails++; console.log(`✗ SYMBOL   ${pg} [${vp}]${lbl}  ${c.tag}.${c.cls}  "${c.label}" is a typed character in a circle (draw it with CSS bars or an SVG)`); continue; }
          const loc = p.locator(`[data-uick="${c.i}"]`);
          let box; try { box = await loc.boundingBox(); } catch (e) { continue; } if (!box || box.width < 1) continue;
          await loc.evaluate(e => e.scrollIntoView({ block: 'center' })); box = await loc.boundingBox(); if (!box) continue;
          // ink of the symbol: render the circle alone (ring hidden, background kept), compare to the plain circle
          const shot = async hide => { await loc.evaluate((e, h) => { e.style.setProperty('box-shadow', 'none', 'important'); e.style.setProperty('border-color', 'transparent', 'important'); e.style.setProperty('outline', 'none', 'important');
              e.dataset.uickh = h ? '1' : ''; if (!document.getElementById('uick-st')) { const st = document.createElement('style'); st.id = 'uick-st'; st.textContent = '[data-uickh="1"]>*{visibility:hidden!important}[data-uickh="1"]::before,[data-uickh="1"]::after{visibility:hidden!important}[data-uickh="1"]{color:transparent!important;background-image:none!important}'; document.head.appendChild(st); } }, hide);
            return loc.screenshot({ animations: 'disabled' }); };
          const withSym = await shot(false), plain = await shot(true);
          // where the circle really sits in the crop (it can sit on a fraction of a pixel): paint it solid magenta, symbol hidden
          await loc.evaluate(e => { e.style.setProperty('background', '#ff00ff', 'important'); e.dataset.uickh = '1'; });
          const mark = await loc.screenshot({ animations: 'disabled' });
          await loc.evaluate(e => e.style.removeProperty('background'));
          await loc.evaluate(e => { e.style.removeProperty('box-shadow'); e.style.removeProperty('border-color'); e.style.removeProperty('outline'); delete e.dataset.uickh; });
          const diff = await p.evaluate(async ([a, bb, mm]) => {
            const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = 'data:image/png;base64,' + src; });
            const [ia, ib, im] = await Promise.all([load(a), load(bb), load(mm)]); const W = ia.width, H = ia.height;
            const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d', { willReadFrequently: true });
            g.drawImage(ia, 0, 0); const A = g.getImageData(0, 0, W, H).data; g.clearRect(0, 0, W, H); g.drawImage(ib, 0, 0); const B = g.getImageData(0, 0, W, H).data;
            g.clearRect(0, 0, W, H); g.drawImage(im, 0, 0); const M = g.getImageData(0, 0, W, H).data;
            // the disk's true centre: centroid of magenta coverage (anti-aliased edge pixels count by how magenta they are)
            let mx = 0, my = 0, mw = 0;
            for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; const m = Math.max(0, Math.min(1, ((M[i] + M[i + 2]) / 2 - M[i + 1]) / 255));
              if (m > .02) { mx += (x + .5) * m; my += (y + .5) * m; mw += m; } }
            let sx = 0, sy = 0, sw = 0, minx = 1e9, miny = 1e9, maxx = -1, maxy = -1; const R = Math.min(W, H) / 2 - 3, cx = mw > 50 ? mx / mw : W / 2, cy = mw > 50 ? my / mw : H / 2;
            for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if ((x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 > R * R) continue; const i = (y * W + x) * 4;
              const d = (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2])) / 765; if (d < .08) continue;
              sx += (x + .5) * d; sy += (y + .5) * d; sw += d; minx = Math.min(minx, x); miny = Math.min(miny, y); maxx = Math.max(maxx, x + 1); maxy = Math.max(maxy, y + 1); }
            if (sw < 3) return null;
            return { bx: ((minx + maxx) / 2 - cx) / 2, by: ((miny + maxy) / 2 - cy) / 2, w: (maxx - minx) / 2, h: (maxy - miny) / 2 };
          }, [withSym.toString('base64'), plain.toString('base64'), mark.toString('base64')]);
          if (process.env.UICK_DEBUG) console.log('   ', c.tag, c.cls, JSON.stringify(diff));
          if (!diff) continue;
          const off = Math.hypot(diff.bx, diff.by);
          if (off > TOL) { fails++; console.log(`✗ SYMBOL   ${pg} [${vp}]${lbl}  ${c.tag}.${c.cls} ${c.label ? '"' + c.label + '" ' : ''}symbol is ${Math.abs(diff.bx).toFixed(2)}px ${diff.bx >= 0 ? 'right' : 'left'}, ${Math.abs(diff.by).toFixed(2)}px ${diff.by >= 0 ? 'low' : 'high'} of centre (circle ${c.w.toFixed(1)}px)`); }
        }
        if (where !== 'page') { await p.keyboard.press('Escape'); await p.waitForTimeout(600); }
      }
      const circlesN = ncirc;
      console.log(`  checked ${pg} [${vp}]: ${vp === 'desktop' ? rules.length + ' outline rule(s), ' : ''}${circlesN} circle(s)`);
      await ctx.close();
    }
  }
  await b.close();
  console.log(fails ? `\n${fails} problem(s)` : '\nALL CLEAR: outlines even, symbols centred');
  process.exit(fails ? 1 : 0);
})();
