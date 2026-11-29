// Ziman Sites wallpapers: a chrome ZS on black with a soft studio light. node branding/wallpapers/make.js
const { chromium } = require('playwright'); const fs = require('fs');
const R = '/home/user/kulmanzimanwebsiterepo', d = fs.readFileSync(R + '/assets/kz-logo.svg', 'utf8').match(/ d="([^"]+)"/)[1];
const word = 'data:image/png;base64,' + fs.readFileSync(R + '/assets/wordmark.png').toString('base64');
const page = (w, h, logoW, top) => `<style>*{margin:0}body{width:${w}px;height:${h}px;overflow:hidden;background:radial-gradient(70% 45% at 50% ${top}%,#2a2a2e,#0a0a0b 55%,#030303);position:relative}
.g{position:absolute;inset:0;opacity:.07;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
svg{position:absolute;left:50%;top:${top}%;width:${logoW}px;transform:translate(-50%,-50%);filter:drop-shadow(0 ${logoW*.06}px ${logoW*.12}px rgba(0,0,0,.8))}
.w{position:absolute;left:50%;bottom:${h*.07}px;transform:translateX(-50%);width:${Math.round(w*.22)}px;filter:brightness(0) invert(1);opacity:.55}</style>
<div class="g"></div><svg viewBox="0 0 600 335"><defs><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fafafa"/><stop offset=".35" stop-color="#9c9ca2"/><stop offset=".5" stop-color="#e9e9ec"/><stop offset=".62" stop-color="#6b6b72"/><stop offset="1" stop-color="#d4d4d8"/></linearGradient>
<linearGradient id="e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient></defs>
<path d="${d}" fill="url(#c)"/><path d="${d}" fill="none" stroke="url(#e)" stroke-width="1.6"/></svg><img class="w" src="${word}">`;
(async () => { const b = await chromium.launch();
  for (const [n, w, h, lw, top] of [['ziman-sites-iphone-17-pro', 1206, 2622, 760, 38], ['ziman-sites-macbook-air', 2560, 1664, 1100, 46]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); await p.setContent(page(w, h, lw, top)); await p.waitForTimeout(300);
    await p.screenshot({ path: `${R}/branding/wallpapers/${n}.png` }); await p.close(); console.log(n); }
  await b.close(); })();
