// Whop ad creatives (Dec 17): brand grey, real hero DNA, navy ZS pill, three demos, price, address.
// Run: node marketing/ads/make.js  -> ad-4x5.jpg (1080x1350), ad-1x1.jpg (1080x1080), ad-9x16.jpg (1080x1920), at 2x
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..');
const LP = fs.readFileSync(R + '/assets/kz-logo.svg', 'utf8').match(/d="([^"]+)"/)[1];
const shot = n => 'file://' + R + '/assets/shots/' + n + '.jpg';
const F = { '4x5': [1080, 1350], '1x1': [1080, 1080], '9x16': [1080, 1920] };
function html(k) {
  const [w, h] = F[k], sq = k === '1x1', tall = k === '9x16';
  const cw = sq ? 560 : tall ? 760 : 640, ch = cw * .625;
  const top = tall ? 330 : sq ? 92 : 120, deck = tall ? 860 : sq ? 470 : 600;
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@1&family=Inter+Tight:wght@400;500;600&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}
body{width:${w}px;height:${h}px;overflow:hidden;background:#ddddde;font-family:'Inter Tight',sans-serif;color:#0a1433;position:relative}
.dna{position:absolute;width:${h}px;height:${h}px;top:0;background:url(file://${R}/branding/banners-dec10/helix-hd.png) center/cover;opacity:.28}
.d1{left:${-h * .42}px;-webkit-mask-image:linear-gradient(90deg,#000 40%,transparent 95%)}
.d2{right:${-h * .42}px;transform:scaleX(-1);-webkit-mask-image:linear-gradient(90deg,#000 40%,transparent 95%)}
.head{position:absolute;left:0;right:0;top:${top}px;text-align:center}
.pill{display:inline-block;background:#0a1433;padding:16px 22px;border-radius:60px;box-shadow:0 14px 34px rgba(10,20,51,.28)}
.pill svg{width:66px;display:block}
h1{margin-top:34px;font-weight:400;font-size:${sq ? 82 : tall ? 100 : 92}px;letter-spacing:-.03em;line-height:1}
h1 em{display:block;font-family:'Instrument Serif',serif;font-style:italic;font-size:${sq ? 96 : tall ? 118 : 108}px;letter-spacing:-.01em;margin-top:4px}
.deck{position:absolute;left:50%;top:${deck}px;width:0;height:${ch}px}
.c{position:absolute;width:${cw}px;height:${ch}px;left:${-cw / 2}px;top:0;border-radius:18px;background-size:cover;background-position:top center;box-shadow:0 30px 60px -18px rgba(10,20,51,.45),0 6px 16px rgba(10,20,51,.12)}
.c1{transform:translateX(-${cw * .36}px) rotate(-7deg) scale(.86)}
.c3{transform:translateX(${cw * .36}px) rotate(7deg) scale(.86)}
.c2{z-index:2}
.foot{position:absolute;left:0;right:0;bottom:${tall ? 300 : sq ? 70 : 96}px;text-align:center}
.tag{font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:22px;letter-spacing:.12em;text-transform:uppercase;color:rgba(18,35,90,.75)}
.tag b{font-weight:500;color:#0a1433}
.cta{display:inline-flex;align-items:center;gap:14px;margin-top:22px;background:#0a1433;color:#fff;font-weight:500;font-size:30px;padding:20px 34px;border-radius:60px;box-shadow:0 14px 34px rgba(10,20,51,.28)}
.cta svg{width:24px}
</style></head><body>
<div class="dna d1"></div><div class="dna d2"></div>
<div class="head"><span class="pill"><svg viewBox="-12 -12 624 359"><path d="${LP}" fill="#fff"/></svg></span>
<h1>Custom websites, <em>built to order.</em></h1></div>
<div class="deck"><div class="c c1" style="background-image:url(${shot('ember-roast')})"></div><div class="c c3" style="background-image:url(${shot('dew-theory')})"></div><div class="c c2" style="background-image:url(${shot('joule')})"></div></div>
<div class="foot"><p class="tag"><b>From $284</b> &nbsp;·&nbsp; Paid once &nbsp;·&nbsp; Hand-built</p>
<span class="cta">zimansites.com <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
</body></html>`;
}
(async () => {
  const b = await chromium.launch();
  for (const k of Object.keys(F)) {
    const [w, h] = F[k]; const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    const tmp = path.join(__dirname, '.tmp-' + k + '.html'); fs.writeFileSync(tmp, html(k)); await p.goto('file://' + tmp, { waitUntil: 'networkidle' }); fs.unlinkSync(tmp); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, 'ad-' + k + '.jpg'), type: 'jpeg', quality: 92 }); await p.close();
  }
  await b.close();
})();
