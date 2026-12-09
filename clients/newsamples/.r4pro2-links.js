// temp link + menu checker (scratch, deleted after use)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const pages = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  for (const slug of pages) {
    for (const W of [1440, 390]) {
      const mobile = W < 700;
      const p = await b.newPage({ viewport: { width: W, height: mobile ? 844 : 900 }, isMobile: mobile, hasTouch: mobile });
      const errs = [];
      p.on('pageerror', e => errs.push(e.message));
      p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      await p.route('file:///**', r => {
        let f = decodeURIComponent(new URL(r.request().url()).pathname);
        if (f.startsWith('/assets/')) f = path.join(ROOT, f); else if (f.startsWith('/newsamples')) f = path.join(ROOT, 'static', f);
        if (!/\.\w+$/.test(f)) f += '.html';
        if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
        r.fulfill({ path: f });
      });
      await p.goto('file://' + path.join(ROOT, 'static/newsamples', slug + '.html'));
      await p.waitForTimeout(800);
      const hrefs = await p.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')));
      const bad = [];
      for (const h of new Set(hrefs)) {
        if (/^(https?:|mailto:|tel:)/.test(h)) continue;
        if (h.startsWith('/')) { bad.push('absolute:' + h); continue; }
        const [file, hash] = h.split('#');
        const target = file ? path.join(ROOT, 'static/newsamples', file + '.html') : path.join(ROOT, 'static/newsamples', slug + '.html');
        if (file && /\./.test(file)) bad.push('ext:' + h);
        if (!fs.existsSync(target)) { bad.push('missing:' + h); continue; }
        if (hash && !fs.readFileSync(target, 'utf8').includes('id="' + hash + '"')) bad.push('noanchor:' + h);
      }
      let menu = 'n/a';
      if (mobile) {
        const btn = await p.$('#mbtn');
        if (btn && await btn.isVisible()) {
          await btn.click(); await p.waitForTimeout(700);
          menu = await p.evaluate(() => { const r = document.getElementById('mnav').getBoundingClientRect(); return Math.abs(r.top) < 2 && getComputedStyle(document.getElementById('mnav')).visibility === 'visible' ? 'opens' : 'FAIL'; });
          const navLinks = await p.$$eval('#mnav nav a', as => as.length);
          await p.click('#mclose'); await p.waitForTimeout(700);
          const closed = await p.evaluate(() => getComputedStyle(document.getElementById('mnav')).visibility === 'hidden');
          menu += closed ? ' & closes, ' + navLinks + ' links' : ' but does NOT close';
        } else menu = 'NO VISIBLE MENU BUTTON';
      }
      const cur = await p.evaluate(() => [...document.querySelectorAll('.nav a[aria-current]')].map(a => a.textContent.trim()).join(','));
      console.log(JSON.stringify({ slug, W, links: hrefs.length, bad, menu, current: cur, errs, size: fs.statSync(path.join(ROOT, 'static/newsamples', slug + '.html')).size }));
      await p.close();
    }
  }
  await b.close();
})();
