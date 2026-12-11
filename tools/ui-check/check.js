// Ziman Sites UI check (Ryder, Dec 11: "pill outlines are not even. MAKE SURE THIS APPLIES NO WHERE ON THE SITE. SAME WITH
// THE CIRCLES THAT HAVE SYMBOLS THAT ARENT CENTERED. BEFORE SENDING A PAGE TO ME, RUN THOSE 2 CHECKS FIRST", and later the
// same day: "there are still letters being cut. ex. question mark at bottom of help page").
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
// CHECK 3, NO CUT LETTERS (at 1440, on an iPhone 13 and on a 320px phone): the page is loaded again with motion on (as Ryder
//   sees it), scrolled through so every reveal is in,
//   and every letter's ink is measured: the glyph is drawn big on a canvas and its pixels give how far it pokes past its own
//   box (italic overhang at a line end, an f or j at a line start, descenders and accents in a tight line-height). That ink is
//   compared with the box of every ancestor that cuts it off:
//   - clips, in every browser: overflow other than visible (padding box), clip-path, mask-image, contain: paint, and the box of
//     gradient lettering (background-clip: text paints nothing past the border box);
//   - likely layers, Safari only (Chrome does not cut these, so look in Safari, not Chrome): transform, opacity < 1, will-change,
//     filter, backdrop-filter, backface-visibility, 3D, an animation, a transition on opacity / transform, position: fixed.
//     WebKit gives such a layer a backing store as big as the boxes laid out in it (its own, its children's, each line of
//     text), so ink past all of those (the "?" of a shrink-wrapped italic heading) is sliced off.
//   Anything more than 0.5px past is reported. A letter whose box is itself outside a clip (a ticker, a closed panel, text
//   scrolled away) is hidden on purpose and not counted. Runs on the page, then inside the Get started popup and Settings.
//   Fix without moving anything: padding on the cut-off box plus an equal negative margin (or padding on the em).
//   A clip that takes 30% or more of a letter is taken as the design (split-flap halves) and skipped; a deliberate crop that
//   takes less (a giant word bled off a section's edge) is marked with a data-uick-crop attribute on the text's element.
//   UICK_SHOTS=<dir> saves a 2x crop of each cut letter's element.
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

const findCuts = async (layerSel) => {
  try { await document.fonts.ready; } catch (e) {}
  const TOLC = 0.5;
  // a glyph's ink, measured from pixels: drawn big on a canvas (measureText's ink bounds are rounded to whole pixels), in CSS px
  // from its origin (x) and its baseline (y). The baseline sits fA below the top of the glyph's box (Chromium rounds the font's
  // ascent and descent the same way for layout and for measureText).
  const cv = document.createElement('canvas'), g = cv.getContext('2d', { willReadFrequently: true });
  const mc = new Map();
  const metric = (s, ch) => {
    const size = parseFloat(s.fontSize) || 16, fam = `${s.fontStyle} ${s.fontVariantCaps === 'small-caps' ? 'small-caps ' : ''}${s.fontWeight} `;
    const key = fam + size + s.fontFamily + '|' + s.fontStretch + '|' + ch; let m = mc.get(key); if (m) return m;
    const st = ({ '50%': 'ultra-condensed', '62.5%': 'extra-condensed', '75%': 'condensed', '87.5%': 'semi-condensed', '112.5%': 'semi-expanded', '125%': 'expanded', '150%': 'extra-expanded', '200%': 'ultra-expanded' })[s.fontStretch] || 'normal';
    const setf = px => { g.font = `${fam}${px}px ${s.fontFamily}`; try { g.fontStretch = st; } catch (e) {} g.textBaseline = 'alphabetic'; };
    setf(size); const t1 = g.measureText(ch);
    const F = Math.min(16, Math.max(2, 200 / size)), S = size * F;
    setf(S); const t = g.measureText(ch);
    const pad = Math.ceil(S * .25) + 4, ox = pad + Math.ceil(Math.max(0, t.actualBoundingBoxLeft)), oy = pad + Math.ceil(Math.max(0, t.actualBoundingBoxAscent));
    const W = Math.ceil(ox + Math.max(0, t.actualBoundingBoxRight) + pad), H = Math.ceil(oy + Math.max(0, t.actualBoundingBoxDescent) + pad);
    cv.width = W; cv.height = H; setf(S); g.fillStyle = '#000'; g.fillText(ch, ox, oy);
    const d = g.getImageData(0, 0, W, H).data; let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 12) { if (x < x0) x0 = x; if (x + 1 > x1) x1 = x + 1; if (y < y0) y0 = y; if (y + 1 > y1) y1 = y + 1; }
    m = x1 < 0 ? null : { l: (x0 - ox) / F, r: (x1 - ox) / F, t: (oy - y0) / F, b: (y1 - oy) / F, fA: t1.fontBoundingBoxAscent, fD: t1.fontBoundingBoxDescent };
    mc.set(key, m); return m;
  };
  const desc = el => { if (!el || el.nodeType !== 1) return '?'; if (el.id) return '#' + el.id;
    const c = String(el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className || '').trim().split(/\s+/).filter(Boolean).slice(0, 3);
    return el.tagName.toLowerCase() + (c.length ? '.' + c.join('.') : ''); };
  const path = el => { const d = desc(el); if (d[0] === '#') return d; const parts = [d];
    for (let a = el.parentElement, n = 0; a && a !== document.body && n < 3; a = a.parentElement, n++) { const da = desc(a); parts.unshift(da); if (da[0] === '#') break; }
    return parts.join(' > '); };
  // what an ancestor does to the ink of its text: hard clip (every browser) and/or a layer (WebKit draws a composited layer's
  // text into a backing store sized to the layout boxes, so glyph ink past them is sliced off in Safari)
  const kinds = new Map();
  const kindOf = el => {
    if (kinds.has(el)) return kinds.get(el);
    let k = null;
    if (el !== document.documentElement && el !== document.body) {
      const s = getComputedStyle(el); const r = el.getBoundingClientRect();
      if (s.display !== 'contents' && (r.width || r.height)) {
        const bl = parseFloat(s.borderLeftWidth) || 0, br = parseFloat(s.borderRightWidth) || 0, bt = parseFloat(s.borderTopWidth) || 0, bb = parseFloat(s.borderBottomWidth) || 0;
        const pad = { left: r.left + bl, right: r.right - br, top: r.top + bt, bottom: r.bottom - bb };
        const clips = [];
        const ox = s.overflowX, oy = s.overflowY;
        if (ox !== 'visible' || oy !== 'visible') {
          const m = (ox === 'clip' || oy === 'clip') ? (parseFloat(s.overflowClipMargin) || 0) : 0;
          // a panel you can scroll (overflow auto / scroll with more content than fits) only hides what is scrolled past its edge:
          // the reader scrolls to it, so that axis is not a cut
          const cx = ox !== 'visible' && !(/auto|scroll/.test(ox) && el.scrollWidth > el.clientWidth + 1), cy = oy !== 'visible' && !(/auto|scroll/.test(oy) && el.scrollHeight > el.clientHeight + 1);
          const replaced = /^(IMG|VIDEO|CANVAS|IFRAME|svg|SELECT|INPUT|TEXTAREA)$/.test(el.tagName);
          if (!replaced && (cx || cy)) clips.push({ why: `overflow${cx && cy && ox === oy ? '' : cx && cy ? '' : cx ? '-x' : '-y'}: ${cx && cy && ox !== oy ? ox + ' ' + oy : cx ? ox : oy}`, x: cx, y: cy, box: { left: pad.left - m, right: pad.right + m, top: pad.top - m, bottom: pad.bottom + m } });
        }
        if (s.clipPath && s.clipPath !== 'none') {
          let box = { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
          const len = (v, ref) => { v = v.trim(); if (/^-?[\d.]+%$/.test(v)) return parseFloat(v) / 100 * ref; if (/^-?[\d.]+(px)?$/.test(v)) return parseFloat(v); return NaN; };
          const ins = s.clipPath.match(/inset\(([^)]*)\)/);
          if (ins) { const v = ins[1].split(/\s+round\s+/)[0].trim().split(/\s+/); const [t, rr, b, l] = [v[0], v[1] || v[0], v[2] || v[0], v[3] || v[1] || v[0]];
            const T = len(t, r.height), R = len(rr, r.width), B = len(b, r.height), L = len(l, r.width);
            if ([T, R, B, L].every(isFinite)) box = { left: r.left + L, right: r.right - R, top: r.top + T, bottom: r.bottom - B }; }
          const poly = s.clipPath.match(/polygon\(([^)]*)\)/);
          if (poly) { const pts = poly[1].replace(/^\s*(nonzero|evenodd)\s*,/, '').split(',').map(p => p.trim().split(/\s+/));
            const xs = pts.map(p => len(p[0] || '', r.width)), ys = pts.map(p => len(p[1] || '', r.height));
            if (xs.concat(ys).every(isFinite)) box = { left: r.left + Math.min(...xs), right: r.left + Math.max(...xs), top: r.top + Math.min(...ys), bottom: r.top + Math.max(...ys) }; }
          clips.push({ why: `clip-path: ${s.clipPath.slice(0, 50)}`, x: true, y: true, box });
        }
        const mask = s.maskImage || s.webkitMaskImage;
        if (mask && mask !== 'none') clips.push({ why: `mask-image`, x: true, y: true, box: { left: r.left, right: r.right, top: r.top, bottom: r.bottom } });
        // gradient lettering: the background is only painted inside the border box, so ink past it is invisible (every browser)
        if ((s.backgroundClip === 'text' || s.webkitBackgroundClip === 'text') && s.backgroundImage !== 'none') clips.push({ why: 'background-clip: text', x: true, y: true, box: { left: r.left, right: r.right, top: r.top, bottom: r.bottom } });
        if (/paint|strict|content/.test(s.contain || '') || s.contentVisibility === 'auto') clips.push({ why: `contain: ${s.contain || 'paint (content-visibility)'}`, x: true, y: true, box: pad });
        // likely a composited layer in WebKit
        const lw = [];
        if (s.transform !== 'none' && s.display !== 'inline') lw.push('transform');
        if ((s.translate && s.translate !== 'none') || (s.rotate && s.rotate !== 'none') || (s.scale && s.scale !== 'none')) lw.push('translate/rotate/scale');
        if (+s.opacity < 1) lw.push('opacity ' + (+s.opacity).toFixed(2));
        if (/transform|opacity|filter|translate|scale|rotate/.test(s.willChange)) lw.push('will-change: ' + s.willChange);
        if (s.filter !== 'none') lw.push('filter');
        if (s.backdropFilter && s.backdropFilter !== 'none') lw.push('backdrop-filter');
        if (s.backfaceVisibility === 'hidden') lw.push('backface-visibility: hidden');
        if (s.perspective !== 'none' || s.transformStyle === 'preserve-3d') lw.push('3d');
        if (s.animationName && s.animationName !== 'none') lw.push('animation: ' + s.animationName);
        const tp = s.transitionProperty.split(',').map(x => x.trim()), td = s.transitionDuration.split(',').map(x => parseFloat(x) || 0);
        const anim = tp.filter((p, i) => td[i % td.length] > 0 && /^(all|opacity|transform|filter|translate|scale|rotate)$/.test(p));
        if (anim.length) lw.push('transition: ' + anim.join(', '));
        if (s.position === 'fixed') lw.push('position: fixed');
        k = { el, clips, layer: lw.length ? lw.join(', ') : null, ubox: null };
        if (!clips.length && !k.layer) k = null;
      }
    }
    kinds.set(el, k); return k;
  };
  // the layout extent of a layer: its border box, every element box in it, every line of text in it (glyph advance x font
  // ascent/descent). That is what WebKit sizes the backing store from; glyph ink beyond it (italic overhang) is cut.
  const rg = document.createRange();
  const layerBox = k => { if (k.ubox) return k.ubox; const r = k.el.getBoundingClientRect(); const u = { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    const add = q => { if (!q.width && !q.height) return; u.left = Math.min(u.left, q.left); u.right = Math.max(u.right, q.right); u.top = Math.min(u.top, q.top); u.bottom = Math.max(u.bottom, q.bottom); };
    const w = document.createTreeWalker(k.el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) { if (n.nodeType === 1) add(n.getBoundingClientRect()); else if (n.data.trim()) { rg.selectNodeContents(n); for (const q of rg.getClientRects()) add(q); } }
    return (k.ubox = u); };
  const out = new Map(); window.__uickC = window.__uickC || 0;
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => {
    const p = n.parentElement; if (!p || !n.data.trim()) return NodeFilter.FILTER_REJECT;
    if (p.closest('script,style,noscript,template,svg,select,option,textarea,.sr-only,.visually-hidden,[data-uick-crop]')) return NodeFilter.FILTER_REJECT;
    if (layerSel && !p.closest(layerSel)) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT; } });
  let nChars = 0;
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    const p = n.parentElement;
    if (p.checkVisibility && !p.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const s = getComputedStyle(p); if (s.clip && s.clip !== 'auto') continue;
    const anc = []; for (let a = p; a && a !== document.documentElement; a = a.parentElement) { const k = kindOf(a); if (k) anc.push(k); }
    if (!anc.length) continue;
    const tt = s.textTransform; const d = n.data;
    for (let i = 0; i < d.length;) {
      const cp = d.codePointAt(i), len = cp > 0xffff ? 2 : 1; let ch = d.substr(i, len); const at = i; i += len;
      if (/\s/.test(ch) || /\p{Extended_Pictographic}/u.test(ch)) continue;
      rg.setStart(n, at); rg.setEnd(n, at + len); const r = rg.getBoundingClientRect(); if (!r.width && !r.height) continue;
      nChars++;
      if (tt === 'uppercase') ch = ch.toUpperCase(); else if (tt === 'lowercase') ch = ch.toLowerCase();
      else if (tt === 'capitalize' && (at === 0 || /\s/.test(d[at - 1]))) ch = ch.toUpperCase();
      const m = metric(s, ch); if (!m) continue; const fh = m.fA + m.fD; let kk = fh ? r.height / fh : 1; if (Math.abs(kk - 1) < .15) kk = 1;
      const ink = { left: r.left + m.l * kk, right: r.left + m.r * kk, top: r.top + (m.fA - m.t) * kk, bottom: r.top + (m.fA + m.b) * kk };
      if (ink.right - ink.left <= 0 || ink.bottom - ink.top <= 0) continue;
      const over = ink.left < r.left - TOLC || ink.right > r.right + TOLC || ink.top < r.top - TOLC || ink.bottom > r.bottom + TOLC;
      // a letter whose box is already outside a clip is hidden on purpose (scrolled / masked away, a closed panel): not a cut
      const cy = (r.top + r.bottom) / 2;
      if (anc.some(k => k.clips.some(c => (c.x && (r.left < c.box.left - TOLC || r.right > c.box.right + TOLC)) || (c.y && (cy < c.box.top || cy > c.box.bottom))))) continue;
      for (const k of anc) {
        const tests = k.clips.map(c => ({ c, box: c.box, why: c.why }));
        if (k.layer && over) tests.push({ c: { x: true, y: true }, box: layerBox(k), why: 'likely WebKit layer (' + k.layer + ')', layer: true });
        for (const t of tests) {
          const sides = [];
          if (t.c.x) { if (t.box.left - ink.left > TOLC) sides.push(['left', t.box.left - ink.left]); if (ink.right - t.box.right > TOLC) sides.push(['right', ink.right - t.box.right]); }
          if (t.c.y) { if (t.box.top - ink.top > TOLC) sides.push(['top', t.box.top - ink.top]); if (ink.bottom - t.box.bottom > TOLC) sides.push(['bottom', ink.bottom - t.box.bottom]); }
          for (const [side, px] of sides) {
            // a clip that takes a third or more of the letter is the design (split-flap halves, a word bled off an edge), not a slice
            if (!t.layer && px >= .3 * ((side === 'left' || side === 'right') ? ink.right - ink.left : ink.bottom - ink.top)) continue;
            const key = path(p) + '|' + desc(k.el) + '|' + t.why + '|' + side;
            const o = out.get(key);
            if (!o) { if (!p.hasAttribute('data-uickc')) p.setAttribute('data-uickc', ++window.__uickC);
              out.set(key, { mark: p.getAttribute('data-uickc'), text: path(p), clip: k.el === p ? '(itself)' : path(k.el), why: t.why, side, px, chars: ch, sample: d.trim().slice(0, 40), layer: !!t.layer }); }
            else { if (px > o.px) o.px = px; if (!o.chars.includes(ch) && o.chars.length < 12) o.chars += ch; }
          }
        }
      }
    }
  }
  return { n: nChars, cuts: [...out.values()].sort((a, b) => b.px - a.px).map(o => ({ ...o, px: +o.px.toFixed(2) })) };
};

(async () => {
  const PNG = null; let fails = 0;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const pg of pages) {
    for (const [vp, opts] of [['desktop', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }], ['phone', { ...devices['iPhone 13'], deviceScaleFactor: 2 }],
      ['phone-320', { viewport: { width: 320, height: 568 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: devices['iPhone 13'].userAgent }]]) {
      const url = base.replace(/\/$/, '') + '/' + pg.replace(/^\//, '') + (pg.includes('?') ? '&' : '?') + 'c3psw';
      let rules = [], circlesN = 0;
      // a 320px phone gets the cut-letter check only (lines wrap differently there; outlines and circles are as on the iPhone 13)
      if (vp !== 'phone-320') {
      const ctx = await b.newContext({ ...opts, reducedMotion: 'reduce' }); const p = await ctx.newPage();
      await p.addInitScript(() => { try { sessionStorage.setItem('zs-in', '1'); } catch (e) {} });
      try { const rs = await p.goto(url, { waitUntil: 'load', timeout: 45000 }); if (rs && rs.status() >= 400) throw new Error('HTTP ' + rs.status()); } catch (e) { console.log(`✗ ${pg} [${vp}] did not load: ${e.message.split('\n')[0]}`); fails++; await ctx.close(); continue; }
      await p.waitForTimeout(1500);
      // reveal everything that animates in on scroll, so its final state is measured
      await p.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
      await p.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation-play-state:paused!important}' });
      await p.waitForTimeout(400);
      rules = vp === 'desktop' ? await p.evaluate(scanRules) : [];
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
      circlesN = ncirc;
      await ctx.close();
      }
      // CHECK 3: cut letters, with motion on so the reveals and their layers are as Ryder sees them
      let nLetters = 0;
      const ctx3 = await b.newContext(opts); const p3 = await ctx3.newPage();
      await p3.addInitScript(() => { try { sessionStorage.setItem('zs-in', '1'); } catch (e) {} });
      try {
        await p3.goto(url, { waitUntil: 'load', timeout: 45000 }); await p3.waitForTimeout(1500);
        await p3.evaluate(async () => { const H = () => document.documentElement.scrollHeight; for (let y = 0; y < H(); y += 450) { scrollTo(0, y); await new Promise(r => setTimeout(r, 110)); }
          scrollTo(0, H()); await new Promise(r => setTimeout(r, 400)); scrollTo(0, 0); });
        await p3.waitForTimeout(2200);
        const LAYER = '[role=dialog], dialog, .setp, #order-modal, .pm, [aria-modal=true]';
        for (const where of ['page', '[data-start]', '.gear']) {
          if (where !== 'page') { const opener = p3.locator(where).filter({ visible: true }).first(); if (!(await opener.count())) continue;
            const url0 = p3.url();
            try { await opener.click({ timeout: 4000 }); } catch (e) { try { await opener.evaluate(e => e.click()); } catch (e2) {} }   // covered on a phone: click it from the page
            const open = await p3.waitForFunction(L => [...document.querySelectorAll(L)].some(e => e.checkVisibility && e.checkVisibility({ opacityProperty: true, visibilityProperty: true })), LAYER, { timeout: 4000 }).then(() => true, () => false);
            if (p3.url() !== url0) { await p3.goBack().catch(() => {}); continue; }
            if (!open) { if (process.env.UICK_DEBUG) console.log(`    cut check: ${where} did not open`); await p3.keyboard.press('Escape'); await p3.waitForTimeout(700); continue; }
            await p3.waitForTimeout(1200); }
          const lbl = where === 'page' ? '' : (where === '.gear' ? ' (settings)' : ' (popup)');
          const res = await p3.evaluate(`(${findCuts.toString()})(${where === 'page' ? 'null' : JSON.stringify(LAYER)})`);
          nLetters += res.n; if (process.env.UICK_DEBUG) console.log(`    cut check ${where}: ${res.n} letter(s)`);
          for (const c of res.cuts) {
            fails++; console.log(`✗ CUT      ${pg} [${vp}]${lbl}  ${c.text}  "${c.chars}" ${c.px}px past the ${c.side} edge of ${c.clip} (${c.why})  "${c.sample}"`);
            if (process.env.UICK_SHOTS) { try { const loc = p3.locator(`[data-uickc="${c.mark}"]`).first(); await loc.evaluate(e => e.scrollIntoView({ block: 'center' })); await p3.waitForTimeout(300);
              const bx = await loc.boundingBox(); const vw = p3.viewportSize();
              if (bx) { const x = Math.max(0, bx.x - 30), y = Math.max(0, bx.y - 30); require('fs').mkdirSync(process.env.UICK_SHOTS, { recursive: true });
                await p3.screenshot({ path: `${process.env.UICK_SHOTS}/${pg.replace(/\W+/g, '_')}-${vp}${lbl.replace(/\W+/g, '_')}-${c.mark}-${c.side}.png`, clip: { x, y, width: Math.min(vw.width - x, bx.width + 60), height: Math.min(vw.height - y, bx.height + 60) } }); } } catch (e) {} }
          }
          if (where !== 'page') { await p3.keyboard.press('Escape'); await p3.waitForTimeout(700); }
        }
      } catch (e) { console.log(`✗ ${pg} [${vp}] cut-letter check did not run: ${e.message.split('\n')[0]}`); fails++; }
      await ctx3.close();
      console.log(`  checked ${pg} [${vp}]: ${vp === 'desktop' ? rules.length + ' outline rule(s), ' : ''}${vp === 'phone-320' ? '' : circlesN + ' circle(s), '}${nLetters} letter(s)`);
    }
  }
  await b.close();
  console.log(fails ? `\n${fails} problem(s)` : '\nALL CLEAR: outlines even, symbols centred, no cut letters');
  process.exit(fails ? 1 : 0);
})();
