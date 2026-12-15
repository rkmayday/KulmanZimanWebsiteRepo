// LAMENEE launch post image for LinkedIn (1080x1350 at 2x)
const { chromium } = require('playwright'); const fs = require('fs');
const R = '/home/user/kulmanzimanwebsiterepo', here = __dirname;
const LP = fs.readFileSync(R + '/assets/kz-logo.svg', 'utf8').match(/d="([^"]+)"/)[1];
const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@1&family=Inter+Tight:wght@400;500;600&display=swap" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;background:#ddddde;font-family:'Inter Tight',sans-serif;color:#0a1433;position:relative}
.dna{position:absolute;width:1300px;height:1300px;right:-520px;top:-260px;background:url(file://${R}/branding/banners-dec10/helix-hd.png) center/cover;opacity:.9;
 -webkit-mask-image:radial-gradient(closest-side,#000 40%,transparent)}
.top{position:absolute;left:80px;top:84px;right:80px}
.lab{font:500 15px/1 'IBM Plex Mono',monospace;letter-spacing:.12em;text-transform:uppercase;color:#2a4fc4}
h1{margin-top:26px;font:500 74px/1.02 'Inter Tight';letter-spacing:-.02em}
h1 em{font:400 84px/1 'Instrument Serif',serif;font-style:italic;letter-spacing:0}
.sub{margin-top:22px;font:400 25px/1.35 'Inter Tight';color:rgba(10,20,51,.72);max-width:38ch}
.desk{position:absolute;left:80px;top:440px;width:820px;border-radius:18px;overflow:hidden;box-shadow:0 0 0 1px rgba(10,20,51,.1),0 50px 90px -40px rgba(10,20,51,.55)}
.desk img,.ph img{display:block;width:100%}
.ph{position:absolute;right:80px;top:580px;width:250px;border-radius:34px;overflow:hidden;outline:7px solid #0a1433;box-shadow:0 50px 80px -30px rgba(10,20,51,.6)}
.q{position:absolute;left:80px;right:380px;top:1010px;font:400 25px/1.4 'Inter Tight'}
.q b{display:block;margin-top:14px;font:500 14px/1 'IBM Plex Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:rgba(10,20,51,.6)}
.foot{position:absolute;left:80px;right:80px;bottom:72px;display:flex;align-items:center;gap:18px}
.pill{background:#0a1433;padding:16px 21px;border-radius:60px}
.foot span{font:500 24px/1 'Inter Tight'}
.foot i{margin-left:auto;font:500 15px/1 'IBM Plex Mono',monospace;letter-spacing:.1em;color:rgba(10,20,51,.6);font-style:normal}
</style></head><body>
<div class="dna"></div>
<div class="top"><div class="lab">Now live · lamenee.com</div>
<h1>A new website for <em>LAMENEE.</em></h1>
<p class="sub">Seven pages, designed and hand-built for a content, production and talent agency.</p></div>
<div class="desk"><img src="file://${here}/desk.png"></div>
<div class="ph"><img src="file://${here}/phone.png"></div>
<p class="q">“Super modern website, incredibly easy to work with, and an impressive turnaround time.”<b>Brandon Goldberg, LAMENEE</b></p>
<div class="foot"><div class="pill"><svg viewBox="0 0 600 335" style="width:56px;display:block"><path d="${LP}" fill="#fff"/></svg></div><span>Ziman Sites</span><i>ZIMANSITES.COM</i></div>
</body></html>`;
fs.writeFileSync(here + '/post.html', html);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await p.goto('file://' + here + '/post.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  await p.screenshot({ path: here + '/lamenee-linkedin.png' }); await b.close(); })();
