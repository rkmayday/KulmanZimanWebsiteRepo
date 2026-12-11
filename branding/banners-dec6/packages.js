// Whop product banners, one per package, 1600x900 (@2 = 3200x1800), browser style.
// node branding/banners-dec6/packages.js
// Dec 11: restyled to match icon B (branding/banners-dec10/icon-b.png): the /concept grey, the real hero DNA, the navy
// pill with a white ZS, navy type. Ryder: "make all three linkedin banners, all three whop banners, all whop packages,
// to match this logo"
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..');
// sharp sources (Ryder Dec 11: "everything looks blurry on whop and linkedin"): 2880 px captures in branding/hd-shots,
// else the 2400 px demo shots; never the small 960 px ones
const uri = f => { const k = f.replace(/-960$/, ''), a = path.join(R, 'branding/hd-shots', k + '.jpg'), b = path.join(R, 'assets/u2/demos', k + '-d1-2400.webp');
  if (fs.existsSync(a)) return 'data:image/jpeg;base64,' + fs.readFileSync(a).toString('base64');
  if (fs.existsSync(b)) return 'data:image/webp;base64,' + fs.readFileSync(b).toString('base64');
  throw new Error('no HD shot for ' + k); };
const LP = fs.readFileSync(path.join(R, 'assets/kz-logo.svg'), 'utf8').match(/d="([^"]+)"/)[1];
const zs = (h, c) => `<svg viewBox="0 0 600 335" style="height:${h}px;width:auto;display:block"><path d="${LP}" fill="${c}"/></svg>`;
const pill = h => `<span class="zpill" style="padding:${h * .52}px ${h * .68}px;border-radius:${h * 2}px">${zs(h, '#fff')}</span>`;
// each package can have its own view of the DNA (Ryder Dec 11: "the premium and care package but with individual
// backgrounds. the they should each have their own view or angle of the dna"), captured from the live hero/rise acts
const png = f => 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, f)).toString('base64');
const DNA = 'data:image/png;base64,' + fs.readFileSync(path.join(R, 'branding/banners-dec10/helix-hd.png')).toString('base64');

const P = [
  { slug: 'starter', dna: { img: 'dna-starter.png', css: 'right:-180px;top:auto;bottom:-420px;width:1350px;height:1350px' }, n: '01', name: 'Starter', pages: '1 page', price: 284, line: 'One page that introduces your business and gets people in touch.',
    tabs: ['Home'], shots: ['aurel'] },
  { slug: 'professional', dna: { img: 'dna-professional.png', css: 'right:-170px;top:-500px;width:1250px;height:1250px;transform:rotate(-8deg)' }, n: '02', name: 'Professional', pages: '2–3 pages', price: 568, best: true, line: 'A home page, your services and a contact or booking page.',
    tabs: ['Home', 'Services', 'Contact'], shots: ['dew-theory', 'still', 'grain'] },
  { slug: 'premium', dna: { img: 'dna-premium.png', css: 'right:-40px;top:-170px;width:1150px;height:1150px;transform:rotate(-16deg)' }, n: '03', name: 'Premium', pages: '4–7 pages', price: 994, line: 'A full business site: services, about, gallery, pricing and more.',
    tabs: ['Home', 'Services', 'About', 'Gallery', 'Pricing', 'Contact', 'FAQ'], shots: ['solstice', 'casa-lumen', 'meridian', 'halden', 'ostra', 'ember-roast', 'joule'] },
  { slug: 'care-plan', dna: { img: 'dna-care-plan.png', css: 'right:-330px;top:-380px;width:1400px;height:1400px' }, n: 'Add-on', name: 'Care Plan', pages: 'Monthly', tag: 'Optional add-on', price: 48, per: 'per month<br>cancel anytime', line: 'One change request every month, so your site never goes stale.',
    tabs: ['Home'], shots: ['ember-roast'], req: true },
];
const REQ = `<div class="req"><div class="rq-h"><span class="rq-dot"></span>Change request<span class="rq-m">DEC</span></div>
  <ul><li>Update holiday hours</li><li>Swap the menu photo</li><li>New latte price: $5.25</li></ul>
  <div class="rq-ok"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 8.5l3.2 3L13 4.5" stroke="#f4f3ef" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>Done</div></div>`;

// cards fanned on the right; the last one is in front
function cards(shots) {
  const n = shots.length, W = n === 1 ? 640 : n === 3 ? 540 : 440;
  return shots.map((s, i) => {
    const t = n === 1 ? 0 : i / (n - 1) - .5;              // -0.5 .. 0.5
    const x = 445 + t * (n === 3 ? 330 : 460) - W / 2, y = 130 + Math.abs(t) * 60;
    const r = t * (n === 3 ? 10 : 16);
    return `<div class="card" style="width:${W}px;left:${x}px;top:${y}px;transform:rotate(${r}deg);z-index:${i}"><img src="${uri(fs.existsSync(path.join(R,'assets/shots',s+'-960.jpg')) ? s + '-960' : s)}"></div>`;
  }).join('');
}

const page = p => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800;900&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}
body{width:1600px;height:900px;overflow:hidden;position:relative;font-family:'Inter Tight',sans-serif;color:#0a1433;background:#ddddde}
.dna{position:absolute;right:-260px;top:-230px;width:1300px;height:1300px;background:url(${DNA}) center/cover;-webkit-mask-image:radial-gradient(closest-side,#000 70%,transparent)}
.zpill{display:inline-block;background:#0a1433;box-shadow:0 8px 18px rgba(10,20,51,.28)}
.copy{position:absolute;left:84px;top:96px;width:560px}
.brand{display:flex;align-items:center;gap:16px;font-family:'IBM Plex Mono';font-size:17px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:rgba(18,35,90,.76)}
.brand i{width:1px;height:18px;background:rgba(10,20,51,.25)}
.name{font-weight:900;font-size:${p.name.length > 9 ? 98 : 132}px;letter-spacing:-.05em;line-height:.9;margin-top:54px}
.pages{display:inline-flex;align-items:center;gap:10px;margin-top:26px;padding:10px 18px;border-radius:30px;background:#0a1433;color:#fff;
 font-family:'IBM Plex Mono';font-size:17px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.best{margin-left:10px;background:transparent;color:#1d3a8f;box-shadow:inset 0 0 0 2px #1d3a8f}
.line{font-size:27px;line-height:1.35;color:rgba(18,35,90,.8);font-weight:500;margin-top:30px;max-width:470px}
.price{position:absolute;left:84px;bottom:92px;display:flex;align-items:baseline;gap:16px}
.price b{font-weight:900;font-size:104px;letter-spacing:-.05em;line-height:1}
.price b sup{font-size:.45em;vertical-align:.95em;margin-right:4px;color:#1d3a8f}
.price span{font-family:'IBM Plex Mono';font-size:18px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:rgba(18,35,90,.7);line-height:1.5}
.win{position:absolute;left:690px;top:110px;width:1000px;height:860px;transform:rotate(-2deg);transform-origin:left center;
 border-radius:26px 0 0 0;background:#06070a;box-shadow:-40px 50px 80px rgba(10,20,51,.35),-8px 14px 24px rgba(10,20,51,.25)}
.chrome{height:62px;position:relative;border-radius:26px 0 0 0;background:linear-gradient(#15171c,#07080b)}
.dots{position:absolute;left:28px;top:24px;display:flex;gap:10px}.dots i{width:15px;height:15px;border-radius:50%;display:block}
.tabs{position:absolute;left:120px;bottom:0;display:flex;gap:4px}
.tab{height:46px;padding:0 20px;border-radius:12px 12px 0 0;display:flex;align-items:center;gap:10px;color:#9a9ea8;font-size:${p.tabs.length > 4 ? 16 : 19}px;font-weight:600;white-space:nowrap}
.tab.on{background:#121e45;color:#fff}
.body{position:absolute;top:62px;left:0;right:0;bottom:0;background:linear-gradient(180deg,#121e45 0%,#0a1433 50%,#070e26 100%);overflow:hidden}
.body::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:36px 36px}
.addr{position:absolute;left:36px;top:26px;height:58px;padding:0 26px;border-radius:29px;background:#f4f3ef;display:flex;align-items:center;gap:14px;font-size:24px;font-weight:800;letter-spacing:-.02em;box-shadow:0 14px 30px rgba(0,0,0,.35);z-index:20}
.addr span{color:#1d3a8f}
.addr .c{width:4px;height:28px;background:#1d3a8f;border-radius:2px;margin-left:-10px}
.art{position:absolute;left:660px;top:110px;width:900px;height:760px}
.stage{position:absolute;left:0;top:60px;right:0;bottom:0}
.card{position:absolute;border-radius:12px;overflow:hidden;background:#15171c;box-shadow:0 30px 60px rgba(10,20,51,.32),0 8px 18px rgba(10,20,51,.18),0 0 0 1px rgba(10,20,51,.08)}
.card{aspect-ratio:16/10}
.card img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}   /* the whole shot, nav included (Ryder Dec 11) */
.req{position:absolute;left:500px;top:110px;width:330px;z-index:30;border-radius:18px;background:#f4f3ef;padding:20px 22px 18px;transform:rotate(3deg);
 box-shadow:0 30px 60px rgba(0,0,0,.5)}
.rq-h{display:flex;align-items:center;gap:10px;font-weight:800;font-size:20px;letter-spacing:-.01em}
.rq-dot{width:10px;height:10px;border-radius:50%;background:#1d3a8f}
.rq-m{margin-left:auto;font-family:'IBM Plex Mono';font-size:13px;font-weight:600;letter-spacing:.12em;color:#6b6e76}
.req ul{list-style:none;padding:0;margin:14px 0 16px;border-top:1px solid #dcd9d0}
.req li{font-size:18px;font-weight:600;color:#2a2d34;padding:10px 0 10px 26px;border-bottom:1px solid #dcd9d0;position:relative}
.req li::before{content:'';position:absolute;left:2px;top:15px;width:12px;height:12px;border-radius:4px;background:#1d3a8f}
.rq-ok{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 16px;border-radius:19px;background:#1d3a8f;color:#f4f3ef;font-family:'IBM Plex Mono';font-size:14px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.grain{position:absolute;inset:0;pointer-events:none;opacity:.12;mix-blend-mode:multiply;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/></filter><rect width='180' height='180' filter='url(%23n)'/></svg>")}
</style></head><body>
<div class="dna"${p.dna ? ` style="background-image:url(${png(p.dna.img)});${p.dna.css}"` : ''}></div>
<div class="copy">
  <div class="brand">${pill(18)}<i></i>${p.req ? p.n : 'Package ' + p.n}</div>
  <div class="name">${p.name}</div>
  <div><span class="pages">${p.pages}</span>${p.best ? '<span class="pages best">Most popular</span>' : ''}${p.tag ? `<span class="pages best">${p.tag}</span>` : ''}</div>
  <p class="line">${p.line}</p>
</div>
<div class="price"><b><sup>$</sup>${p.price}</b><span>${p.per || 'paid once<br>no required monthly fees'}</span></div>
<!-- no browser window (Ryder Dec 11: "the product images shouldnt have the brownser design"): the demos sit right on the grey -->
<div class="art"><div class="stage">${cards(p.shots)}</div>${p.req ? REQ : ''}</div>
<div class="grain"></div>
</body></html>`;

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2.4 });   // 3840 x 2160 (4K)
  for (const p of P) {
    await pg.setContent(page(p)); await pg.waitForLoadState('networkidle'); await pg.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {})))); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
    await pg.screenshot({ path: path.join(__dirname, `whop-package-${p.slug}.png`) });
  }
  await b.close(); console.log('ok');
})();
