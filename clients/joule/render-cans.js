// Renders the Joule product photos (one can per flavor, clear background) from the live 3D scene, for the shop pages.
// Run with the local server on :8812 serving dist-mono:  node clients/joule/render-cans.js
const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
const R = '/home/user/kulmanzimanwebsiterepo', OUT = R + '/assets/joule';
const IDS = ['dragon-fruit', 'blood-orange', 'pineapple-ginger', 'yuzu-basil', 'honeydew-mint', 'blueberry-lavender'];
const VIEWS = { front: [.3, .04, 0], back: [-3.93 + .25, .04, 0], tilt: [.2, .22, -.32] };
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  await p.goto('http://localhost:8812/samples/joule.html?render', { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.__jlRender && document.querySelector('.jl-3d.on'), null, { timeout: 60000 });
  for (let f = 0; f < 6; f++) for (const [v, [ry, rx, rz]] of Object.entries(VIEWS)) {
    const url = await p.evaluate(a => window.__jlRender(...a), [f, ry, rx, rz, v === 'tilt' ? 1300 : 760, 1600]);   // wide enough that a tilted can is never cut off
    const png = `/tmp/jl-${f}-${v}.png`; fs.writeFileSync(png, Buffer.from(url.split(',')[1], 'base64'));
    execSync(`python3 -c "from PIL import Image;im=Image.open('${png}');im=im.crop(im.getbbox());im.save('${OUT}/${IDS[f]}-${v}.webp',quality=86,method=6)"`);
    console.log(IDS[f], v);
  }
  await b.close();
})();
