// Ziman Sites banners, Dec 6: black / white / navy, real work as a proof sheet. No glow, no stars.
// Run: node branding/banners-dec6/make.js   (writes PNGs next to this file)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..');
const uri = f => 'data:image/' + (f.endsWith('.jpg') ? 'jpeg' : 'webp') + ';base64,' + fs.readFileSync(path.join(R, f)).toString('base64');
const logo = fs.readFileSync(path.join(R, 'assets/kz-logo.svg'), 'utf8').replace(/fill="#000"/g, 'fill="currentColor"').replace(/width="600" height="335"/, '');
const WORK = [
  ['assets/clients/hd-site.webp', 'HD Development', 'Client'],
  ['assets/clients/sports-culture-site.webp', 'Sports Culture', 'Client'],
  ['assets/shots/aurel.jpg', 'Aurel', 'Demo'],
  ['assets/shots/ember-roast.jpg', 'Ember Roast', 'Demo'],
  ['assets/shots/synthra.jpg', 'Synthra', 'Demo'],
  ['assets/shots/ironpath.jpg', 'Ironpath', 'Demo'],
].map(([f, n, t]) => ({ src: uri(f), n, t }));
const CSS = `
*{margin:0;box-sizing:border-box}
:root{--bk:#050608;--wh:#f4f3ef;--mut:#8b8f99;--navy:#0b1a4a;--navy2:#1d3a8f}
body{background:var(--bk);color:var(--wh);font-family:'Inter Tight',sans-serif;overflow:hidden;position:relative}
.mono{font-family:'IBM Plex Mono',monospace;text-transform:uppercase;letter-spacing:.1em;font-weight:500}
.brand{display:flex;align-items:center;gap:.55em;font-weight:600;letter-spacing:-.01em}
.brand svg{height:.82em;width:auto;color:var(--wh)}
h1{font-weight:700;letter-spacing:-.035em;line-height:.95}
h1 em{font-style:normal;color:var(--mut)}
.panel{position:absolute;top:0;bottom:0;right:0;background:var(--navy)}
.sheet{position:absolute;display:grid;gap:var(--g)}
.card{position:relative}
.card img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;border-radius:3px;outline:1px solid rgba(255,255,255,.14)}
.cap{display:flex;justify-content:space-between;margin-top:.7em;font-size:var(--cs);color:rgba(244,243,239,.78)}
.cap b{font-weight:600;color:var(--wh)}
.num{color:rgba(244,243,239,.45);margin-right:.6em}
.mark{position:absolute;width:var(--m);height:var(--m);border-color:rgba(255,255,255,.55);border-style:solid;border-width:0}
.tl{border-top-width:1px;border-left-width:1px}.tr{border-top-width:1px;border-right-width:1px}.bl{border-bottom-width:1px;border-left-width:1px}.br{border-bottom-width:1px;border-right-width:1px}
.rule{height:2px;background:var(--navy2)}
`;
const fonts = `<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">`;
function sheet(items, { x, y, w, cols, gap, cs, start = 1 }) {
  const cards = items.map((it, i) => `<div class="card"><img src="${it.src}"><div class="cap mono"><span><span class="num">${String(i + start).padStart(2, '0')}</span><b>${it.n}</b></span><span>${it.t}</span></div></div>`).join('');
  const m = 12;
  return `<div class="sheet" style="left:${x}px;top:${y}px;width:${w}px;grid-template-columns:repeat(${cols},1fr);--g:${gap}px;--cs:${cs}px">${cards}</div>`;
}
function marks(x, y, w, h, m) {
  return ['tl', 'tr', 'bl', 'br'].map(c => {
    const l = c[1] === 'l' ? x - m : x + w, t = c[0] === 't' ? y - m : y + h;
    return `<div class="mark ${c}" style="--m:${m}px;left:${l}px;top:${t}px"></div>`;
  }).join('');
}
const pages = {
  // LinkedIn personal banner 1584x396. Profile photo covers the bottom-left, so text sits top-left.
  'linkedin-ryder': { w: 1584, h: 396, body: (who) => `
    <div class="panel" style="left:640px"></div>
    <div style="position:absolute;left:56px;top:48px;width:540px">
      <div class="brand" style="font-size:22px">${logo}<span>Ziman Sites</span></div>
      <h1 style="font-size:52px;margin-top:22px">Websites people<br><em>remember.</em></h1>
    </div>
    <div class="mono" style="position:absolute;left:340px;bottom:40px;font-size:13px;line-height:1.7;color:var(--mut)">${who}</div>
    ${sheet(WORK.slice(0, 4), { x: 690, y: 104, w: 846, cols: 4, gap: 18, cs: 10 })}
    <div class="mono" style="position:absolute;left:690px;bottom:40px;right:48px;display:flex;justify-content:space-between;font-size:12px;color:rgba(244,243,239,.7)"><span>Custom built. No templates.</span><span style="color:var(--wh)">zimansites.com</span></div>` },
  // LinkedIn company cover 1128x191. The logo sits over the bottom-left.
  'linkedin-company': { w: 1128, h: 191, body: () => `
    <div class="panel" style="left:520px"></div>
    <div style="position:absolute;left:200px;top:34px">
      <h1 style="font-size:38px">Websites people<br><em>remember.</em></h1>
      <div class="mono" style="font-size:10px;color:var(--mut);margin-top:14px">Custom built. No templates. · zimansites.com</div>
    </div>
    ${sheet(WORK.slice(0, 3), { x: 556, y: 30, w: 540, cols: 3, gap: 14, cs: 8 })}` },
  // Whop store banner 1500x500 (export 3x = 4500x1500).
  'whop-banner': { w: 1500, h: 500, body: () => `
    <div class="panel" style="left:700px"></div>
    <div style="position:absolute;left:80px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;width:580px">
      <div class="brand" style="font-size:26px">${logo}<span>Ziman Sites</span></div>
      <h1 style="font-size:76px;margin-top:28px">Websites people<br><em>remember.</em></h1>
      <div class="rule" style="width:64px;margin:30px 0 22px"></div>
      <div class="mono" style="font-size:14px;color:var(--mut);line-height:1.8">Custom built · No templates<br>Pay once · 3 rounds of changes</div>
    </div>
    ${sheet(WORK.slice(0, 6), { x: 760, y: 62, w: 690, cols: 3, gap: 20, cs: 10 })}` },
  // Whop / social square icon 1000x1000.
  'whop-icon': { w: 1000, h: 1000, body: () => `
    <div style="position:absolute;inset:0;display:grid;place-items:center;background:var(--bk)">
      <div style="width:560px;color:var(--wh)">${logo.replace('<svg', '<svg style="width:100%;height:auto;display:block"')}</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:120px;background:var(--navy)"></div>` },
};
(async () => {
  const b = await chromium.launch();
  const out = [];
  const jobs = [
    ['linkedin-ryder', 'Founder · Ryder Ziman', 2],
    ['linkedin-charlie', 'Charlie Lambrou<br>Head of Client Relations', 2, 'linkedin-ryder'],
    ['linkedin-company', '', 2],
    ['whop-banner', '', 3],
    ['whop-icon', '', 1],
  ];
  const only = process.argv[2];   // e.g. node make.js linkedin-charlie (only that banner)
  for (const [name, who, scale, base] of jobs.filter(j => !only || j[0] === only)) {
    const p = pages[base || name];
    const pg = await b.newPage({ viewport: { width: p.w, height: p.h }, deviceScaleFactor: scale });
    await pg.setContent(`<!doctype html><html><head><meta charset="utf-8">${fonts}<style>${CSS}</style></head><body style="width:${p.w}px;height:${p.h}px">${p.body(who)}</body></html>`);
    await pg.waitForLoadState('networkidle'); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
    const f = path.join(__dirname, name + '.png'); await pg.screenshot({ path: f }); out.push(f); await pg.close();
  }
  await b.close(); console.log(out.join('\n'));
})();
