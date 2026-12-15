// LAMENEE launch post for LinkedIn, v2 (Ryder: "show their videos too kinda like this" = their tilted wall of real video covers)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const R = '/home/user/kulmanzimanwebsiterepo', here = __dirname, RE = R + '/static/preview/lamenee-img/reels';
const LP = fs.readFileSync(R + '/assets/kz-logo.svg', 'utf8').match(/d="([^"]+)"/)[1];
const reels = fs.readdirSync(RE).filter(f => f.endsWith('.webp')).sort();
// order so neighbours differ (the same guest twice side by side looks like a repeat)
const order = [0, 4, 7, 2, 9, 5, 11, 1, 8, 3, 12, 6, 10];
const pick = i => 'file://' + RE + '/' + reels[order[i % order.length]];
let cols = '';
for (let c = 0; c < 5; c++) { let cards = '';
  for (let r = 0; r < 5; r++) cards += `<div class="card"><img src="${pick(c * 5 + r + c)}"></div>`;
  cols += `<div class="col" style="margin-top:${[-120, 40, -40, 110, -10][c]}px">${cards}</div>`; }
const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Jost:wght@400;500&family=Inter+Tight:wght@500&display=swap" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;background:#f3ede6;color:#111;position:relative;font-family:'Jost',sans-serif}
.wall{position:absolute;left:300px;top:-330px;display:flex;gap:22px;transform:rotate(-13deg);transform-origin:0 0;
 -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 28%)}
.col{display:flex;flex-direction:column;gap:22px}
.card{width:205px;aspect-ratio:400/711;border-radius:22px;overflow:hidden;box-shadow:0 30px 50px -28px rgba(40,25,15,.55)}
.card img{width:100%;height:100%;object-fit:cover;display:block}
.fade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(243,237,230,0) 52%,#f3ede6 78%)}
.txt{position:absolute;left:72px;top:96px;width:430px}
.k{font:500 14px/1 'Jost';letter-spacing:.3em;text-transform:uppercase;color:#b4233c}
.wm{display:block;width:330px;margin-top:34px}
h1{margin-top:30px;font:400 58px/1.04 'Cormorant Garamond',serif}
h1 em{font-style:italic;color:#b4233c;white-space:nowrap}
.rule{width:46px;height:2px;background:#b4233c;margin-top:30px}
.sub{margin-top:24px;font:400 17px/1.55 'Jost';letter-spacing:.02em;color:rgba(17,17,17,.7);max-width:24em}
.desk{position:absolute;left:72px;top:790px;width:690px;border-radius:14px;overflow:hidden;box-shadow:0 0 0 1px rgba(17,17,17,.08),0 40px 70px -30px rgba(40,25,15,.6)}
.desk img,.ph img{display:block;width:100%}
.ph{position:absolute;left:700px;top:735px;width:230px;border-radius:32px;overflow:hidden;outline:7px solid #111;box-shadow:0 40px 70px -25px rgba(40,25,15,.65)}
.foot{position:absolute;left:72px;right:72px;bottom:58px;display:flex;align-items:center;gap:14px}
.pill{background:#0a1433;padding:11px 15px;border-radius:40px}
.foot span{font:500 18px/1 'Inter Tight',sans-serif;color:#0a1433}
.foot i{margin-left:auto;font:500 13px/1 'Jost';letter-spacing:.28em;text-transform:uppercase;font-style:normal;color:rgba(17,17,17,.55)}
</style></head><body>
<div class="wall">${cols}</div>
<div class="fade"></div>
<div class="txt"><div class="k">Now live</div>
<img class="wm" src="file://${R}/static/preview/lamenee-img/wordmark.svg">
<h1>Their videos, now with a website <em>to match.</em></h1>
<div class="rule"></div>
<p class="sub">Seven pages built around their real videos: street interviews, podcasts, UGC and more.</p></div>
<div class="desk"><img src="file://${here}/desk.png"></div>
<div class="ph"><img src="file://${here}/phone.png"></div>
<div class="foot"><div class="pill"><svg viewBox="0 0 600 335" style="width:40px;display:block"><path d="${LP}" fill="#fff"/></svg></div><span>Website by Ziman Sites</span><i>lamenee.com</i></div>
</body></html>`;
fs.writeFileSync(here + '/post2.html', html);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await p.goto('file://' + here + '/post2.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(1000);
  await p.screenshot({ path: here + '/lamenee-linkedin-2.png' }); await b.close(); })();
