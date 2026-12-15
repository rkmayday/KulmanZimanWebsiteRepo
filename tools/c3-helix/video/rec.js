// node rec.js <kind> <out dir> <first> <count> <fps> [period s] [W H] [json opts]
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [kind, out, first, count, fps, period, W, H, opt] = process.argv.slice(2);
  const w = +(W || 393), h = +(H || 852), per = +(period || 40.537), o = JSON.parse(opt || '{}');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
  await c.route('**/c3/helix/helix.js*', r => r.fulfill({ path: process.env.REC_BUNDLE, contentType: 'application/javascript' }));
  const p = await c.newPage();
  await p.goto('http://localhost:8627/?c3dev&c3hold', { waitUntil: 'load' });
  await p.waitForFunction(() => window.__c3 && window.__c3.rec, null, { timeout: 30000 });
  await p.waitForTimeout(5000);
  if (o.turns) { await p.evaluate(t => { window.__c3.KF.rise.turns = t; window.__c3.reshape(); }, o.turns); await p.waitForTimeout(500); }
  await p.addStyleTag({ content: 'body *{visibility:hidden!important;transition:none!important} .c3-gl,.c3-gl canvas{visibility:visible!important} html,body{background:#ddddde!important}' });
  const info = await p.evaluate(([k, o]) => window.__c3.rec(k, 0, o), [kind, o]); if (+first === 0) console.log(JSON.stringify(info));
  const t0 = Date.now();
  for (let i = +first; i < +first + +count; i++) {
    const T = i / +fps;
    if (T >= per - 1e-9) break;
    await p.evaluate(([k, T, o]) => { window.__c3.rec(k, T, o); return new Promise(r => requestAnimationFrame(() => r())); }, [kind, T, o]);
    await p.screenshot({ path: `${out}/f${String(i).padStart(5, '0')}.png` });
  }
  console.error('ms/frame', (Date.now() - t0) / +count);
  await b.close();
})();
