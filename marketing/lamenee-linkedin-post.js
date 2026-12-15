// LAMENEE launch post for LinkedIn, v3 (Dec 15, Ryder: "i want to background to be our signature (do a navy version instead of white like u did for the back of my profile card)"); v2 (Ryder: "show their videos too kinda like this" = their tilted wall of real video covers)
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
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@1&family=Inter+Tight:wght@400;500&display=swap" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;color:#fff;position:relative;font-family:'Inter Tight',sans-serif;
 background:linear-gradient(165deg,#0d1a45 0%,#0a1433 34%,#050a1c 100%)}
.glow{position:absolute;inset:0;background:radial-gradient(60% 45% at 85% 20%,rgba(42,79,196,.38),rgba(42,79,196,0) 70%),radial-gradient(50% 35% at 10% 62%,rgba(42,79,196,.22),rgba(42,79,196,0) 70%)}
.helix{position:absolute;left:-210px;top:300px;width:640px;opacity:.9;-webkit-mask-image:linear-gradient(90deg,#000 40%,transparent 95%)}
.wall{position:absolute;left:300px;top:-330px;display:flex;gap:22px;transform:rotate(-13deg);transform-origin:0 0;
 -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 30%)}
.col{display:flex;flex-direction:column;gap:22px}
.card{width:205px;aspect-ratio:400/711;border-radius:22px;overflow:hidden;box-shadow:0 0 0 1px rgba(201,212,245,.14),0 34px 60px -26px rgba(0,0,0,.8)}
.card img{width:100%;height:100%;object-fit:cover;display:block}
.fade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,10,28,0) 50%,rgba(7,13,36,.96) 76%,#060b1f 100%)}
.txt{position:absolute;left:72px;top:96px;width:450px}
.k{font:500 15px/1 'IBM Plex Mono',monospace;letter-spacing:.12em;text-transform:uppercase;color:#b9c8ff}
.wm{display:block;width:330px;margin-top:34px}
h1{margin-top:32px;font:500 54px/1.06 'Inter Tight';letter-spacing:-.02em}
h1 em{font:400 62px/1 'Instrument Serif',serif;font-style:italic;letter-spacing:0;white-space:nowrap}
.sub{margin-top:24px;font:400 19px/1.5 'Inter Tight';color:rgba(228,233,247,.74);max-width:23em}
.desk{position:absolute;left:72px;top:790px;width:690px;border-radius:14px;overflow:hidden;box-shadow:0 0 0 1px rgba(201,212,245,.18),0 40px 80px -30px rgba(0,0,0,.9)}
.desk img,.ph img{display:block;width:100%}
.ph{position:absolute;left:700px;top:735px;width:230px;border-radius:32px;overflow:hidden;outline:7px solid #050a1c;box-shadow:0 0 0 8px rgba(201,212,245,.2),0 40px 80px -25px rgba(0,0,0,.9)}
.foot{position:absolute;left:72px;right:72px;bottom:58px;display:flex;align-items:center;gap:14px}
.pill{background:#fff;padding:11px 15px;border-radius:40px}
.foot span{font:500 18px/1 'Inter Tight';color:#fff}
.foot span b{font-weight:500;color:rgba(228,233,247,.6)}
.foot i{margin-left:auto;font:500 14px/1 'IBM Plex Mono',monospace;letter-spacing:.12em;text-transform:uppercase;font-style:normal;color:rgba(228,233,247,.6)}
</style></head><body>
<div class="glow"></div><img class="helix" src="file://${R}/assets/c3p/ryder/helix-dark-1120.webp"><div class="wall">${cols}</div>
<div class="fade"></div>
<div class="txt"><div class="k">New launch</div>
<img class="wm" src="data:image/svg+xml;base64,${Buffer.from(fs.readFileSync(R + '/static/preview/lamenee-img/wordmark.svg','utf8').replace(/#0b0b0b/g,'#ffffff')).toString('base64')}">
<h1>Their videos, now with a website <em>to match.</em></h1>
<div class="rule"></div>
<p class="sub">Seven pages built around their real videos: street interviews, podcasts, UGC and more.</p></div>
<div class="desk"><img src="file://${here}/lamenee-shot-desktop.png"></div>
<div class="ph"><img src="file://${here}/lamenee-shot-phone.png"></div>
<div class="foot"><div class="pill"><svg viewBox="0 0 600 335" style="width:40px;display:block"><path d="${LP}" fill="#0a1433"/></svg></div><span>Built and designed by Ryder Ziman <b>· Ziman Sites</b></span><i>lamenee.com</i></div>
</body></html>`;
fs.writeFileSync(here + '/lamenee-linkedin-post.html', html);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await p.goto('file://' + here + '/lamenee-linkedin-post.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(1000);
  await p.screenshot({ path: here + '/lamenee-linkedin-post.png' }); await b.close(); })();
