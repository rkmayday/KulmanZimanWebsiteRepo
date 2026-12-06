// Whop store profile picture 512x512 (@3x = 1536), browser style to match whop-banner-browser.png.
// node branding/banners-dec6/whop-icon2.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..');
const LP = fs.readFileSync(path.join(R, 'assets/kz-logo.svg'), 'utf8').match(/d="([^"]+)"/)[1];
const zs = (h, c) => `<svg viewBox="0 0 600 335" style="height:${h}px;width:auto;display:block"><path d="${LP}" fill="${c}"/></svg>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0;box-sizing:border-box}
body{width:512px;height:512px;overflow:hidden;position:relative;background:radial-gradient(90% 90% at 50% 35%,#13286f 0%,#0b1a4a 55%,#06102e 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px);background-size:32px 32px;background-position:-1px -1px;
 mask-image:radial-gradient(70% 70% at 50% 50%,#000 30%,transparent 100%)}
.pill{position:absolute;left:50%;top:50%;width:380px;height:150px;transform:translate(-50%,-50%) rotate(-3deg);border-radius:75px;background:#f4f3ef;
 box-shadow:0 26px 50px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;gap:18px}
.caret{width:7px;height:84px;border-radius:4px;background:#1d3a8f}
</style></head><body><div class="grid"></div><div class="pill">${zs(84, '#050608')}<span class="caret"></span></div></body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 3 });
  await p.setContent(html); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'whop-icon-browser.png') });
  // preview of how it looks cropped round and small
  await p.addStyleTag({ content: 'html{background:#fff}body{border-radius:50%}' });
  await p.screenshot({ path: '/tmp/claude-0/s/041127703743/scratchpad/icon-round.png', omitBackground: false });
  await b.close(); console.log('ok');
})();
