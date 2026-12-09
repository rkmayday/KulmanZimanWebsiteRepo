// Screenshot + sanity test for one new demo, straight from static/ (no server needed).
// node clients/newsamples/shoot.js <slug> [width=1440] [height=900] [outdir=/tmp/claude-0/s/041127703743/scratchpad/ns/<slug>]
// Writes <w>-00.png, <w>-01.png ... while scrolling in ~0.75 screen steps, and prints console errors + page width.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const [slug, W = 1440, H = 900, outArg] = process.argv.slice(2);
if (!slug) { console.log('usage: node shoot.js <slug> [w] [h] [outdir]'); process.exit(1); }
const out = outArg || `/tmp/claude-0/s/041127703743/scratchpad/ns/${slug}`;
fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const mobile = +W < 700;
  const p = await b.newPage({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const errs = [];
  p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  p.on('requestfailed', r => errs.push('failed: ' + r.url()));
  // absolute site paths (/assets/..., /newsamples/...) map to the repo
  await p.route('file:///**', r => {
    const u = new URL(r.request().url()); let f = decodeURIComponent(u.pathname);
    if (f.startsWith('/assets/')) f = path.join(ROOT, f);
    else if (f.startsWith('/newsamples')) f = path.join(ROOT, 'static', f);
    if (!/\.\w+$/.test(f)) f += '.html';
    if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: 'missing ' + f });
    r.fulfill({ path: f });
  });
  await p.goto('file://' + path.join(ROOT, 'static/newsamples', slug + '.html'));
  await p.waitForTimeout(2500);
  await p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  const total = await p.evaluate(() => document.documentElement.scrollHeight);
  let i = 0;
  for (let y = 0; y < total; y += Math.round(+H * 0.75)) {
    await p.evaluate(y => window.scrollTo(0, y), y);
    await p.waitForTimeout(900);
    await p.screenshot({ path: path.join(out, `${W}-${String(i++).padStart(2, '0')}.png`) });
    if (i > 60) break;
  }
  const sw = await p.evaluate(() => document.documentElement.scrollWidth);
  console.log(JSON.stringify({ slug, width: +W, scrollWidth: sw, height: total, shots: i, errors: errs.slice(0, 20) }));
  await b.close();
})();
