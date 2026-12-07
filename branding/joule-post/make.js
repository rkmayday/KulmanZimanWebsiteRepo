// LinkedIn post graphic for the Joule demo, 1080x1350 (4:5) @2x. node branding/joule-post/make.js
// Screens: node branding/joule-post/capture.js (serve dist-mono on :8765 first), then pass that folder as argv[2].
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..');
const SH = process.argv[2] || '/tmp/claude-0/s/041127703743/scratchpad/jg/';
const img = f => 'data:image/png;base64,' + fs.readFileSync(path.join(SH, f + '.png')).toString('base64');
const LP = fs.readFileSync(path.join(R, 'assets/kz-logo.svg'), 'utf8').match(/d="([^"]+)"/)[1];
const zs = (h, c) => `<svg viewBox="0 0 600 335" style="height:${h}px;width:auto;display:block"><path d="${LP}" fill="${c}"/></svg>`;
const card = (src, label, n, style) => `<div class="card" style="${style}"><div class="bar"><i></i><i></i><i></i></div><img src="${img(src)}"><div class="lab"><b>${n}</b>${label}</div></div>`;
const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@112..125,600..900&family=Inter+Tight:wght@500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;position:relative;color:#fff;font-family:'Inter Tight',sans-serif;
 background:radial-gradient(70% 45% at 50% 52%,rgba(255,46,138,.42),transparent 70%),radial-gradient(60% 40% at 90% 0%,rgba(255,46,138,.18),transparent 70%),#07070a}
body::before{content:'';position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.08) 1.2px,transparent 1.4px);background-size:26px 26px;-webkit-mask-image:linear-gradient(#000,transparent 40%)}
.top{position:absolute;left:64px;right:64px;top:58px;display:flex;justify-content:space-between;align-items:center;font-family:'IBM Plex Mono';font-size:17px;letter-spacing:.14em;text-transform:uppercase;color:#c9c9d2}
.top .l{display:flex;align-items:center;gap:14px}
.pill{border:1px solid rgba(255,255,255,.22);border-radius:30px;padding:9px 16px;display:flex;gap:10px;align-items:center}
.pill::before{content:'';width:9px;height:9px;border-radius:50%;background:#ff2e8a;box-shadow:0 0 12px #ff2e8a}
h1{position:absolute;left:64px;right:64px;top:118px;font-family:'Archivo';font-stretch:125%;font-weight:900;font-size:51px;line-height:1;white-space:nowrap;letter-spacing:-.02em;text-transform:uppercase}
h1 span{color:#ff2e8a}
.sub{position:absolute;left:64px;top:248px;font-size:22px;color:#bdbdc7;max-width:820px;line-height:1.35}
.card{position:absolute;border-radius:18px;overflow:hidden;background:#111116;box-shadow:0 40px 80px -20px rgba(0,0,0,.85),0 0 0 1px rgba(255,255,255,.14)}
.card .bar{height:26px;background:#16161c;display:flex;gap:7px;align-items:center;padding-left:14px}
.card .bar i{width:10px;height:10px;border-radius:50%;background:#3a3a44}
.card img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover}
.lab{position:absolute;left:14px;bottom:14px;background:rgba(8,8,12,.82);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.18);border-radius:40px;padding:9px 16px 9px 9px;font-weight:700;font-size:17px;display:flex;gap:10px;align-items:center;white-space:nowrap}
.lab b{width:26px;height:26px;border-radius:50%;background:#ff2e8a;display:grid;place-items:center;font-family:'IBM Plex Mono';font-size:13px}
.main .lab{font-size:20px;left:18px;bottom:18px}
.row{position:absolute;left:64px;right:64px;top:986px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.row .card{position:relative}
.row p{margin-top:14px;font-weight:700;font-size:18px;display:flex;gap:10px;align-items:center;line-height:1.2}
.row p b{flex:none;width:26px;height:26px;border-radius:50%;background:#ff2e8a;display:grid;place-items:center;font-family:'IBM Plex Mono';font-size:13px}
.stats{position:absolute;left:64px;right:64px;bottom:128px;display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid rgba(255,255,255,.16);padding-top:26px}
.stats div{font-family:'Archivo';font-stretch:125%;font-weight:900;font-size:48px;line-height:1;text-transform:uppercase}
.stats small{display:block;font-family:'IBM Plex Mono';font-weight:500;font-size:14px;letter-spacing:.12em;color:#a9a9b4;margin-top:10px}
.foot{position:absolute;left:64px;right:64px;bottom:46px;display:flex;border-top:1px solid rgba(255,255,255,.16);padding-top:24px;justify-content:space-between;align-items:center;font-size:20px;color:#c9c9d2}
.foot .l{display:flex;gap:16px;align-items:center;font-weight:700;color:#fff;font-size:22px}
.foot .r{font-family:'IBM Plex Mono';font-size:15px;letter-spacing:.1em;text-transform:uppercase;color:#8d8d98}
</style></head><body>
<div class="top"><div class="l">${zs(22, '#fff')}Ziman Sites</div><div class="pill">Live demo</div></div>
<h1>One drink brand.<br><span>Seven working pages.</span></h1>
<p class="sub">A full website for Joule, a concept energy drink. Every piece below actually works.</p>
<div class="card main" style="left:64px;top:330px;width:952px"><div class="bar"><i></i><i></i><i></i></div><img src="${img('hero')}"><div class="lab"><b>1</b>Real 3D cans you scroll through</div></div>
<div class="row">
 <div><div class="card sm"><div class="bar"><i></i><i></i><i></i></div><img src="${img('lab')}"></div><p><b>2</b>Flavor Lab with a live taste chart</p></div>
 <div><div class="card sm"><div class="bar"><i></i><i></i><i></i></div><img src="${img('mix')}"></div><p><b>3</b>Build your own 12-pack</p></div>
 <div><div class="card sm"><div class="bar"><i></i><i></i><i></i></div><img src="${img('club')}"></div><p><b>4</b>Member card with your name</p></div>
</div>
<div class="foot"><div class="l">zimansites.com</div><div class="r">7 pages · 6 flavors · Working cart</div></div>
</body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await p.setContent(html); await p.waitForLoadState('networkidle'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(__dirname, 'joule-linkedin-post.png') }); await b.close(); console.log('ok'); })();
