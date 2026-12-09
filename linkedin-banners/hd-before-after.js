// LinkedIn post image for the HD Development launch, BEFORE (old Wix site) and AFTER (ours), Sports Culture post layout: 1080x1350 (4:5, the tallest the feed shows), rendered at 2x.
// Screenshots of the live site: hd-launch-desktop.png (1440x900 @2x) and hd-launch-phone.png (390x844 @3x), from dist-mono/preview/hd.html.
// node linkedin-banners/hd-launch.js.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const D = __dirname, R = path.join(D, '../assets/');
const b64 = f => fs.readFileSync(f).toString('base64');
const W = 1080, H = 1350, Y = '#9fd5c4';
const base = fs.readFileSync(path.join(D, 'make.js'), 'utf8').match(/const base = `([\s\S]*?)`;/)[1]
  .replace('html,body{width:1584px;height:396px;overflow:hidden}', `html,body{width:${W}px;height:${H}px;overflow:hidden}`);
const html = base + `<style>
body{background:radial-gradient(70% 45% at 50% 52%,rgba(159,213,196,.16),transparent 70%),radial-gradient(ellipse 90% 70% at 50% 50%,#12304a 0%,#0b2033 60%,#06121d 100%);color:#fff}
.grid{-webkit-mask-image:radial-gradient(60% 50% at 50% 52%,#000 20%,transparent);mask-image:radial-gradient(60% 50% at 50% 52%,#000 20%,transparent)}
.top{position:absolute;left:80px;right:80px;top:84px}
.tag{display:inline-flex;align-items:center;gap:12px;font:500 15px/1 "IBM Plex Mono",monospace;letter-spacing:.24em;text-transform:uppercase;color:${Y}}
.tag i{width:9px;height:9px;border-radius:50%;background:${Y};box-shadow:0 0 0 6px rgba(159,213,196,.18)}
h1{font-size:92px;line-height:.95;margin-top:26px}
h1 em{opacity:1;color:rgba(159,213,196,.7)}
.win{position:absolute;left:80px;top:420px;width:820px;height:535px;border-radius:16px;overflow:hidden;background:#111;box-shadow:0 0 0 1px rgba(255,255,255,.16),0 50px 100px -30px rgba(0,0,0,.95),0 0 120px -20px rgba(159,213,196,.28)}
.win .bar{height:34px;background:#1b1b1b;gap:8px;padding-left:16px}.win .bar i{width:11px;height:11px}
.win .addr{margin-left:auto;margin-right:auto;transform:translateX(-30px);font:500 13px Manrope;color:rgba(255,255,255,.55);background:#262626;border-radius:6px;padding:5px 60px}
.win img{display:block;width:100%;height:calc(100% - 34px);object-fit:cover;object-position:top}
.x-phone{position:absolute;left:770px;top:560px;width:240px;height:500px;border-radius:40px;background:#0d0d0d;padding:10px;box-shadow:0 0 0 2px rgba(255,255,255,.22),0 50px 100px -30px rgba(0,0,0,.95)}
.x-phone img{display:block;width:100%;height:100%;border-radius:31px;object-fit:cover;object-position:center top}
.foot{position:absolute;left:80px;right:80px;bottom:80px;display:flex;align-items:flex-end;justify-content:space-between;border-top:1px solid rgba(255,255,255,.12);padding-top:34px}
.foot .by{display:grid;gap:14px}
.foot .lbl{font:500 13px/1 "IBM Plex Mono",monospace;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.5)}
.foot .site{font:600 22px Manrope;color:#fff;text-align:right;display:grid;gap:14px}
.win{overflow:visible}
.win .bar{border-radius:16px 16px 0 0}.win img{border-radius:0 0 16px 16px}
.before{left:80px;top:340px;width:600px;height:381px;filter:saturate(.75);box-shadow:0 0 0 1px rgba(255,255,255,.16),0 40px 80px -30px rgba(0,0,0,.9)}
.after{left:260px;top:615px;width:740px;height:491px}
.lab{position:absolute;top:-16px;right:18px;z-index:3;font:600 15px/1 "IBM Plex Mono",monospace;letter-spacing:.2em;text-transform:uppercase;padding:9px 14px;border-radius:30px;background:#2a3b4a;color:#c9d4dc;box-shadow:0 6px 18px rgba(0,0,0,.4)}
.lab.on{background:${Y};color:#06121d}
</style>
<body><div class="grid"></div>
  <div class="top">
    <span class="tag"><i></i>Website redesign</span>
    <h1>HD Development<br><em>before &amp; after.</em></h1>
  </div>
  <div class="win before"><span class="lab">Before</span><div class="bar"><i></i><i></i><i></i><span class="addr">develophd.com</span></div><img src="data:image/png;base64,${b64(path.join(D, 'hd-before.png'))}"></div>
  <div class="win after"><span class="lab on">After</span><div class="bar"><i></i><i></i><i></i><span class="addr">develophd.com</span></div><img src="data:image/png;base64,${b64(path.join(D, 'hd-after.png'))}"></div>
  <div class="foot">
    <div class="by"><span class="lbl">Designed &amp; built by</span><img class="wm" src="data:image/png;base64,${b64(R + 'wordmark.png')}" style="height:30px;width:auto;filter:brightness(0) invert(1)"></div>
    <div class="site"><span class="lbl">From scratch · No templates</span>zimansites.com</div>
  </div>
</body>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(D, 'hd-development-before-after-post.png') }); await b.close();
})();
