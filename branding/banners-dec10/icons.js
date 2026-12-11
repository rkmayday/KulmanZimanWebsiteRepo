// Whop icon options matching the /concept site (grey page, porcelain DNA, navy ZS #0a1433).
// Ryder: "i want it to match the new concept SITE, not the branding". node branding/banners-dec10/icons.js
// helix-crop.jpg is a crop of the real /concept hero DNA (text hidden), captured from a local build.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..');
const LP = fs.readFileSync(path.join(R, 'assets/kz-logo.svg'), 'utf8').match(/d="([^"]+)"/)[1];
const zs = (w, fill) => `<svg viewBox="0 0 600 335" style="width:${w}px;display:block"><path d="${LP}" fill="${fill}"/></svg>`;
const dna = `<img src="file://${__dirname}/helix-hd.png" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`;
const V = {
  // A: the real DNA, navy ZS on a soft grey halo
  a: `${dna}<div style="position:absolute;inset:0;background:radial-gradient(42% 34% at 50% 50%,rgba(221,221,222,.96),rgba(221,221,222,.7) 60%,rgba(221,221,222,0))"></div>
      <div class="m">${zs(250, '#0a1433')}</div>`,
  // B: the real DNA, white ZS in the site's navy "Get started" pill
  b: `${dna}<div class="m"><div style="background:#0a1433;border-radius:999px;padding:46px 58px;box-shadow:0 24px 50px rgba(10,20,51,.35)">${zs(190, '#fff')}</div></div>`,
  // C: just the site's grey and the navy ZS, like the top-left of the page
  c: `<div style="position:absolute;inset:0;background:#ddddde"></div><div class="m">${zs(260, '#0a1433')}</div>`,
};
(async () => {
  const b = await chromium.launch();
  for (const k of Object.keys(V)) {
    const file = path.join(__dirname, `.icon-${k}.html`);
    fs.writeFileSync(file, `<!doctype html><meta charset="utf-8"><style>*{margin:0}body{width:512px;height:512px;overflow:hidden;position:relative;background:#ddddde}
      .m{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}</style>${V[k]}`);
    const p = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 4 });   // 2048 x 2048
    await p.goto('file://' + file); await p.waitForTimeout(400);
    await p.screenshot({ path: path.join(__dirname, `icon-${k}.png`) }); await p.close(); fs.unlinkSync(file);
  }
  await b.close();
})();
