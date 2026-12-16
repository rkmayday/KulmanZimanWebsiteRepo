// node wp.js <kind> <T> <W> <H> <dsf> <bg css or -> <json opts> <out.png>
const { chromium } = require('playwright');
(async () => {
  const [kind, T, W, H, dsf, bg, opt, out] = process.argv.slice(2);
  const o = JSON.parse(opt || '{}');
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const c = await b.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: +dsf });
  await c.route('**/c3/helix/helix.js*', r => r.fulfill({ path: __dirname + '/helix-wp.js', contentType: 'application/javascript' }));
  const BGC = bg === '-' ? '#ddddde' : bg;
  await c.route(u => u.pathname === '/', async r => { const res = await r.fetch(); let t = await res.text();
    t = t.replace(/<head>/i, '<head><style>html,body{background:' + BGC + '!important}</style>'); await r.fulfill({ response: res, body: t }); });
  const p = await c.newPage();
  await p.goto('http://localhost:8640/?c3dev&c3hold', { waitUntil: 'load' });
  await p.waitForFunction(() => window.__c3 && window.__c3.rec, null, { timeout: 60000 });
  await p.waitForTimeout(6000);
  if (o.turns) { await p.evaluate(t => { window.__c3.KF.rise.turns = t; window.__c3.reshape(); }, o.turns); await p.waitForTimeout(500); }
  await p.addStyleTag({ content: 'body *{visibility:hidden!important;transition:none!important} .c3-gl,.c3-gl canvas{visibility:visible!important} html,body{background:' + BGC + '!important}' });
  await p.evaluate(([k, T, o]) => { window.__c3.rec(k, +T, o); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }, [kind, T, o]);
  await p.waitForTimeout(1500);
  await p.evaluate(([k, T, o]) => { window.__c3.rec(k, +T, o); return new Promise(r => requestAnimationFrame(() => r())); }, [kind, T, o]);
  await p.screenshot({ path: out, timeout: 0 });
  await b.close();
})();
