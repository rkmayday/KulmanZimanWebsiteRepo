// 5 extra Ziman Sites wallpaper sets (iPhone 17 Pro + MacBook Air each). node branding/wallpapers/make-sets.js
const { chromium } = require('playwright'); const fs = require('fs');
const R = '/home/user/kulmanzimanwebsiterepo', O = R + '/branding/wallpapers/sets';
const d = fs.readFileSync(R + '/assets/kz-logo.svg', 'utf8').match(/ d="([^"]+)"/)[1];
const word = 'data:image/png;base64,' + fs.readFileSync(R + '/assets/wordmark.png').toString('base64');
const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const chrome = `<linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fafafa"/><stop offset=".35" stop-color="#9c9ca2"/><stop offset=".5" stop-color="#e9e9ec"/><stop offset=".62" stop-color="#6b6b72"/><stop offset="1" stop-color="#d4d4d8"/></linearGradient>`;
const zs = (cls, inner) => `<svg class="${cls}" viewBox="0 0 600 335"><defs>${chrome}</defs>${inner}</svg>`;
const SETS = {
  // 1 glowing outline, like the loader
  outline: (w, h, L) => `<style>body{background:#000}.z{filter:drop-shadow(0 0 ${L*.02}px rgba(255,255,255,.7)) drop-shadow(0 0 ${L*.08}px rgba(255,255,255,.25))}</style>
    ${zs('z', `<path d="${d}" fill="none" stroke="#fff" stroke-width="2.2"/>`)}`,
  // 2 blueprint grid with measured outline
  blueprint: (w, h, L) => `<style>body{background:#07080a;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);background-size:${w/8}px ${w/8}px,${w/8}px ${w/8}px,${w/40}px ${w/40}px,${w/40}px ${w/40}px;background-position:center}
    .z path{fill:rgba(255,255,255,.04);stroke:rgba(255,255,255,.85);stroke-width:1.4}.z .x{stroke-dasharray:4 6;stroke:rgba(255,255,255,.35);fill:none}</style>
    ${zs('z', `<rect class="x" x="2" y="2" width="596" height="331"/><line class="x" x1="300" y1="-60" x2="300" y2="395"/><line class="x" x1="-60" y1="167" x2="660" y2="167"/><path d="${d}"/>`)}`,
  // 3 white mode: chrome on paper
  paper: (w, h, L, top) => `<style>body{background:radial-gradient(70% 45% at 50% ${top}%,#ffffff,#ecebe7 60%,#dcdad4)}.g{opacity:.05}.w{filter:brightness(0)!important;opacity:.6!important}
    .z{filter:drop-shadow(0 ${L*.05}px ${L*.06}px rgba(0,0,0,.25))}</style>
    ${zs('z', `<path d="${d}" fill="#111"/><path d="${d}" fill="url(#c)" opacity=".18"/>`)}`,
  // 4 pattern: tiled outlines, one solid chrome
  pattern: (w, h, L) => { const t = L * .3, th = t * 335 / 600; return `<style>body{background:#050506;background-image:url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${t*1.5}' height='${th*2}' viewBox='0 0 900 670'><path d='${d}' fill='none' stroke='white' stroke-opacity='.08' stroke-width='3'/><path transform='translate(450 335)' d='${d}' fill='none' stroke='white' stroke-opacity='.08' stroke-width='3'/></svg>`)}");background-size:${t*1.5}px ${th*2}px}
    .z{filter:drop-shadow(0 0 ${L*.1}px #050506) drop-shadow(0 0 ${L*.1}px #050506)}</style>
    ${zs('z', `<path d="${d}" fill="url(#c)"/>`)}`; },
  // 5 light beams behind dark glass
  beams: (w, h, L, top) => `<style>body{background:#020203}.b{position:absolute;inset:-20%;background:conic-gradient(from 200deg at 50% ${top}%,transparent 0 8deg,rgba(255,255,255,.14) 10deg,transparent 14deg 34deg,rgba(255,255,255,.08) 37deg,transparent 42deg 70deg,rgba(255,255,255,.12) 72deg,transparent 76deg 110deg,rgba(255,255,255,.07) 113deg,transparent 118deg 150deg,rgba(255,255,255,.1) 152deg,transparent 156deg 360deg);filter:blur(${L*.012}px)}
    .h{position:absolute;left:50%;top:${top}%;width:${L*1.4}px;height:${L*1.4}px;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(255,255,255,.22),transparent)}
    .z{filter:drop-shadow(0 ${L*.04}px ${L*.08}px rgba(0,0,0,.9))}</style><div class="b"></div><div class="h"></div>
    ${zs('z', `<linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a40"/><stop offset=".5" stop-color="#0c0c0e"/><stop offset="1" stop-color="#1c1c20"/></linearGradient><path d="${d}" fill="url(#k)"/><path d="${d}" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="1.2"/>`)}`,
};
const page = (name, w, h, L, top) => `<style>*{margin:0}body{width:${w}px;height:${h}px;overflow:hidden;position:relative}
.g{position:absolute;inset:0;opacity:.06;background:${noise}}
svg.z{position:absolute;left:50%;top:${top}%;width:${L}px;transform:translate(-50%,-50%);overflow:visible}
.w{position:absolute;left:50%;bottom:${h*.07}px;transform:translateX(-50%);width:${Math.round(w*.22)}px;filter:brightness(0) invert(1);opacity:.55}</style>
${SETS[name](w, h, L, top)}<div class="g"></div><img class="w" src="${word}">`;
(async () => { const b = await chromium.launch(); fs.mkdirSync(O, { recursive: true });
  for (const name of Object.keys(SETS)) for (const [dev, w, h, L, top] of [['iphone-17-pro', 1206, 2622, 760, 38], ['macbook-air', 2560, 1664, 1100, 46]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); await p.setContent(page(name, w, h, L, top)); await p.waitForTimeout(300);
    await p.screenshot({ path: `${O}/ziman-sites-${name}-${dev}.png` }); await p.close(); }
  // contact sheet for a quick look
  const imgs = Object.keys(SETS).map(n => ['iphone-17-pro', 'macbook-air'].map(dv => `<img src="data:image/png;base64,${fs.readFileSync(`${O}/ziman-sites-${n}-${dv}.png`).toString('base64')}" style="height:300px;margin:6px;border-radius:8px">`).join('')).map(r => `<div>${r}</div>`).join('');
  const p = await b.newPage({ viewport: { width: 900, height: 1600 } }); await p.setContent(`<body style="margin:0;background:#333">${imgs}</body>`); await p.waitForTimeout(500);
  await p.screenshot({ path: process.argv[2], fullPage: true }); await b.close(); })();
