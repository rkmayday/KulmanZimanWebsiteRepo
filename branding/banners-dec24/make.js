// Dec 24 (Ryder: "letters and everything so small that its unreadable. redesign them with the same dna branding").
// Whop company, LinkedIn Ryder, LinkedIn company. Rule: the headline fills the banner and is at least 26px tall in type when
// the banner is shown 393px wide on a phone; nothing smaller than 11px there. DNA runs off the edges, never behind the words.
// LinkedIn and Whop show a shrunken copy (LinkedIn: about 1128 to 1400 wide), so: export big (LinkedIn's help page: 4200x700 for
// company pages), slightly heavier italic. No sharpening (Ryder: it looked worse).
// Run: node branding/banners-dec24/make.js && python3 branding/banners-dec24/join.py   (the words, then the DNA behind them)
// dna-master.png (6720x4752) is a fresh render of the site's 3D helix: smoother mesh (420 x 160 segments), no lens blur.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '../..');
const LP = fs.readFileSync(path.join(root, 'assets/kz-logo.svg'), 'utf8').match(/d="([^"]+)"/)[1];
// dna: [centre x, height of the picture in css px]; the strand is upright-ish and runs off the top and bottom
const B = {
  // Whop lays the round-cornered logo over the bottom left (x 26 to 280, y 370 down, of 1500x500 on his Mac): keep words out of x < 470
  'whop-company': { w: 1500, h: 500, x: 500, h1: 120, pill: 54, dsf: 4, dna: [[172, 545]] },
  'linkedin-ryder': { w: 1584, h: 396, x: 628, h1: 108, pill: 46, dsf: 7680 / 1584, dna: [[270, 430]] },
  'linkedin-company': { w: 1050, h: 175, x: 272, h1: 74, pill: 0, dsf: 4, dna: [[118, 192], [944, 192]] },
};
const html = f => `<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=Inter+Tight:wght@400;500;600&display=swap" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:${f.w}px;height:${f.h}px;overflow:hidden;position:relative;color:#0a1433;font-family:'Inter Tight',sans-serif}
.c{position:absolute;left:${f.x}px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
h1{font-weight:500;font-size:${f.h1}px;line-height:.98;letter-spacing:-.015em;white-space:nowrap}h1 em{display:block;font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;font-size:1.16em;line-height:.9;letter-spacing:0;-webkit-text-stroke:.006em #0a1433}
.p{display:flex;align-items:center;gap:.5em;margin-top:${f.pill * .52}px;background:#0a1433;color:#fff;border-radius:99px;font-weight:500;font-size:${f.pill}px;line-height:1;padding:.42em .72em .46em .66em}.p svg{height:.8em;display:block;overflow:visible}
</style><body>
<div class="c"><h1>Custom websites, <em>built to order.</em></h1>${f.pill ? `<div class="p"><svg viewBox="8 -2 584 339"><path d="${LP}" fill="#fff"/></svg>zimansites.com</div>` : ''}</div></body>`;
(async () => {
  const b = await chromium.launch();
  for (const [n, f] of Object.entries(B)) {
    const p = await b.newPage({ viewport: { width: f.w, height: f.h }, deviceScaleFactor: f.dsf });
    await p.setContent(html(f), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    const m = await p.evaluate(() => { const r = document.querySelector('.c').getBoundingClientRect(), h = document.querySelector('h1').getBoundingClientRect(), q = document.querySelector('.p')?.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(document.querySelector('h1')); return { fonts: [...document.fonts].filter(x => x.status === 'loaded').length, right: Math.round(g.getBoundingClientRect().right), top: Math.round(h.top), bottom: Math.round((q || h).bottom) } });
    await p.screenshot({ path: path.join(__dirname, 'out', n + '-text.png'), omitBackground: true }); console.log(n, f.w * f.dsf + 'x' + f.h * f.dsf, m, 'phone headline', (f.h1 * 393 / f.w).toFixed(1), 'pill', (f.pill * 393 / f.w).toFixed(1)); await p.close();
  } await b.close();
  fs.writeFileSync(path.join(__dirname, 'out/spec.json'), JSON.stringify(B));
})();
