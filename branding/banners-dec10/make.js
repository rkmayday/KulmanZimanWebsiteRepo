// Dec 10 banners, matching the navy link-preview image (assets/og-zs2.jpg).
// Ryder: "make branding to match it too. dont overdo the demos with it. i need 3 linkedin banners, me charlie and
// company. then same for whop". Run: node branding/banners-dec10/make.js  (writes 6 PNGs at 3x next to this file)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const here = __dirname, demos = path.resolve(here, '../../assets/u2/demos');
const shot = n => `file://${demos}/${n}-1600.webp`;

const people = {
  ryder: ['zimansites.com/ryderziman', 'Ryder Ziman', 'Founder &nbsp;•&nbsp; CEO'],
  charlie: ['zimansites.com/charlielambrou', 'Charlie Lambrou', 'Head of Client Relations'],
  company: ['zimansites.com', null, null],
};

// size, where the text block sits (LinkedIn's profile photo covers the bottom left of personal banners)
const formats = {
  linkedin: { w: 1584, h: 396, align: 'right', pad: 150, logo: 64, h1: 54, em: 61, mono: 16 },
  'linkedin-company': { w: 1128, h: 191, align: 'center', pad: 0, logo: 0, h1: 38, em: 43, mono: 12, row: true },
  whop: { w: 1500, h: 500, align: 'center', pad: 0, logo: 92, h1: 64, em: 72, mono: 18 },
};

function html(f, who) {
  const [url, name, role] = people[who];
  const tag = name ? `<b>${name}</b> &nbsp;·&nbsp; ${role}` : `<b>From $284</b> &nbsp;·&nbsp; Paid once`;
  const left = f.align === 'right';
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@1&family=Inter+Tight:wght@400;500;600&display=swap" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:${f.w}px;height:${f.h}px;overflow:hidden;background:#04060f;font-family:'Inter Tight',sans-serif;position:relative;color:#fff}
/* a light touch of demos: one faint tilted strip on each side, fading into the navy */
.strip{position:absolute;top:50%;width:${f.h * 1.15}px;display:flex;flex-direction:column;gap:${f.h * .05}px;opacity:.34}
.strip img{width:100%;border-radius:${f.h * .025}px;display:block}
.s1{left:${-f.h * .32}px;transform:translateY(-50%) rotate(-9deg)}
.s2{right:${-f.h * .32}px;transform:translateY(-50%) rotate(-9deg)}
.tint{position:absolute;inset:0;background:
  linear-gradient(90deg,rgba(4,6,15,.25) 0%,rgba(5,9,24,.9) ${f.h * .9}px,rgba(5,9,24,.96) 50%,rgba(5,9,24,.9) calc(100% - ${f.h * .9}px),rgba(4,6,15,.25) 100%),
  radial-gradient(ellipse 60% 90% at ${left ? 62 : 50}% 50%,rgba(10,20,51,.0),rgba(10,20,51,.35))}
.glow{position:absolute;left:${left ? 62 : 50}%;top:50%;width:${f.w * .55}px;height:${f.h * 1.1}px;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(46,72,170,.36),transparent);filter:blur(10px)}
.c{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding-left:${left ? f.w * .2 : 0}px}
.stack{display:flex;flex-direction:column;align-items:center}
.zs{width:${f.logo}px;margin-bottom:${f.logo * .2}px}
h1{font-weight:500;font-size:${f.h1}px;letter-spacing:-.025em;line-height:1.04;white-space:nowrap}
h1 em{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;font-size:${f.em}px;letter-spacing:-.01em;color:#c9d4ff}
.tags{margin-top:${f.mono * 1.2}px;font-family:'IBM Plex Mono',monospace;font-size:${f.mono}px;letter-spacing:.12em;text-transform:uppercase;color:#aab6e8;white-space:nowrap}
.tags b{color:#fff;font-weight:500}
.tags u{text-decoration:none;color:#fff}
</style></head><body>
<div class="strip s1"><img src="${shot('joule-d1')}"><img src="${shot('aurel-d1')}"></div>
<div class="strip s2"><img src="${shot('grain-d1')}"><img src="${shot('ember-roast-d1')}"></div>
<div class="tint"></div><div class="glow"></div>
<div class="c"><div class="stack">
${f.logo ? `<img class="zs" src="file://${here}/zs-white.svg">` : ''}
<h1>Custom websites, <em>built to order.</em></h1>
<p class="tags"><u>${url}</u> &nbsp;·&nbsp; ${tag}</p>
</div></div></body></html>`;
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
