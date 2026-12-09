// temp interaction checker (scratch, deleted after use)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const OUT = '/tmp/claude-0/s/041127703743/scratchpad/r4-pro2/flows';
fs.mkdirSync(OUT, { recursive: true });
const flows = {
  'hush-treatments': async p => { await p.click('#tlist button[data-i="4"]'); await p.click('#addp'); await p.click('#pay button[data-m="ins"]'); await p.click('#months button[data-n="6"]'); await p.fill('#mail', 'a@b.co'); await p.click('#send'); return p.$eval('#sent', e => e.textContent.slice(0, 90) + ' | ' + document.querySelector('#mtxt').textContent); },
  'hush-studio': async p => { await p.click('#fpsvg .rm[data-r="4"]'); await p.click('#modes button[data-m="car"]'); return p.evaluate(() => document.querySelector('#rinfo h3').textContent + ' | ' + document.querySelector('#how h4').textContent); },
  'sete-routes': async p => { await p.click('#rtabs button[data-i="4"]'); await p.click('#bat button[data-wh="400"]'); await p.click('.ride[data-i="1"] .join'); await p.fill('.ride[data-i="1"] input', 'Rita'); await p.click('.ride[data-i="1"] .go'); return p.evaluate(() => document.querySelector('#sName').textContent + ' ' + document.querySelector('#cellT').textContent + ' | ' + document.querySelector('.ride[data-i="1"] .ok').textContent.slice(0, 40)); },
  'sete-service': async p => { await p.fill('#kmR', '12000'); await p.dispatchEvent('#kmR', 'input'); await p.fill('#pcode', '1100-341'); await p.click('#pcGo'); await p.fill('#fN', 'Rita'); await p.fill('#fP', '912000000'); await p.click('#book'); await p.waitForTimeout(600); await p.$eval('#tk', e => e.scrollIntoView({ block: 'center' })); return p.evaluate(() => document.querySelector('#nxT').textContent + ' | ' + document.querySelector('#zone').textContent + ' | ' + document.querySelector('#tkH').textContent); },
  'ember-roast-subscribe': async p => { await p.click('#cof .cd[data-i="1"]'); await p.click('#size button[data-i="1"]'); await p.click('#deliv button[data-i="1"]'); await p.fill('#fN', 'Sam'); await p.fill('#fE', 's@x.ca'); await p.click('#form button'); await p.$eval('#sum', e => e.scrollIntoView({ block: 'center' })); return p.evaluate(() => document.querySelector('#sP').textContent + ' | ' + document.querySelector('#okH').textContent + ' ' + document.querySelector('#okP').textContent.slice(0, 80)); },
  'ember-roast-brew': async p => { await p.click('#mtabs button[data-i="1"]'); await p.click('#tGo'); await p.waitForTimeout(12500); await p.$eval('.timer', e => e.scrollIntoView({ block: 'center' })); const a = await p.evaluate(() => document.querySelector('#tT').textContent + ' ' + document.querySelector('#tNow b').textContent); await p.click('#cups button[data-n="3"]'); await p.click('.cc[data-i="0"] .go1'); await p.fill('.cc[data-i="0"] input', 'x@y.ca'); await p.click('.cc[data-i="0"] .go2'); return a + ' | ' + await p.evaluate(() => document.querySelector('#oC').textContent + ' ' + document.querySelector('.cc .ok').textContent.slice(0, 30)); }
};
(async () => {
  const b = await chromium.launch();
  for (const [slug, fn] of Object.entries(flows)) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.route('file:///**', r => { let f = decodeURIComponent(new URL(r.request().url()).pathname); if (f.startsWith('/assets/')) f = path.join(ROOT, f); else if (f.startsWith('/newsamples')) f = path.join(ROOT, 'static', f); if (!/\.\w+$/.test(f)) f += '.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ path: f }); });
    await p.goto('file://' + path.join(ROOT, 'static/newsamples', slug + '.html')); await p.waitForTimeout(800);
    let res; try { res = await fn(p); } catch (e) { res = 'FAIL ' + e.message.split('\n')[0]; }
    await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(OUT, slug + '.png') });
    console.log(slug, '=>', res, errs.length ? 'ERRS ' + errs.join(';') : '');
    await p.close();
  }
  await b.close();
})();
