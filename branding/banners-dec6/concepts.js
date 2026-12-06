// 3 graphic concepts at LinkedIn personal size (1584x396 @2x). node branding/banners-dec6/concepts.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..');
const uri = f => 'data:image/' + (f.endsWith('.jpg') ? 'jpeg' : 'webp') + ';base64,' + fs.readFileSync(path.join(R, f)).toString('base64');
const S = { hd: uri('assets/clients/hd-site.webp'), sc: uri('assets/clients/sports-culture-site.webp'), au: uri('assets/shots/aurel.jpg'),
  em: uri('assets/shots/ember-roast.jpg'), sy: uri('assets/shots/synthra.jpg'), ir: uri('assets/shots/ironpath.jpg'), jo: uri('assets/shots/joule.jpg'), af: uri('assets/shots/afterglow.jpg') };
const logoPath = fs.readFileSync(path.join(R, 'assets/kz-logo.svg'), 'utf8').match(/d="([^"]+)"/)[1];
const fonts = `<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,500;0,600;0,800;0,900;1,800&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">`;
const base = `*{margin:0;box-sizing:border-box}body{width:1584px;height:396px;overflow:hidden;position:relative;font-family:'Inter Tight',sans-serif;color:#f4f3ef;background:#050608}
.mono{font-family:'IBM Plex Mono',monospace;text-transform:uppercase;letter-spacing:.12em;font-weight:500}
.grain{position:absolute;inset:0;pointer-events:none;opacity:.10;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>")}`;
const C = {};
// A: CUTOUT. The ZS mark, huge, is a window cut into black; through it you see a collage of real sites.
C['concept-A-cutout'] = `<style>${base}
.col{position:absolute;left:560px;top:-40px;width:1100px;height:480px;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;transform:rotate(-8deg);transform-origin:center}
.col img{width:100%;height:100%;object-fit:cover;object-position:top}
svg.cut{position:absolute;left:0;top:0}
.tx{position:absolute;left:64px;top:56px}
h1{font-weight:900;font-size:60px;letter-spacing:-.045em;line-height:.9}
h1 i{font-style:italic;font-weight:800;color:#3f63d6}
.navy{position:absolute;left:0;bottom:0;width:520px;height:6px;background:#1d3a8f}
</style>
<svg class="cut" width="1584" height="396" viewBox="0 0 1584 396">
 <defs><clipPath id="zs"><path transform="translate(640,-10) scale(1.24)" d="${logoPath}"/></clipPath></defs>
 <foreignObject x="0" y="0" width="1584" height="396" clip-path="url(#zs)"><div xmlns="http://www.w3.org/1999/xhtml" style="position:relative;width:1584px;height:396px;background:#0b1a4a">
  <div class="col"><img src="${S.au}"><img src="${S.jo}"><img src="${S.sy}"><img src="${S.af}"><img src="${S.sy}"><img src="${S.af}"><img src="${S.au}"><img src="${S.jo}"></div></div></foreignObject>
 <path transform="translate(640,-10) scale(1.24)" d="${logoPath}" fill="none" stroke="#f4f3ef" stroke-width="1.2"/>
</svg>
<div class="tx"><div class="mono" style="font-size:13px;color:#8b8f99;margin-bottom:18px">Ziman Sites · Founder</div><h1>Websites<br>people <i>remember.</i></h1></div>
<div class="mono" style="position:absolute;right:48px;bottom:30px;font-size:12px">zimansites.com</div>
<div class="grain"></div>`;
// B: SWISS POSTER. Giant cropped word, a navy slab, real site cards slapped on at angles over the type.
C['concept-B-poster'] = `<style>${base}
body{background:#efede6;color:#050608}
.big{position:absolute;left:-14px;top:-62px;font-weight:900;font-size:330px;letter-spacing:-.07em;line-height:1;color:#050608;white-space:nowrap}
.slab{position:absolute;left:820px;top:0;width:900px;height:396px;background:#0b1a4a;transform:skewX(-14deg);transform-origin:bottom}
.card{position:absolute;width:300px;border-radius:6px;overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,.35),0 2px 6px rgba(0,0,0,.3);outline:1px solid rgba(0,0,0,.2)}
.card img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top}
.tag{position:absolute;font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase;background:#f4f3ef;color:#050608;padding:5px 8px;font-weight:600}
.dot{display:inline-block;width:8px;height:8px;background:#1d3a8f;margin-right:8px;vertical-align:0}
</style>
<div class="big">WEB<span style="color:#1d3a8f">.</span></div>
<div class="slab"></div>
<div class="card" style="left:930px;top:44px;transform:rotate(-6deg)"><img src="${S.hd}"></div>
<div class="card" style="left:1170px;top:120px;transform:rotate(5deg);width:330px"><img src="${S.sc}"></div>
<div class="card" style="left:1010px;top:212px;transform:rotate(-2deg);width:260px"><img src="${S.au}"></div>
<div class="tag" style="left:946px;top:30px;transform:rotate(-6deg)">01 HD Development</div>
<div class="tag" style="left:1300px;top:104px;transform:rotate(5deg)">02 Sports Culture</div>
<div style="position:absolute;left:400px;top:236px;width:420px">
  <div style="font-weight:800;font-size:42px;letter-spacing:-.04em;line-height:.95">Websites people<br>remember.</div>
  <div class="mono" style="font-size:12px;margin-top:16px;color:#3a3d45"><span class="dot"></span>Ziman Sites · zimansites.com</div>
</div>
<div class="grain"></div>`;
// C: BLUEPRINT TO BUILD. Left half is the wireframe sketch of a site (lines, boxes, measurements), right half is the finished real site, a clean diagonal cut between them.
C['concept-C-build'] = `<style>${base}
.bp{position:absolute;inset:0;background:#0b1a4a;background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);background-size:24px 24px}
.wf{position:absolute;border:1.5px solid rgba(244,243,239,.75)}
.wf.f{background:rgba(244,243,239,.10)}
.dim{position:absolute;font-family:'IBM Plex Mono',monospace;font-size:10px;color:rgba(244,243,239,.75);letter-spacing:.08em}
.real{position:absolute;inset:0;clip-path:polygon(1010px 0,1584px 0,1584px 396px,880px 396px)}
.real img{position:absolute;left:820px;top:-20px;width:780px;height:440px;object-fit:cover;object-position:top}
.edge{position:absolute;left:0;top:0}
h1{font-weight:900;font-size:58px;letter-spacing:-.045em;line-height:.9}
</style>
<div class="bp"></div>
<div class="wf" style="left:600px;top:40px;width:560px;height:316px"></div>
<div class="wf" style="left:600px;top:40px;width:560px;height:26px"></div>
<div class="wf f" style="left:624px;top:96px;width:220px;height:34px"></div>
<div class="wf f" style="left:624px;top:140px;width:160px;height:16px"></div>
<div class="wf" style="left:624px;top:172px;width:90px;height:26px;border-radius:13px"></div>
<div class="wf" style="left:870px;top:90px;width:260px;height:180px"></div>
<svg style="position:absolute;left:870px;top:90px" width="260" height="180"><path d="M0 0L260 180M260 0L0 180" stroke="rgba(244,243,239,.45)" stroke-width="1"/></svg>
<div class="wf f" style="left:624px;top:290px;width:150px;height:46px"></div><div class="wf f" style="left:790px;top:290px;width:150px;height:46px"></div><div class="wf f" style="left:956px;top:290px;width:150px;height:46px"></div>
<div class="dim" style="left:600px;top:22px">1440 PX</div>
<div class="dim" style="left:1166px;top:190px;writing-mode:vertical-rl">900 PX</div>
<div class="real"><img src="${S.au}"></div>
<svg class="edge" width="1584" height="396"><path d="M1010 0L880 396" stroke="#f4f3ef" stroke-width="2"/></svg>
<div class="mono" style="position:absolute;left:1030px;top:16px;font-size:11px;background:#f4f3ef;color:#050608;padding:4px 8px">Built</div>
<div class="mono" style="position:absolute;left:880px;top:16px;font-size:11px;color:#f4f3ef;border:1px solid #f4f3ef;padding:3px 8px">Sketch</div>
<div style="position:absolute;left:64px;top:60px">
  <div class="mono" style="font-size:13px;color:rgba(244,243,239,.6);margin-bottom:18px">Ziman Sites · Founder</div>
  <h1>From sketch<br>to site.</h1>
  <div class="mono" style="font-size:12px;margin-top:22px;color:rgba(244,243,239,.8)">Custom built · zimansites.com</div>
</div>
<div class="grain"></div>`;
(async () => {
  const b = await chromium.launch();
  for (const [n, html] of Object.entries(C)) {
    const p = await b.newPage({ viewport: { width: 1584, height: 396 }, deviceScaleFactor: 2 });
    await p.setContent(`<!doctype html><html><head><meta charset="utf-8">${fonts}</head><body>${html}</body></html>`);
    await p.waitForLoadState('networkidle'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(__dirname, n + '.png') }); await p.close(); console.log(n);
  }
  await b.close();
})();
