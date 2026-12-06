// LinkedIn company cover 1128x191 (@2x). Oversized browser chrome: tabs = our demos, address bar = zimansites.com.
// node branding/banners-dec6/company.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..');
const LP = fs.readFileSync(path.join(R, 'assets/kz-logo.svg'), 'utf8').match(/d="([^"]+)"/)[1];
const zs = (h, c) => `<svg viewBox="0 0 600 335" style="height:${h}px;width:auto;display:block"><path d="${LP}" fill="${c}"/></svg>`;
const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800;900&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}
body{width:1128px;height:191px;overflow:hidden;position:relative;background:#efede6;font-family:'Inter Tight',sans-serif;color:#050608}
.win{position:absolute;left:150px;right:-40px;top:22px;height:220px;background:#050608;border-radius:22px 0 0 0}
.tabs{position:absolute;left:150px;top:22px;height:44px;display:flex;align-items:flex-end;padding-left:120px;gap:2px}
.dots{position:absolute;left:176px;top:40px;display:flex;gap:8px}.dots i{width:11px;height:11px;border-radius:50%;background:#3a3d45;display:block}
.tab{height:36px;padding:0 18px;display:flex;align-items:center;gap:8px;color:#8b8f99;font-weight:600;font-size:14px;border-radius:10px 10px 0 0}
.tab b{width:10px;height:10px;border-radius:3px;display:block}
.tab.on{background:#0b1a4a;color:#f4f3ef;height:40px}
.bar{position:absolute;left:150px;right:-40px;top:66px;height:200px;background:#0b1a4a;padding:22px 0 0 40px}
.url{display:flex;align-items:center;gap:18px;height:74px;background:#f4f3ef;border-radius:40px;padding:0 30px;width:680px}
.url .lock{font-family:'IBM Plex Mono';font-size:13px;color:#5a5e68;letter-spacing:.08em}
.url .t{font-weight:800;font-size:44px;letter-spacing:-.035em}
.url .t span{color:#1d3a8f}
.caret{width:4px;height:46px;background:#1d3a8f;margin-left:-12px}
.go{position:absolute;left:740px;white-space:nowrap;top:22px;height:74px;padding:0 26px;border-radius:40px;border:1.5px solid rgba(244,243,239,.6);color:#f4f3ef;display:flex;align-items:center;font-family:'IBM Plex Mono';font-size:13px;letter-spacing:.12em;font-weight:600;text-transform:uppercase;gap:10px}
.mono{font-family:'IBM Plex Mono',monospace;text-transform:uppercase;letter-spacing:.12em;font-weight:600}
</style></head><body>
<div class="win"></div>
<div class="dots"><i></i><i></i><i></i></div>
<div class="tabs">
  <div class="tab on">${zs(11, '#f4f3ef')} Ziman Sites</div>
  <div class="tab"><b style="background:#d9d9d9"></b>Aurel</div>
  <div class="tab"><b style="background:#e0337a"></b>Joule</div>
  <div class="tab"><b style="background:#6d7cff"></b>Synthra</div>
  <div class="tab"><b style="background:#ff6a3d"></b>Afterglow</div>
  <div class="tab" style="font-size:20px;font-weight:500">+</div>
</div>
<div class="bar">
  <div class="url"><span class="lock">https://</span><span class="t">zimansites<span>.com</span></span><span class="caret"></span></div>
  <div class="go">No templates</div>
</div>
</body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1128, height: 191 }, deviceScaleFactor: 2 });
  await p.setContent(html); await p.waitForLoadState('networkidle'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'linkedin-company-browser.png') }); await b.close(); console.log('ok');
})();
