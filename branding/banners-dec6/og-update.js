// Link preview picture (og:image) for /update, 1200x630 @2x; same browser style as the Whop store banner, same browser style as the LinkedIn company banner.
// node branding/banners-dec6/whop2.js          (Ziman Sites store)
// node branding/banners-dec6/whop2.js charlie  (Charlie Lambrou, same rows as his LinkedIn banner)
const CHARLIE = false;
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..');
const uri = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(R, f)).toString('base64');
const S = { au: uri('assets/shots/aurel.jpg'), jo: uri('assets/shots/joule.jpg'), gr: uri('assets/shots/grain.jpg') };
const LP = fs.readFileSync(path.join(R, 'assets/kz-logo.svg'), 'utf8').match(/d="([^"]+)"/)[1];
const zs = (h, c) => `<svg viewBox="0 0 600 335" style="height:${h}px;width:auto;display:block"><path d="${LP}" fill="${c}"/></svg>`;
const fav = (src, pos = 'center') => `<span class="fav" style="background-image:url(${src});background-position:${pos}"></span>`;
const row = (icon, a, b) => `<div class="row">${icon}<span class="a">${a}</span><span class="b">${b}</span></div>`;
const glass = `<svg width="20" height="20" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="6" stroke="#5a5e68" stroke-width="2" fill="none"/><path d="M13 13l5 5" stroke="#5a5e68" stroke-width="2" stroke-linecap="round"/></svg>`;
const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800;900&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;font-family:'Inter Tight',sans-serif;color:#050608;
 background:radial-gradient(120% 140% at 85% 0%,#f7f5ef 0%,#e9e6dc 60%,#dedad0 100%)}
.ghost{position:absolute;left:-60px;top:-40px;opacity:.07}
.win{position:absolute;left:70px;top:70px;width:1260px;height:700px;transform:rotate(-2deg);transform-origin:left center;
 border-radius:26px 0 0 0;background:#06070a;box-shadow:-40px 50px 80px rgba(10,14,30,.35),-8px 14px 24px rgba(10,14,30,.25)}
.chrome{height:62px;position:relative;border-radius:26px 0 0 0;background:linear-gradient(#15171c,#07080b)}
.dots{position:absolute;left:28px;top:24px;display:flex;gap:10px}.dots i{width:15px;height:15px;border-radius:50%;display:block}
.tabs{position:absolute;left:124px;bottom:0;display:flex;gap:6px;align-items:flex-end}
.tab{height:46px;padding:0 22px 0 14px;display:flex;align-items:center;gap:12px;color:#9a9eaa;font-weight:600;font-size:19px;border-radius:13px 13px 0 0;position:relative}
.tab+.tab:not(.on)::before{content:'';position:absolute;left:-3px;top:14px;height:18px;width:1px;background:#2c2f36}
.tab.on{background:#0b1a4a;color:#f4f3ef;height:52px;padding-left:18px}
.fav{width:24px;height:24px;border-radius:6px;background-size:cover;display:block;box-shadow:0 0 0 1px rgba(255,255,255,.12)}
.body{position:absolute;top:62px;left:0;right:0;bottom:0;background:linear-gradient(180deg,#0e2160 0%,#0b1a4a 45%,#081335 100%);overflow:hidden}
.body::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:36px 36px;mask-image:linear-gradient(90deg,#000,transparent 75%)}
.search{position:absolute;left:40px;top:40px;width:640px;border-radius:30px;background:#f4f3ef;box-shadow:0 18px 40px rgba(0,0,0,.4);overflow:hidden}
.url{height:100px;display:flex;align-items:center;padding:0 38px;gap:22px}
.t{font-weight:900;font-size:62px;letter-spacing:-.045em}
.t span{color:#1d3a8f}
.caret{width:5px;height:60px;background:#1d3a8f;margin-left:-14px;border-radius:2px}
.drop{border-top:1px solid #dcd9d0;padding:10px 0 14px}
.row{display:flex;align-items:center;gap:18px;padding:12px 40px;font-size:21px}
.row .a{font-weight:700}
.row .b{color:#6b6e76;font-weight:500}
.row.hi{background:#e6e3da}
.go{position:absolute;left:40px;top:388px;height:100px;padding:0 36px 0 30px;border-radius:50px;background:#1d3a8f;color:#f4f3ef;display:flex;align-items:center;gap:16px;
 font-family:'IBM Plex Mono';font-size:18px;letter-spacing:.12em;font-weight:600;text-transform:uppercase;white-space:nowrap;box-shadow:0 16px 34px rgba(0,0,0,.4)}
.peek{position:absolute;width:300px;border-radius:14px;overflow:hidden;background:#15171c;transform:rotate(3deg);
 box-shadow:0 30px 60px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.12);z-index:5}
.peek img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top}
.peek div{padding:10px 14px;font-size:16px;color:#c9ccd4;font-weight:600;display:flex;justify-content:space-between}
.peek div span{font-family:'IBM Plex Mono';font-size:12px;color:#7c808b;letter-spacing:.08em}
.grain{position:absolute;inset:0;pointer-events:none;opacity:.12;mix-blend-mode:multiply;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/></filter><rect width='180' height='180' filter='url(%23n)'/></svg>")}
</style></head><body>
<div class="ghost">${zs(600, '#0b1a4a')}</div>
<div class="win">
  <div class="chrome">
    <div class="dots"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i></div>
    <div class="tabs">
      <div class="tab on"><span style="display:block;width:24px">${zs(13, '#f4f3ef')}</span>Ziman Sites</div>
      <div class="tab">${fav(S.jo, '60% 50%')}Joule</div>
      <div class="tab">${fav(S.gr, '50% 40%')}GRAIN</div>
      <div class="tab" style="background:#1c1f26;color:#e6e8ee">${fav(S.au)}Aurel</div>
    </div>
  </div>
  <div class="body">
    <div class="search">
      <div class="url"><svg width="22" height="26" viewBox="0 0 16 18"><rect x="1" y="8" width="14" height="9" rx="2" fill="#050608"/><path d="M4 8V5.5a4 4 0 0 1 8 0V8" stroke="#050608" stroke-width="2" fill="none"/></svg>
        <span class="t">zimansites<span>.com</span></span><span class="caret"></span></div>
      <div class="drop">
        ${CHARLIE ? `<div class="row hi">${glass}<span class="a">zimansites.com</span><span class="b">Custom websites, built to order</span></div>
        ${row(glass, 'zimansites.com/charlielambrou', 'Charlie Lambrou, Client Relations')}` : `${row(glass, 'zimansites.com', 'Custom websites, built to order')}
        <div class="row hi">${glass}<span class="a">zimansites.com/pricing</span><span class="b">From $284. Pay once.</span></div>
        ${row(glass, 'zimansites.com/portfolio', 'See the work first')}`}
      </div>
    </div>
    <div class="go"><svg width="20" height="20" viewBox="0 0 16 16"><path d="M2 8h11M9 4l4 4-4 4" stroke="#f4f3ef" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>No templates</div>
  </div>
</div>
<div class="peek" style="left:772px;top:398px;width:196px;transform:rotate(-3deg)"><img src="${S.jo}"><div>Joule<span>DEMO</span></div></div>
<div class="peek" style="left:984px;top:404px;width:196px;transform:rotate(3deg)"><img src="${S.gr}"><div>GRAIN<span>DEMO</span></div></div>
<div class="peek" style="left:800px;top:140px;width:330px"><img src="${S.au}"><div>Aurel<span>DEMO</span></div></div>
<div class="grain"></div>
</body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
  await p.setContent(html); await p.waitForLoadState('networkidle'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.evaluate(() => { const ts = [...document.querySelectorAll('.tab')], t = ts.pop(), k = [...document.querySelectorAll('.peek')].pop(); if (!t || !k) return; // widen the middle tabs so the last tab sits over the preview card
    const extra = k.getBoundingClientRect().left - t.getBoundingClientRect().left, mid = ts.slice(1); if (extra > 0) mid.forEach(m => { m.style.flex = 'none'; m.style.width = (m.getBoundingClientRect().width + extra / mid.length) + 'px'; }); });
  await p.screenshot({ path: path.join(__dirname, 'og-update.png') }); await b.close(); console.log('ok');
})();
