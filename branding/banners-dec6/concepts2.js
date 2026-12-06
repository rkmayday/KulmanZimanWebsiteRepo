// 5 more variations of the Cutout concept (LinkedIn personal 1584x396 @2x). node branding/banners-dec6/concepts2.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..');
const uri = f => 'data:image/' + (f.endsWith('.jpg') ? 'jpeg' : 'webp') + ';base64,' + fs.readFileSync(path.join(R, f)).toString('base64');
const S = { hd: uri('assets/clients/hd-site.webp'), sc: uri('assets/clients/sports-culture-site.webp'), au: uri('assets/shots/aurel.jpg'),
  em: uri('assets/shots/ember-roast.jpg'), ir: uri('assets/shots/ironpath.jpg'), jo: uri('assets/shots/joule.jpg'), sy: uri('assets/shots/synthra.jpg'), af: uri('assets/shots/afterglow.jpg') };
const LP = fs.readFileSync(path.join(R, 'assets/kz-logo.svg'), 'utf8').match(/d="([^"]+)"/)[1];
const cut = LP.indexOf(' M', LP.indexOf('Z'));
const ZP = LP.slice(0, cut), SP = LP.slice(cut + 1);
const fonts = `<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,500;0,600;0,800;0,900;1,800;1,900&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">`;
const base = (bg, fg) => `<style>*{margin:0;box-sizing:border-box}body{width:1584px;height:396px;overflow:hidden;position:relative;font-family:'Inter Tight',sans-serif;color:${fg};background:${bg}}
.mono{font-family:'IBM Plex Mono',monospace;text-transform:uppercase;letter-spacing:.12em;font-weight:500}
h1{font-weight:900;letter-spacing:-.045em;line-height:.9}
.col{position:absolute;display:grid;grid-template-columns:repeat(2,1fr);gap:6px;transform:rotate(-8deg)}
.col img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.grain{position:absolute;inset:0;pointer-events:none;opacity:.10;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>")}</style>`;
const collage = (x, y, w, h, extra = '') => `<div class="col" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">
  <img src="${S.au}"><img src="${S.jo}"><img src="${S.sy}"><img src="${S.af}"></div>${extra}`;
const win = (clip, inner, bg) => `<foreignObject x="0" y="0" width="1584" height="396" clip-path="url(#${clip})"><div xmlns="http://www.w3.org/1999/xhtml" style="position:relative;width:1584px;height:396px;background:${bg}">${inner}</div></foreignObject>`;
const T = 'translate(640,-10) scale(1.24)';
const C = {};
// 1. WORD WINDOW: the headline itself is the cutout.
C['cutout-1-word'] = base('#050608', '#f4f3ef') + `
<svg style="position:absolute;inset:0" width="1584" height="396"><defs><clipPath id="w"><text x="500" y="322" style="font:800 190px 'Inter Tight';letter-spacing:-3px">remember.</text></clipPath></defs>
${win('w', `<div style="position:absolute;left:505px;top:140px;width:950px;height:220px;display:grid;grid-template-columns:repeat(4,1fr);gap:4px">${[S.au,S.jo,S.sy,S.af].map(x=>`<img src="${x}" style="width:100%;height:100%;object-fit:cover;object-position:center 40%;display:block">`).join('')}</div>`, '#0b1a4a')}
<filter id="ring" x="-5%" y="-20%" width="110%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="1.1" result="d"/><feComposite in="d" in2="SourceAlpha" operator="out" result="r"/><feFlood flood-color="#f4f3ef"/><feComposite in2="r" operator="in"/></filter>
<text x="500" y="322" style="font:800 190px 'Inter Tight';letter-spacing:-3px" fill="#000" filter="url(#ring)">remember.</text></svg>
<div style="position:absolute;left:64px;top:56px"><div class="mono" style="font-size:13px;color:#8b8f99;margin-bottom:18px">Ziman Sites · Founder</div><h1 style="font-size:58px">Websites<br>people</h1></div>
<div class="mono" style="position:absolute;right:48px;top:30px;font-size:12px">zimansites.com</div><div class="grain"></div>`;
// 2. PAPER: same cutout on a warm off-white ground, ink outline.
C['cutout-2-paper'] = base('#efede6', '#050608') + `
<svg style="position:absolute;inset:0" width="1584" height="396"><defs><clipPath id="zs"><path transform="${T}" d="${LP}"/></clipPath></defs>
${win('zs', collage(560, -60, 1100, 520), '#0b1a4a')}
<path transform="${T}" d="${LP}" fill="none" stroke="#050608" stroke-width="1.4"/></svg>
<div style="position:absolute;left:64px;top:56px"><div class="mono" style="font-size:13px;color:#6b6e76;margin-bottom:18px">Ziman Sites · Founder</div><h1 style="font-size:60px">Websites<br>people <i style="font-weight:900;color:#1d3a8f">remember.</i></h1></div>
<div class="mono" style="position:absolute;right:48px;bottom:30px;font-size:12px">zimansites.com</div><div class="grain"></div>`;
// 3. NAVY DUOTONE: navy ground, the work shows through tinted navy and white; only the outline is white.
C['cutout-3-duotone'] = base('#0b1a4a', '#f4f3ef') + `
<svg style="position:absolute;inset:0" width="1584" height="396"><defs><clipPath id="zs"><path transform="${T}" d="${LP}"/></clipPath></defs>
${win('zs', collage(560, -60, 1100, 520).replace(/<img /g, '<img style="filter:grayscale(1) contrast(1.15) brightness(1.05)" ') + '<div style="position:absolute;inset:0;background:#2a4fc4;mix-blend-mode:multiply"></div>', '#050608')}
<path transform="${T}" d="${LP}" fill="none" stroke="#f4f3ef" stroke-width="1.4"/></svg>
<div style="position:absolute;left:64px;top:56px"><div class="mono" style="font-size:13px;color:rgba(244,243,239,.6);margin-bottom:18px">Ziman Sites · Founder</div><h1 style="font-size:60px">Websites<br>people <i style="font-weight:900;color:#9fb4ff">remember.</i></h1></div>
<div class="mono" style="position:absolute;right:48px;bottom:30px;font-size:12px">zimansites.com</div><div class="grain"></div>`;
// 4. ECHO: the cutout with outline copies stepping back behind it, like it just slid into place.
const echoes = [5, 4, 3, 2, 1].map(i => `<path transform="translate(${640 - i * 26},${-10}) scale(1.24)" d="${LP}" fill="#050608" stroke="#1d3a8f" stroke-opacity="${(0.25 + (5 - i) * 0.15).toFixed(2)}" stroke-width="1.3"/>`).join('');
C['cutout-4-echo'] = base('#050608', '#f4f3ef') + `
<svg style="position:absolute;inset:0" width="1584" height="396"><defs><clipPath id="zs"><path transform="${T}" d="${LP}"/></clipPath></defs>
${echoes}
${win('zs', collage(560, -60, 1100, 520), '#0b1a4a')}
<path transform="${T}" d="${LP}" fill="none" stroke="#f4f3ef" stroke-width="1.4"/></svg>
<div style="position:absolute;left:64px;top:56px"><div class="mono" style="font-size:13px;color:#8b8f99;margin-bottom:18px">Ziman Sites · Founder</div><h1 style="font-size:60px">Websites<br>people <i style="font-weight:900;color:#3f63d6">remember.</i></h1></div>
<div class="mono" style="position:absolute;right:48px;bottom:30px;font-size:12px">zimansites.com</div><div class="grain"></div>`;
// 5. SPLIT: Z holds one client, S holds the other, each labelled.
const one = (src, x, y, w) => `<img src="${src}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:auto">`;
C['cutout-5-clients'] = base('#050608', '#f4f3ef') + `
<svg style="position:absolute;inset:0" width="1584" height="396"><defs><clipPath id="z"><path transform="${T}" d="${ZP}"/></clipPath><clipPath id="s"><path transform="${T}" d="${SP}"/></clipPath></defs>
${win('z', one(S.hd, 540, -10, 760), '#f2f3f1')}
${win('s', one(S.sc, 960, -30, 720), '#050608')}
<path transform="${T}" d="${LP}" fill="none" stroke="#f4f3ef" stroke-width="1.4"/>
<path d="M752 330 L752 372 L700 372" stroke="#f4f3ef" fill="none" stroke-width="1"/><path d="M1350 60 L1350 22 L1420 22" stroke="#f4f3ef" fill="none" stroke-width="1"/></svg>
<div class="mono" style="position:absolute;left:520px;top:362px;font-size:11px">01 HD Development</div>
<div class="mono" style="position:absolute;left:1428px;top:12px;font-size:11px">02 Sports Culture</div>
<div style="position:absolute;left:64px;top:56px"><div class="mono" style="font-size:13px;color:#8b8f99;margin-bottom:18px">Ziman Sites · Founder</div><h1 style="font-size:60px">Websites<br>people <i style="font-weight:900;color:#3f63d6">remember.</i></h1></div>
<div class="mono" style="position:absolute;right:48px;bottom:30px;font-size:12px">zimansites.com</div><div class="grain"></div>`;
(async () => {
  const b = await chromium.launch();
  for (const [n, html] of Object.entries(C)) {
    const p = await b.newPage({ viewport: { width: 1584, height: 396 }, deviceScaleFactor: 2 });
    await p.setContent(`<!doctype html><html><head><meta charset="utf-8">${fonts}</head><body>${html}</body></html>`);
    await p.waitForLoadState('networkidle'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    await p.screenshot({ path: path.join(__dirname, n + '.png') }); await p.close(); console.log(n);
  }
  await b.close();
})();
