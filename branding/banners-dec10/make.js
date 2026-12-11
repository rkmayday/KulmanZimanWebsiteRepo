// LinkedIn + Whop banners. Dec 11: restyled to match icon B (grey, the real hero DNA, navy pill with a white ZS).
// Dec 10 Ryder: "i need 3 linkedin banners, me charlie and company. then same for whop".
// Run: node branding/banners-dec10/make.js  (writes 6 PNGs at 3x next to this file)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const here = __dirname;

const people = {
  ryder: ['zimansites.com/ryderziman', 'Ryder Ziman', 'Founder &nbsp;•&nbsp; CEO'],
  charlie: ['zimansites.com/charlielambrou', 'Charlie Lambrou', 'Head of Client Relations'],
  company: ['zimansites.com', null, null],
};

// size, where the text block sits (LinkedIn's profile photo covers the bottom left of personal banners)
const formats = {
// Dec 11 (Ryder: letters got cut): one compact row (pill, then the words) in the middle band of each banner, clear of
// LinkedIn's and Whop's crops (they trim the top/bottom and sides on some screens) and of the profile photo
  linkedin: { w: 1584, h: 396, align: 'right', pad: 150, logo: 0, h1: 44, em: 50, mono: 13, row: true, pw: 74 },
  'linkedin-company': { w: 1128, h: 191, align: 'center', pad: 0, logo: 0, h1: 34, em: 39, mono: 11, row: true, pw: 54 },
  whop: { w: 1500, h: 500, align: 'center', pad: 0, logo: 0, h1: 50, em: 57, mono: 15, row: true, pw: 84 },
};

// Dec 11 restyle to match icon B, the one Ryder picked (the /concept page's grey, the real hero DNA, the navy "Get
// started" pill with a white ZS, navy text). Ryder: "make all three linkedin banners, all three whop banners, all whop
// packages, to match this logo"
const LP = fs.readFileSync(path.resolve(here, '../../assets/kz-logo.svg'), 'utf8').match(/d="([^"]+)"/)[1];
const pill = (w) => `<div class="pill" style="padding:${w * .3}px ${w * .38}px;border-radius:${w}px"><svg viewBox="0 0 600 335" style="width:${w}px;display:block"><path d="${LP}" fill="#fff"/></svg></div>`;
function html(f, who) {
  const [url, name, role] = people[who];
  const tag = name ? `<b>${name}</b> &nbsp;·&nbsp; ${role}` : `<b>From $284</b> &nbsp;·&nbsp; Paid once`;
  const left = f.align === 'right';
  const H = f.h * 1.5;   // the DNA crop, a little taller than the banner
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@1&family=Inter+Tight:wght@400;500;600&display=swap" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:${f.w}px;height:${f.h}px;overflow:hidden;background:#ddddde;font-family:'Inter Tight',sans-serif;position:relative;color:#0a1433}
/* the real hero DNA (helix-crop.jpg) at the sides, fading into the page grey */
.dna{position:absolute;top:50%;width:${H}px;height:${H}px;background:url(file://${here}/helix-crop.jpg) center/cover}
.d1{left:${left ? -H * .12 : -H * .3}px;transform:translateY(-50%);-webkit-mask-image:linear-gradient(90deg,#000 55%,transparent 100%)}
.d2{right:${-H * .3}px;transform:translateY(-50%) scaleX(-1);-webkit-mask-image:linear-gradient(90deg,#000 55%,transparent 100%)}
.c{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding-left:${left ? f.w * .24 : 0}px}
.stack{display:flex;flex-direction:column;align-items:center}
.row{display:flex;align-items:center;gap:${f.pw * .55}px}
.pill{background:#0a1433;box-shadow:0 ${f.h * .04}px ${f.h * .09}px rgba(10,20,51,.3);margin-bottom:${f.mono * 1.3}px}
.row .pill{margin:0}
h1{font-weight:400;font-size:${f.h1}px;letter-spacing:-.025em;line-height:1.04;white-space:nowrap;text-shadow:0 0 14px rgba(221,221,222,.9)}
h1 em{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;font-size:${f.em}px;letter-spacing:-.01em}
.tags{margin-top:${f.mono * 1.2}px;font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:${f.mono}px;letter-spacing:.12em;text-transform:uppercase;color:rgba(18,35,90,.72);white-space:nowrap}
.tags b{color:#0a1433;font-weight:500}
.tags u{text-decoration:none;color:#0a1433}
</style></head><body>
<div class="dna d1"></div>${left ? '' : '<div class="dna d2"></div>'}
<div class="c">${f.row ? `<div class="row">${pill(f.pw)}<div style="text-align:left">` : '<div class="stack">'}
${f.logo ? pill(f.logo) : ''}
<h1>Custom websites, <em>built to order.</em></h1>
<p class="tags"><u>${url}</u> &nbsp;·&nbsp; ${tag}</p>
${f.row ? '</div></div>' : ''}</div></div></body></html>`;
}

const jobs = [
  ['linkedin', 'ryder', 'linkedin-ryder.png'],
  ['linkedin', 'charlie', 'linkedin-charlie.png'],
  ['linkedin-company', 'company', 'linkedin-company.png'],
  ['whop', 'ryder', 'whop-ryder.png'],
  ['whop', 'charlie', 'whop-charlie.png'],
  ['whop', 'company', 'whop-company.png'],
];

(async () => {
  const b = await chromium.launch();
  const tmp = fs.mkdtempSync('/tmp/zsb-');
  for (const [fmt, who, out] of jobs) {
    const f = formats[fmt];
    const p = await b.newPage({ viewport: { width: f.w, height: f.h }, deviceScaleFactor: 3 });
    const file = path.join(tmp, out + '.html');
    fs.writeFileSync(file, html(f, who));
    await p.goto('file://' + file); await p.waitForLoadState('networkidle');
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(here, out) }); await p.close();
    console.log(out);
  }
  await b.close();
})();
