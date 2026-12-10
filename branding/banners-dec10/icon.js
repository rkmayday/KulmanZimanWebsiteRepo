// Whop store icon (512x512 @3x = 1536) matching the Dec 10 navy banners: white ZS on navy, soft blue glow.
// Ryder: "make the icon". node branding/banners-dec10/icon.js -> branding/banners-dec10/whop-icon.png
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const LP = fs.readFileSync(path.resolve(__dirname, '../../assets/kz-logo.svg'), 'utf8').match(/d="([^"]+)"/)[1];
const html = `<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0}
body{width:512px;height:512px;overflow:hidden;position:relative;background:#04060f}
.bg{position:absolute;inset:0;background:radial-gradient(70% 70% at 50% 45%,#13245e 0%,#0a1433 55%,#04060f 100%)}
.glow{position:absolute;left:50%;top:50%;width:420px;height:300px;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(46,72,170,.45),transparent);filter:blur(8px)}
svg{position:absolute;left:50%;top:50%;width:300px;transform:translate(-50%,-50%)}
</style></head><body><div class="bg"></div><div class="glow"></div>
<svg viewBox="0 0 600 335"><path d="${LP}" fill="#ffffff"/></svg></body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 3 });
  await p.setContent(html); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'whop-icon.png') });
  await b.close();
})();
