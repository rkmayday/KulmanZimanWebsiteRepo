// Run from this folder: node banner.js "Full Name" "Title" out-prefix  -> out-prefix-dark.png / -light.png (3168x792, Maxim's banner with the name line swapped)
// An affiliate's LinkedIn banner: Maxim's banner with the name line swapped. Usage: node banner.js "Name" "Title" out-prefix
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [name, title, out] = process.argv.slice(2); const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 3168, height: 792 } })).newPage();
  for (const mode of ['dark', 'light']) {
    const fg = mode === 'dark' ? '#fff' : '#0b0b0c', mut = mode === 'dark' ? '#8e8e93' : '#8e8e93';
    require('fs').writeFileSync(path.join(__dirname,'_b.html'), `<style>@font-face{font-family:M;src:url(manrope.woff2)}body{margin:0}
      .b{width:3168px;height:792px;background:url(${mode}.png) 0 0/3168px 792px;position:relative;overflow:hidden}
      .patch{position:absolute;left:1950px;top:470px;width:1180px;height:62px;background:url(${mode}.png) 0 -130px/3168px 792px;background-position:-1950px -565px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 20px,#000 calc(100% - 20px),transparent)}
      .line{position:absolute;left:1964px;top:480px;font:600 43px/48px M,Manrope,sans-serif;color:${fg};white-space:nowrap;letter-spacing:-.2px}
      .line i{font-style:normal;font-weight:500;color:${mut}}</style>
      <div class="b"><div class="patch"></div><div class="line">${name}<i> · ${title}</i> &nbsp;·&nbsp; zimansites.com</div></div>`); await p.goto('file://' + path.join(__dirname, '_b.html')); await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(500); await p.locator('.b').screenshot({ path: path.join(__dirname, `${out}-${mode}.png`) }); }
  await b.close(); })();
