// Grab the home page's real block ZS (the 3D scene) as a transparent PNG, for the banners
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { try { sessionStorage.setItem('zs-in', '1'); } catch (e) {} });
  const p = await ctx.newPage();
  await p.goto('http://localhost:8765/index.html', { waitUntil: 'load' });
  await p.waitForTimeout(6500);   // the blocks fly in and settle
  await p.addStyleTag({ content: 'html,body{background:transparent!important}body>*:not(.zh-gl){visibility:hidden!important}.zh-gl{visibility:visible!important}body::before,body::after{display:none!important}' });
  await p.waitForTimeout(400);
  await p.screenshot({ path: process.argv[2], omitBackground: true });
  await b.close();
})();
