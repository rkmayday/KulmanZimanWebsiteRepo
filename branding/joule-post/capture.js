const { chromium } = require('playwright');
const OUT = '/tmp/claude-0/s/041127703743/scratchpad/jg/';
const L = [['joule','TOP',0,'hero'],['joule','STAGE1',0,'hero2'],['joule','#why',900,'why'],['joule','#range',-40,'range'],['joule-shop','#flavors',0,'flavors'],['joule-shop','#mix',40,'mix'],
 ['joule-lab','TOP',0,'lab'],['joule-club','TOP',0,'club'],['joule-story','.callouts',0,'callouts'],['joule-story','#inside',900,'inside'],['joule-shop','TOP',0,'shop']];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }); let cur='';
 for (const [u, sel, off, id] of L) {
  if (u !== cur) { await p.goto('http://localhost:8765/samples/' + u + '.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(5000); cur = u;
   const H = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < H; y += 700) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(100); } }
  await p.addStyleTag({ content: '.demo-strip{display:none!important}' });
  const y = await p.evaluate(([sel, off]) => sel === 'TOP' ? 0 : sel === 'STAGE1' ? innerHeight * 1.2 : document.querySelector(sel).getBoundingClientRect().top + scrollY + off, [sel, off]);
  await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(400); await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(2500);
  await p.screenshot({ path: OUT + id + '.png' }); }
 await b.close(); })();
