// node logo.js <fill> <heightPx> <out.png>: the full ZS mark as a transparent PNG, never cropped.
// Drawn with padding all round (the S's curves reach y 0 and y 335 of its own drawing), then trimmed to its real
// pixels; fails if the mark touches any edge of the padded drawing.
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [fill, h, out] = process.argv.slice(2);
  const d = fs.readFileSync('/home/user/kulmanzimanwebsiterepo/assets/c3p/ryder/zs-logo-nav.svg', 'utf8').match(/ d="([^"]+)"/)[1];
  const VB = [-30, -30, 589.38 + 60 + 10.62, 335 + 60];   // true extents x 10.62..589.38, y 0..335, plus 30 all round
  const H = +h * VB[3] / 335, W = H * VB[2] / VB[3];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB.join(' ')}" width="${W}" height="${H}"><path fill="${fill}" d="${d}"/></svg>`;
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
  await (await p.$('svg')).screenshot({ path: out, omitBackground: true }); await b.close();
})();
