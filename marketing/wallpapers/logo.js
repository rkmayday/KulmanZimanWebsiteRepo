// node logo.js <fill> <heightPx> <out.png>: the ZS mark (zs-logo-nav.svg path, tight) as a transparent PNG
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [fill, h, out] = process.argv.slice(2);
  let s = fs.readFileSync('/home/user/kulmanzimanwebsiterepo/assets/c3p/ryder/zs-logo-nav.svg', 'utf8').replace(/fill="#000"/g, `fill="${fill}"`);
  s = s.replace(/viewBox="[^"]*"/, 'viewBox="10.62 5.66 590 329.34"').replace(/width="\d+" height="\d+"/, `width="${Math.round(h * 590 / 329.34)}" height="${h}"`);
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setContent(`<html><body style="margin:0;background:transparent">${s}</body></html>`);
  await (await p.$('svg')).screenshot({ path: out, omitBackground: true }); await b.close();
})();
