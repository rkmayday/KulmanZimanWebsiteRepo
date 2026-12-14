"""Ziman Sites redesign: writes the draft pages (src/samples/zs-*.html) with one shared frame (head, loader, menu, footer).
The home draft (src/samples/zs-draft.html) is hand-written; this script also keeps its menu pointing at the other drafts.
Run: python3 clients/zs-redesign/make-drafts.py, then build.py. Drafts live at /samples/zs-<page> (noindex, unlinked)."""
import json, re
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
J = lambda d: json.dumps(d, separators=(',', ':'))
def K(d, m=None, at=None):
    return f" data-k='{J(d)}'" + (f" data-km='{J(m)}'" if m else '') + (f' data-at="{at}"' if at else '')

DRAFTS = {'pricing': 'zs-pricing', 'portfolio': 'zs-portfolio', 'about': 'zs-about', 'help': 'zs-help', 'affiliates': 'zs-affiliates', 'legal': 'zs-legal', 'ryder': 'zs-ryder', 'designs': 'zs-designs'}                     # pages that have a draft so far (the menu links to them; the rest go to the live pages)
def link(page):            # page: 'pricing' | 'portfolio' | 'about' | 'help' | 'start' | 'legal' | 'home'
    if page == 'home': return '{{S:zs-draft}}'
    if page in DRAFTS: return '{{S:' + DRAFTS[page] + '}}'
    return '{{P:' + {'pricing': 'products', 'start': 'get-started', 'ryder': 'ryderziman'}.get(page, page) + '}}'
# links to 'start' carry data-start, so they open the popup
ORDER = [('home', 'Home'), ('pricing', 'Pricing'), ('about', 'About'), ('portfolio', 'Portfolio'), ('affiliates', 'Affiliates'), ('help', 'Help'), ('legal', 'Legal')]   # the main site's order
GEAR = '''<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>'''
def nav(cur):
    lis = ''.join(f'<li><a href="{link(k)}"{" aria-current=page" if k == cur else ""}>{n}</a></li>' for k, n in ORDER)
    drawer = ''.join(f'<a href="{link(k)}"{" aria-current=page" if k == cur else ""}>{n}</a>' for k, n in ORDER)
    return f'''<header class="nav"><div class="wrap">
  <a class="brand" href="{link('home')}" aria-label="Ziman Sites home"><img src="{{{{ASSETS}}}}wordmark.png" alt="Ziman Sites" width="795" height="82"></a>
  <nav aria-label="Main"><ul>{lis}</ul></nav>
  <div class="nav-r"><button class="gear" data-open-settings aria-label="Settings">{GEAR}</button><a class="btn top-cta" href="{{{{P:get-started}}}}" data-start>Get started</a><button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button></div>
</div></header>
<nav class="drawer" aria-label="All pages">{drawer}<button class="drawer-set" data-open-settings>Settings</button><a class="btn" href="{{{{P:get-started}}}}" data-start>Get started</a></nav>
{SETTINGS}
{START}'''
SETTINGS = '''<div class="setp" role="dialog" aria-modal="true" aria-label="Settings" hidden><div class="setp-in"><div class="setp-hd"><h2>Settings</h2><button class="setp-x" aria-label="Close settings"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div><p class="set-k">Look</p><div class="set-row"><span><b>Text size</b><small>Bigger text on every page</small></span><div class="seg" role="group" aria-label="Text size"><button data-size="m">A</button><button data-size="l">A+</button><button data-size="xl">A++</button></div></div><p class="set-k">Feel</p><div class="set-row"><span><b>Custom cursor</b><small>A dot that inverts what it passes over</small></span><button class="set-sw" data-set="cursor" role="switch" aria-checked="false" aria-label="Custom cursor"><i></i></button></div><div class="set-row"><span><b>Smooth scrolling</b><small>Gentle glide on a mouse wheel or trackpad</small></span><button class="set-sw" data-set="smooth" role="switch" aria-checked="false" aria-label="Smooth scrolling"><i></i></button></div><button class="btn ghost setp-reset">Reset to defaults</button><p class="set-note">Saved on this device.</p></div></div>'''
START = '''<div class="stp" role="dialog" aria-modal="true" aria-label="Choose your package" hidden><div class="stp-in">
  <button class="stp-x" aria-label="Close"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
  <p class="k" style="justify-content:center;display:flex">Get started</p>
  <h2>Choose your package.</h2>
  <p class="stp-sub">Pay once on a secure Whop checkout. Every package includes three rounds of refinement and on-time delivery, or a full refund.</p>
  <div class="stp-row">
    <a class="stp-card" href="https://whop.com/checkout/plan_PI6FfWmjEqWBP/" style="--sd:0s"><small>1 page</small><b>Starter</b><span class="pr"><sup>$</sup>284</span><span class="ln">A single page that introduces your business and gets people in touch.</span><span class="go">Choose Starter →</span></a>
    <a class="stp-card" href="https://whop.com/checkout/plan_nhAPjhAm2Hdoo/" style="--sd:.06s"><small>2–3 pages</small><b>Professional</b><span class="pr"><sup>$</sup>568</span><span class="ln">A home page plus your services and a contact or booking page.</span><span class="go">Choose Professional →</span></a>
    <a class="stp-card best" href="https://whop.com/checkout/plan_kayas42uF3j2w/" style="--sd:.12s"><em>Recommended</em><small>4–7 pages</small><b>Premium</b><span class="pr"><sup>$</sup>994</span><span class="ln">A full business site: services, about, gallery, pricing and more.</span><span class="go">Choose Premium →</span></a>
  </div>
  <a class="stp-add" data-direct href="https://whop.com/checkout/plan_BPpCHOeJEhkd4/"><span><small>Add-on · for sites we built</small><b>Website Care Plan</b><span class="ln">One change request a month. Cancel anytime.</span></span><span class="pr"><sup>$</sup>48<i>/mo</i></span></a>
  <p class="stp-sub" style="margin-top:18px">Not sure which one? <a href="' + '{{S:zs-about}}' + '#contact">Send us a short brief</a> and we will recommend one before you pay. Want to see it first? If you want, we will build a free 1-page preview of your site before you pay.</p>
</div></div>'''
TOGGLES = ('<button class="tg" data-tg="light" aria-pressed="false" aria-label="White mode"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><span class="lbl">White mode</span><span class="sw"></span></button>'
           '<button class="tg" data-tg="cursor" aria-pressed="true" aria-label="Custom cursor"><svg viewBox="0 0 24 24"><path d="M5 3l14 7-6 2-2 6z"/></svg><span class="lbl">Custom cursor</span><span class="sw"></span></button>')
def foot():
    site = ''.join(f'<li><a href="{link(k)}">{n}</a></li>' for k, n in [('home', 'Home'), ('pricing', 'Products &amp; Pricing'), ('about', 'About &amp; Contact'), ('portfolio', 'Portfolio'), ('affiliates', 'Affiliate Program'), ('help', 'Help'), ('legal', 'Legal')])
    return f'''<footer class="zf"><div class="wrap">
  <div class="zf-grid">
    <div><a class="zf-brand" href="{link('home')}"><img src="{{{{ASSETS}}}}wordmark.png" alt="Ziman Sites" width="795" height="82"></a><p>Custom websites, built to order.</p><p style="margin-top:14px"><a href="mailto:ryder@zimansites.com">ryder@zimansites.com</a></p></div>
    <div><h3>Site</h3><ul>{site}</ul></div>
    <div><h3>Founder</h3><ul><li><a href="{link('ryder')}">Ryder Ziman</a></li></ul></div>
    <div><h3>Order</h3><ul><li><a href="https://whop.com/checkout/plan_PI6FfWmjEqWBP/">Starter Website (1 page)</a></li><li><a href="https://whop.com/checkout/plan_nhAPjhAm2Hdoo/">Professional Website (2–3 pages)</a></li><li><a href="https://whop.com/checkout/plan_kayas42uF3j2w/">Premium Website (4–7 pages)</a></li><li><a data-direct href="https://whop.com/checkout/plan_BPpCHOeJEhkd4/">Website Care Plan ($48/mo)</a></li><li><a href="{link('legal')}#refund">Refund policy</a></li><li><a href="{link('legal')}">Legal</a></li></ul></div>
  </div>
  <div class="zf-base"><span>© 2026 Ziman Sites. All rights reserved.</span><span>Payments processed securely by Whop.</span></div>
</div></footer>'''
SCENES = {'ryder': 'none', 'designs': 'none', 'pricing': 'pages', 'portfolio': 'iris', 'about': 'rings', 'help': 'question', 'affiliates': 'coins', 'legal': 'shield'}   # each page's own 3D centerpiece (the ZS is Home only)
def page(title, desc, body, css='', name='page'):
    if name != 'about': body = body.replace('<div class="lslot " aria-hidden="true"></div>', '<div class="cta-space" aria-hidden="true"></div>')
    if name != 'about': body = re.sub(r'(<section class="cta" data-k=\'\{)', r'\1"lo":0,', body)
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#050506">
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{{{{ASSETS}}}}zs-draft.css">
<link rel="stylesheet" href="{{{{ASSETS}}}}zs-pages.css">
{('<style>' + css + '</style>') if css else ''}
</head>
<body data-scene="{SCENES.get(name, 'home')}" data-page="{name}"{' data-count="3"' if name == 'start' else ''}>
<script>try{{if(!sessionStorage.getItem('zs-in'))document.documentElement.classList.add('loading')}}catch(e){{document.documentElement.classList.add('loading')}}</script>
<div class="ld" role="status" aria-live="polite"><div class="ld-in"><svg class="ld-svg" viewBox="0 0 600 335" aria-hidden="true"><path class="ld-f" d="M10.62,329.34 L10.62,299.14 L178.59,63.23 L22.42,63.23 L22.42,5.66 L284.75,5.66 L284.75,35.86 L116.78,271.3 L288.53,271.3 L288.53,329.34 Z M451.13,335.0 L445.5,334.94 L439.92,334.77 L434.4,334.49 L428.94,334.09 L423.53,333.58 L418.18,332.96 L412.89,332.23 L407.65,331.38 L402.47,330.41 L397.35,329.34 L392.31,328.14 L387.39,326.8 L382.59,325.33 L377.91,323.71 L373.34,321.97 L368.89,320.08 L364.56,318.06 L360.35,315.9 L356.26,313.6 L352.29,311.17 L348.45,308.61 L344.79,305.91 L341.3,303.08 L337.98,300.11 L334.83,297.02 L331.85,293.79 L329.03,290.43 L326.39,286.94 L323.92,283.32 L321.62,279.56 L319.51,275.66 L317.62,271.59 L315.96,267.35 L314.52,262.95 L313.3,258.39 L312.3,253.66 L311.53,248.76 L310.97,243.7 L310.64,238.48 L310.53,233.08 L310.53,232.61 L310.53,232.13 L310.53,231.65 L310.53,231.16 L310.53,230.67 L310.53,230.17 L310.53,229.67 L310.53,229.16 L310.53,228.65 L310.53,228.13 L310.53,227.62 L310.55,227.14 L310.57,226.68 L310.6,226.24 L310.65,225.83 L310.7,225.44 L310.76,225.08 L310.83,224.73 L310.91,224.41 L311.0,224.12 L380.83,224.12 L380.74,224.41 L380.66,224.72 L380.59,225.05 L380.53,225.4 L380.48,225.77 L380.43,226.16 L380.4,226.56 L380.38,226.99 L380.36,227.43 L380.36,227.89 L380.36,228.36 L380.36,228.82 L380.36,229.27 L380.36,229.71 L380.36,230.14 L380.36,230.56 L380.36,230.97 L380.36,231.37 L380.36,231.76 L380.36,232.14 L380.44,235.11 L380.69,237.99 L381.1,240.78 L381.68,243.46 L382.42,246.06 L383.33,248.56 L384.41,250.97 L385.64,253.28 L387.05,255.5 L388.62,257.62 L390.35,259.64 L392.23,261.56 L394.27,263.38 L396.47,265.09 L398.82,266.7 L401.33,268.21 L403.99,269.61 L406.81,270.91 L409.78,272.1 L412.92,273.19 L416.18,274.18 L419.54,275.06 L423.01,275.84 L426.58,276.51 L430.26,277.08 L434.03,277.55 L437.92,277.91 L441.9,278.17 L446.0,278.33 L450.19,278.38 L452.9,278.36 L455.54,278.31 L458.12,278.23 L460.65,278.12 L463.11,277.97 L465.51,277.79 L467.84,277.57 L470.12,277.32 L472.34,277.04 L474.49,276.73 L476.59,276.38 L478.64,276.01 L480.65,275.61 L482.6,275.18 L484.52,274.72 L486.38,274.24 L488.2,273.72 L489.97,273.18 L491.69,272.61 L493.36,272.01 L494.99,271.39 L496.55,270.74 L498.06,270.06 L499.52,269.37 L500.91,268.65 L502.25,267.91 L503.54,267.14 L504.76,266.35 L505.93,265.53 L507.05,264.7 L508.1,263.83 L509.1,262.94 L510.05,262.02 L510.93,261.07 L511.76,260.1 L512.54,259.09 L513.26,258.06 L513.92,257.0 L514.52,255.91 L515.07,254.79 L515.56,253.64 L516.0,252.47 L516.39,251.26 L516.73,250.03 L517.01,248.77 L517.25,247.48 L517.43,246.17 L517.56,244.82 L517.64,243.45 L517.66,242.05 L517.58,239.55 L517.33,237.14 L516.92,234.83 L516.34,232.61 L515.6,230.49 L514.69,228.46 L513.62,226.53 L512.38,224.69 L510.97,222.94 L509.4,221.29 L507.69,219.71 L505.86,218.17 L503.9,216.69 L501.82,215.25 L499.61,213.86 L497.29,212.51 L494.84,211.22 L492.27,209.96 L489.57,208.76 L486.76,207.61 L483.84,206.48 L480.86,205.38 L477.8,204.29 L474.68,203.23 L471.48,202.18 L468.21,201.15 L464.88,200.14 L461.47,199.15 L457.99,198.18 L454.44,197.23 L450.84,196.28 L447.23,195.33 L443.59,194.37 L439.94,193.41 L436.27,192.45 L432.58,191.48 L428.87,190.5 L425.15,189.53 L421.4,188.54 L417.63,187.55 L413.87,186.54 L410.12,185.48 L406.39,184.37 L402.69,183.21 L399.0,182.01 L395.33,180.76 L391.67,179.46 L388.04,178.12 L384.43,176.72 L380.83,175.29 L377.28,173.79 L373.81,172.24 L370.41,170.62 L367.09,168.94 L363.85,167.21 L360.67,165.41 L357.58,163.54 L354.56,161.62 L351.62,159.64 L348.75,157.59 L345.97,155.46 L343.31,153.21 L340.76,150.85 L338.33,148.38 L336.01,145.8 L333.8,143.1 L331.7,140.28 L329.72,137.36 L327.85,134.32 L326.1,131.17 L324.48,127.89 L323.04,124.49 L321.77,120.95 L320.66,117.28 L319.73,113.48 L318.96,109.54 L318.37,105.47 L317.95,101.27 L317.69,96.94 L317.61,92.48 L317.71,87.73 L318.01,83.12 L318.52,78.64 L319.23,74.29 L320.14,70.07 L321.26,65.98 L322.58,62.03 L324.1,58.21 L325.82,54.52 L327.75,50.96 L329.86,47.53 L332.14,44.22 L334.58,41.04 L337.19,37.97 L339.96,35.03 L342.9,32.22 L346.0,29.52 L349.27,26.95 L352.7,24.5 L356.3,22.18 L360.03,19.97 L363.88,17.88 L367.85,15.91 L371.92,14.06 L376.11,12.33 L380.42,10.71 L384.83,9.21 L389.36,7.83 L394.0,6.57 L398.76,5.43 L403.62,4.4 L408.56,3.47 L413.58,2.66 L418.69,1.95 L423.89,1.36 L429.17,0.87 L434.53,0.49 L439.98,0.22 L445.51,0.05 L451.13,0.0 L456.39,0.05 L461.59,0.22 L466.73,0.49 L471.82,0.87 L476.85,1.36 L481.82,1.95 L486.74,2.66 L491.6,3.47 L496.4,4.4 L501.15,5.43 L505.81,6.57 L510.36,7.85 L514.79,9.25 L519.12,10.79 L523.32,12.44 L527.42,14.23 L531.4,16.14 L535.27,18.18 L539.03,20.35 L542.67,22.65 L546.18,25.07 L549.53,27.61 L552.73,30.28 L555.77,33.07 L558.65,35.98 L561.38,39.01 L563.96,42.17 L566.37,45.45 L568.64,48.85 L570.74,52.37 L572.67,56.03 L574.39,59.81 L575.92,63.73 L577.24,67.77 L578.35,71.95 L579.26,76.27 L579.97,80.71 L580.48,85.29 L580.79,90.0 L580.89,94.84 L580.89,100.5 L512.47,100.5 L512.47,96.73 L512.4,94.22 L512.17,91.78 L511.79,89.42 L511.26,87.14 L510.58,84.93 L509.75,82.8 L508.77,80.74 L507.64,78.76 L506.36,76.85 L504.92,75.02 L503.35,73.27 L501.66,71.59 L499.84,69.98 L497.9,68.45 L495.84,67.0 L493.66,65.62 L491.35,64.32 L488.92,63.09 L486.37,61.94 L483.69,60.87 L480.91,59.88 L478.03,59.0 L475.06,58.22 L471.99,57.54 L468.83,56.97 L465.57,56.51 L462.22,56.14 L458.78,55.88 L455.24,55.73 L451.61,55.68 L447.7,55.71 L443.91,55.83 L440.25,56.02 L436.7,56.28 L433.26,56.62 L429.95,57.03 L426.75,57.53 L423.67,58.09 L420.71,58.73 L417.87,59.45 L415.15,60.24 L412.57,61.1 L410.11,62.03 L407.79,63.04 L405.6,64.11 L403.54,65.25 L401.62,66.47 L399.83,67.75 L398.17,69.11 L396.64,70.54 L395.25,72.03 L394.0,73.57 L392.91,75.16 L391.96,76.8 L391.15,78.5 L390.49,80.25 L389.98,82.05 L389.62,83.9 L389.4,85.8 L389.32,87.76 L389.41,89.99 L389.65,92.13 L390.07,94.19 L390.65,96.18 L391.39,98.08 L392.3,99.91 L393.37,101.65 L394.61,103.31 L396.01,104.9 L397.58,106.4 L399.29,107.84 L401.13,109.25 L403.09,110.62 L405.17,111.95 L407.37,113.24 L409.7,114.49 L412.15,115.71 L414.72,116.89 L417.41,118.03 L420.23,119.14 L423.14,120.21 L426.13,121.26 L429.18,122.29 L432.31,123.29 L435.5,124.27 L438.77,125.22 L442.11,126.16 L445.52,127.06 L449.0,127.95 L452.55,128.81 L456.14,129.67 L459.76,130.55 L463.39,131.44 L467.04,132.36 L470.71,133.29 L474.4,134.25 L478.11,135.22 L481.84,136.21 L485.59,137.22 L489.35,138.25 L493.12,139.3 L496.86,140.4 L500.59,141.53 L504.3,142.7 L507.99,143.91 L511.66,145.15 L515.31,146.44 L518.95,147.76 L522.56,149.12 L526.15,150.51 L529.7,151.96 L533.18,153.49 L536.57,155.08 L539.89,156.74 L543.14,158.48 L546.31,160.28 L549.41,162.16 L552.43,164.1 L555.37,166.12 L558.24,168.21 L561.01,170.38 L563.67,172.65 L566.22,175.02 L568.66,177.49 L570.98,180.06 L573.19,182.73 L575.28,185.5 L577.26,188.36 L579.13,191.33 L580.89,194.39 L582.5,197.57 L583.94,200.87 L585.22,204.29 L586.32,207.83 L587.26,211.5 L588.02,215.29 L588.62,219.2 L589.04,223.23 L589.3,227.39 L589.38,231.67 L589.2,238.98 L588.66,245.99 L587.77,252.72 L586.51,259.15 L584.9,265.29 L582.93,271.13 L580.59,276.69 L577.91,281.95 L574.86,286.92 L571.45,291.59 L567.73,296.0 L563.75,300.16 L559.5,304.08 L554.99,307.75 L550.22,311.17 L545.18,314.35 L539.88,317.29 L534.31,319.98 L528.48,322.42 L522.38,324.62 L516.06,326.59 L509.57,328.36 L502.89,329.91 L496.03,331.26 L489.0,332.4 L481.78,333.34 L474.39,334.07 L466.82,334.58 L459.07,334.9 L451.13,335.0 Z"/><path class="ld-o" pathLength="1" d="M10.62,329.34 L10.62,299.14 L178.59,63.23 L22.42,63.23 L22.42,5.66 L284.75,5.66 L284.75,35.86 L116.78,271.3 L288.53,271.3 L288.53,329.34 Z M451.13,335.0 L445.5,334.94 L439.92,334.77 L434.4,334.49 L428.94,334.09 L423.53,333.58 L418.18,332.96 L412.89,332.23 L407.65,331.38 L402.47,330.41 L397.35,329.34 L392.31,328.14 L387.39,326.8 L382.59,325.33 L377.91,323.71 L373.34,321.97 L368.89,320.08 L364.56,318.06 L360.35,315.9 L356.26,313.6 L352.29,311.17 L348.45,308.61 L344.79,305.91 L341.3,303.08 L337.98,300.11 L334.83,297.02 L331.85,293.79 L329.03,290.43 L326.39,286.94 L323.92,283.32 L321.62,279.56 L319.51,275.66 L317.62,271.59 L315.96,267.35 L314.52,262.95 L313.3,258.39 L312.3,253.66 L311.53,248.76 L310.97,243.7 L310.64,238.48 L310.53,233.08 L310.53,232.61 L310.53,232.13 L310.53,231.65 L310.53,231.16 L310.53,230.67 L310.53,230.17 L310.53,229.67 L310.53,229.16 L310.53,228.65 L310.53,228.13 L310.53,227.62 L310.55,227.14 L310.57,226.68 L310.6,226.24 L310.65,225.83 L310.7,225.44 L310.76,225.08 L310.83,224.73 L310.91,224.41 L311.0,224.12 L380.83,224.12 L380.74,224.41 L380.66,224.72 L380.59,225.05 L380.53,225.4 L380.48,225.77 L380.43,226.16 L380.4,226.56 L380.38,226.99 L380.36,227.43 L380.36,227.89 L380.36,228.36 L380.36,228.82 L380.36,229.27 L380.36,229.71 L380.36,230.14 L380.36,230.56 L380.36,230.97 L380.36,231.37 L380.36,231.76 L380.36,232.14 L380.44,235.11 L380.69,237.99 L381.1,240.78 L381.68,243.46 L382.42,246.06 L383.33,248.56 L384.41,250.97 L385.64,253.28 L387.05,255.5 L388.62,257.62 L390.35,259.64 L392.23,261.56 L394.27,263.38 L396.47,265.09 L398.82,266.7 L401.33,268.21 L403.99,269.61 L406.81,270.91 L409.78,272.1 L412.92,273.19 L416.18,274.18 L419.54,275.06 L423.01,275.84 L426.58,276.51 L430.26,277.08 L434.03,277.55 L437.92,277.91 L441.9,278.17 L446.0,278.33 L450.19,278.38 L452.9,278.36 L455.54,278.31 L458.12,278.23 L460.65,278.12 L463.11,277.97 L465.51,277.79 L467.84,277.57 L470.12,277.32 L472.34,277.04 L474.49,276.73 L476.59,276.38 L478.64,276.01 L480.65,275.61 L482.6,275.18 L484.52,274.72 L486.38,274.24 L488.2,273.72 L489.97,273.18 L491.69,272.61 L493.36,272.01 L494.99,271.39 L496.55,270.74 L498.06,270.06 L499.52,269.37 L500.91,268.65 L502.25,267.91 L503.54,267.14 L504.76,266.35 L505.93,265.53 L507.05,264.7 L508.1,263.83 L509.1,262.94 L510.05,262.02 L510.93,261.07 L511.76,260.1 L512.54,259.09 L513.26,258.06 L513.92,257.0 L514.52,255.91 L515.07,254.79 L515.56,253.64 L516.0,252.47 L516.39,251.26 L516.73,250.03 L517.01,248.77 L517.25,247.48 L517.43,246.17 L517.56,244.82 L517.64,243.45 L517.66,242.05 L517.58,239.55 L517.33,237.14 L516.92,234.83 L516.34,232.61 L515.6,230.49 L514.69,228.46 L513.62,226.53 L512.38,224.69 L510.97,222.94 L509.4,221.29 L507.69,219.71 L505.86,218.17 L503.9,216.69 L501.82,215.25 L499.61,213.86 L497.29,212.51 L494.84,211.22 L492.27,209.96 L489.57,208.76 L486.76,207.61 L483.84,206.48 L480.86,205.38 L477.8,204.29 L474.68,203.23 L471.48,202.18 L468.21,201.15 L464.88,200.14 L461.47,199.15 L457.99,198.18 L454.44,197.23 L450.84,196.28 L447.23,195.33 L443.59,194.37 L439.94,193.41 L436.27,192.45 L432.58,191.48 L428.87,190.5 L425.15,189.53 L421.4,188.54 L417.63,187.55 L413.87,186.54 L410.12,185.48 L406.39,184.37 L402.69,183.21 L399.0,182.01 L395.33,180.76 L391.67,179.46 L388.04,178.12 L384.43,176.72 L380.83,175.29 L377.28,173.79 L373.81,172.24 L370.41,170.62 L367.09,168.94 L363.85,167.21 L360.67,165.41 L357.58,163.54 L354.56,161.62 L351.62,159.64 L348.75,157.59 L345.97,155.46 L343.31,153.21 L340.76,150.85 L338.33,148.38 L336.01,145.8 L333.8,143.1 L331.7,140.28 L329.72,137.36 L327.85,134.32 L326.1,131.17 L324.48,127.89 L323.04,124.49 L321.77,120.95 L320.66,117.28 L319.73,113.48 L318.96,109.54 L318.37,105.47 L317.95,101.27 L317.69,96.94 L317.61,92.48 L317.71,87.73 L318.01,83.12 L318.52,78.64 L319.23,74.29 L320.14,70.07 L321.26,65.98 L322.58,62.03 L324.1,58.21 L325.82,54.52 L327.75,50.96 L329.86,47.53 L332.14,44.22 L334.58,41.04 L337.19,37.97 L339.96,35.03 L342.9,32.22 L346.0,29.52 L349.27,26.95 L352.7,24.5 L356.3,22.18 L360.03,19.97 L363.88,17.88 L367.85,15.91 L371.92,14.06 L376.11,12.33 L380.42,10.71 L384.83,9.21 L389.36,7.83 L394.0,6.57 L398.76,5.43 L403.62,4.4 L408.56,3.47 L413.58,2.66 L418.69,1.95 L423.89,1.36 L429.17,0.87 L434.53,0.49 L439.98,0.22 L445.51,0.05 L451.13,0.0 L456.39,0.05 L461.59,0.22 L466.73,0.49 L471.82,0.87 L476.85,1.36 L481.82,1.95 L486.74,2.66 L491.6,3.47 L496.4,4.4 L501.15,5.43 L505.81,6.57 L510.36,7.85 L514.79,9.25 L519.12,10.79 L523.32,12.44 L527.42,14.23 L531.4,16.14 L535.27,18.18 L539.03,20.35 L542.67,22.65 L546.18,25.07 L549.53,27.61 L552.73,30.28 L555.77,33.07 L558.65,35.98 L561.38,39.01 L563.96,42.17 L566.37,45.45 L568.64,48.85 L570.74,52.37 L572.67,56.03 L574.39,59.81 L575.92,63.73 L577.24,67.77 L578.35,71.95 L579.26,76.27 L579.97,80.71 L580.48,85.29 L580.79,90.0 L580.89,94.84 L580.89,100.5 L512.47,100.5 L512.47,96.73 L512.4,94.22 L512.17,91.78 L511.79,89.42 L511.26,87.14 L510.58,84.93 L509.75,82.8 L508.77,80.74 L507.64,78.76 L506.36,76.85 L504.92,75.02 L503.35,73.27 L501.66,71.59 L499.84,69.98 L497.9,68.45 L495.84,67.0 L493.66,65.62 L491.35,64.32 L488.92,63.09 L486.37,61.94 L483.69,60.87 L480.91,59.88 L478.03,59.0 L475.06,58.22 L471.99,57.54 L468.83,56.97 L465.57,56.51 L462.22,56.14 L458.78,55.88 L455.24,55.73 L451.61,55.68 L447.7,55.71 L443.91,55.83 L440.25,56.02 L436.7,56.28 L433.26,56.62 L429.95,57.03 L426.75,57.53 L423.67,58.09 L420.71,58.73 L417.87,59.45 L415.15,60.24 L412.57,61.1 L410.11,62.03 L407.79,63.04 L405.6,64.11 L403.54,65.25 L401.62,66.47 L399.83,67.75 L398.17,69.11 L396.64,70.54 L395.25,72.03 L394.0,73.57 L392.91,75.16 L391.96,76.8 L391.15,78.5 L390.49,80.25 L389.98,82.05 L389.62,83.9 L389.4,85.8 L389.32,87.76 L389.41,89.99 L389.65,92.13 L390.07,94.19 L390.65,96.18 L391.39,98.08 L392.3,99.91 L393.37,101.65 L394.61,103.31 L396.01,104.9 L397.58,106.4 L399.29,107.84 L401.13,109.25 L403.09,110.62 L405.17,111.95 L407.37,113.24 L409.7,114.49 L412.15,115.71 L414.72,116.89 L417.41,118.03 L420.23,119.14 L423.14,120.21 L426.13,121.26 L429.18,122.29 L432.31,123.29 L435.5,124.27 L438.77,125.22 L442.11,126.16 L445.52,127.06 L449.0,127.95 L452.55,128.81 L456.14,129.67 L459.76,130.55 L463.39,131.44 L467.04,132.36 L470.71,133.29 L474.4,134.25 L478.11,135.22 L481.84,136.21 L485.59,137.22 L489.35,138.25 L493.12,139.3 L496.86,140.4 L500.59,141.53 L504.3,142.7 L507.99,143.91 L511.66,145.15 L515.31,146.44 L518.95,147.76 L522.56,149.12 L526.15,150.51 L529.7,151.96 L533.18,153.49 L536.57,155.08 L539.89,156.74 L543.14,158.48 L546.31,160.28 L549.41,162.16 L552.43,164.1 L555.37,166.12 L558.24,168.21 L561.01,170.38 L563.67,172.65 L566.22,175.02 L568.66,177.49 L570.98,180.06 L573.19,182.73 L575.28,185.5 L577.26,188.36 L579.13,191.33 L580.89,194.39 L582.5,197.57 L583.94,200.87 L585.22,204.29 L586.32,207.83 L587.26,211.5 L588.02,215.29 L588.62,219.2 L589.04,223.23 L589.3,227.39 L589.38,231.67 L589.2,238.98 L588.66,245.99 L587.77,252.72 L586.51,259.15 L584.9,265.29 L582.93,271.13 L580.59,276.69 L577.91,281.95 L574.86,286.92 L571.45,291.59 L567.73,296.0 L563.75,300.16 L559.5,304.08 L554.99,307.75 L550.22,311.17 L545.18,314.35 L539.88,317.29 L534.31,319.98 L528.48,322.42 L522.38,324.62 L516.06,326.59 L509.57,328.36 L502.89,329.91 L496.03,331.26 L489.0,332.4 L481.78,333.34 L474.39,334.07 L466.82,334.58 L459.07,334.9 L451.13,335.0 Z"/></svg><p class="ld-row"><span>Ziman Sites</span><span><span class="ld-n">0</span>%</span></p><div class="ld-bar"><i></i></div></div></div>
<div class="zs-bg" aria-hidden="true"></div>
{nav(name)}
<main>
{body}
</main>
{foot()}
<p class="draft">Draft · {name}</p>
<script src="{{{{THREE}}}}" defer></script>
<script src="{{{{ASSETS}}}}zs-draft.js" defer></script>
<script src="{{{{ASSETS}}}}smooth.js" defer></script>
<script src="{{{{ASSETS}}}}zs-draft-page.js" defer></script>
<script src="{{{{ASSETS}}}}zs-pages.js" defer></script>
</body>
</html>
'''

# ---------------- Pricing ----------------
WHOP = {'starter': 'https://whop.com/checkout/plan_PI6FfWmjEqWBP/', 'professional': 'https://whop.com/checkout/plan_nhAPjhAm2Hdoo/', 'premium': 'https://whop.com/checkout/plan_kayas42uF3j2w/'}
TIERS = [('starter', 'Starter', 284, '1 page', '1-page interactive website', 'A single page that introduces your business and gets people in touch.'),
         ('professional', 'Professional', 568, '2–3 pages', '2–3-page interactive website', 'A home page plus your services and a contact or booking page.'),
         ('premium', 'Premium', 994, '4–7 pages', '4–7-page interactive website', 'A full business site: services, about, gallery, pricing and more.')]
EVERY = ['Interactive, animated website experience', 'Mobile-friendly design tailored to your industry', 'Three rounds of refinement with you',
         'Fast turnaround: on time, or a full refund', 'First-year domain paid by us when under $20', 'Fully handed over to you: yours to own',
         'Tool connections included: forms, bookings, checkout and more']
TOOLS = [('Contact &amp; quote forms', 'Messages go straight to your email inbox.', '<path d="M4 5h16v12H8l-4 3z"/><path d="M8 10h8M8 13h5"/>'),
         ('Bookings', 'A Calendly or Cal.com booking calendar, right on your page.', '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
         ('Payments', 'Checkout buttons through Whop or Stripe.', '<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M6 15h4"/>'),
         ('Email sign-ups', 'A newsletter form connected to Mailchimp or Kit.', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
         ('Maps, reviews &amp; video', 'Google Maps, Google reviews, YouTube or Instagram content.', '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
         ('Smart page setup', 'Clean page addresses, redirects and spam protection for forms.', '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>')]
PRICING_CSS = '''
/* pricing draft */
.pr-hero{min-height:calc(100 * var(--vh, 1vh));display:grid;align-items:center;padding-block:calc(var(--navh) + 30px) 50px;position:relative}
.pr-hero h1{font-size:clamp(2.6rem,min(6.4vw,11vh),6.4rem);max-width:12ch}
.pr-hero .col{max-width:min(600px,52%)}
.pick{margin-top:30px;padding:24px;border-radius:24px;background:var(--glass);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px var(--line);display:grid;gap:16px}
.pick label{display:flex;justify-content:space-between;align-items:baseline;font-weight:600}
.pick label output{font:500 12.5px var(--m);letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}
.pick input{width:100%;accent-color:#fff;height:24px}
.ticks7{display:flex;justify-content:space-between;font:500 12px var(--m);color:var(--mut);padding:0 4px;margin-top:-8px}
.pick-out{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:14px}
.pick-out b{display:block;font:800 clamp(2.6rem,5vw,4rem)/1 var(--d);letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.pick-out > div > span{font:500 12px var(--m);letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}
.pick-out b span{font:inherit;letter-spacing:inherit;color:inherit}
@media (max-width:760px){.pr-hero .col{max-width:none}.pr-hero{align-items:end}}
.tiers-sec{padding-block:calc(var(--navh) + 30px) 80px}
.tiers-sec h2,.inc h2,.tools h2{font-size:clamp(2.2rem,5vw,4.4rem);text-align:center}
.tiers-sec .lede,.tools .lede{text-align:center;margin:16px auto 0}
.tier .pop{position:absolute;right:18px;top:18px;padding:6px 11px;border-radius:99px;background:#fff;color:#050506;font:700 11px/1 var(--d);letter-spacing:.14em;text-transform:uppercase}
.tier .sub{color:var(--mut);font-size:.94rem}
.fine{text-align:center;color:var(--mut);font-size:.86rem;max-width:72ch;margin:26px auto 0}
.fine a,.note a{color:#fff}
.inc{padding-block:80px}
.inc-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;margin-top:40px}
@media (max-width:760px){.inc-grid{grid-template-columns:minmax(0,1fr)}}
.inc-card{padding:28px;border-radius:26px;background:var(--glass);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px var(--line)}
.inc-card h3{font-size:1.3rem;letter-spacing:-.02em;margin-bottom:16px;display:flex;align-items:center;gap:12px}
.inc-card h3 i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:14px;background:#fff;color:#050506}
.inc-card.no h3 i{background:transparent;color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.5)}
.inc-card ul{list-style:none;margin:0;padding:0;display:grid;gap:12px;color:rgba(255,255,255,.82)}
.inc-card li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px}
.inc-card li::before{content:"";width:6px;height:6px;margin-top:9px;border-radius:50%;background:#fff;box-shadow:0 0 10px #fff}
.inc-card.no li::before{background:transparent;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.5)}
.step .when{display:block;margin-top:6px;font:500 12px var(--m);letter-spacing:.08em;text-transform:uppercase;color:#fff}
.note{margin-top:18px;padding:16px 18px;border-radius:16px;font-size:.92rem;color:var(--mut);box-shadow:inset 0 0 0 1px var(--line)}
.note b{color:#fff}
.tools{padding-block:80px}
.tgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:40px}
@media (max-width:900px){.tgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:560px){.tgrid{grid-template-columns:minmax(0,1fr)}}
.tool{position:relative;padding:26px;border-radius:24px;background:var(--glass);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px var(--line);display:grid;gap:10px;align-content:start;overflow:hidden;transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .4s}
.tool::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .4s;background:radial-gradient(260px circle at var(--lx,50%) var(--ly,50%),rgba(255,255,255,.12),transparent 60%)}
@media (hover:hover){.tool:hover{transform:translateY(-6px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.45)}.tool:hover::after{opacity:1}}
.tool .n{font:500 12px var(--m);letter-spacing:.08em;color:var(--mut)}
.tool svg{width:34px;height:34px;fill:none;stroke:#fff;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.tool h3{font-size:1.15rem;letter-spacing:-.02em}
.tool p{color:var(--mut);font-size:.94rem}
.tools .note{max-width:820px;margin:24px auto 0}
'''
def pricing():
    def tier(i, k, name, price, size, line, desc):
        items = ''.join(f'<li>{x}</li>' for x in [line] + EVERY)
        best = ' best' if k == 'premium' else ''          # Ryder, Dec 10: "Recommended" on Premium (was "Most popular" on Professional)
        pop = '<span class="pop">Recommended</span>' if k == 'premium' else ''
        cls = 'btn' if k == 'premium' else 'btn ghost'
        return (f'<div class="tier rv{best}" style="--dl:{i * .1:.1f}s">{pop}<small>{size}</small><h3>{name}</h3><p class="amt"><sup>$</sup>{price}<span>once</span></p>'
                f'<p class="sub">{desc}</p><ul>{items}</ul><a class="{cls}" href="{WHOP[k]}">Choose {name} · ${price}</a></div>')
    tiers = ''.join(tier(i, *t) for i, t in enumerate(TIERS))
    picks = ''.join(f'<button type="button" data-n="{n}" data-pg="{size}" data-price="{price}" data-url="{WHOP[k]}" aria-pressed="{str(k == "professional").lower()}">{n}</button>' for k, n, price, size, line, desc in TIERS)
    receipt = (f'<div class="rc-wrap"><div class="rc-side"><p class="lede">Pick a package and the printer runs your receipt. Every line is on it, including what is not.</p>'
               f'<div class="rc-pick" role="group" aria-label="Package">{picks}</div>'
               f'<div class="rc-row"><a class="btn" id="rc-go" href="{WHOP["professional"]}">Choose Professional · $568</a><button class="rc-tear" type="button">Tear it off</button></div>'
               '<p class="rc-note">Or pull the receipt down to tear it off.</p></div>'
               '<div class="rc-printer"><div class="rc-head"><span class="rc-led"></span><span class="rc-brand">ZIMAN SITES</span><span class="rc-btn" aria-hidden="true"></span><span class="rc-slot" aria-hidden="true"></span></div>'
               '<div class="rc-feed"><div class="rc-paper" id="rc-paper" aria-hidden="true"></div></div></div></div>')
    tools = ''.join(f'<div class="tool rv" style="--dl:{i * .06:.2f}s"><span class="n">{i + 1:02d}</span><svg viewBox="0 0 24 24" aria-hidden="true">{svg}</svg><h3>{t}</h3><p>{d}</p></div>' for i, (t, d, svg) in enumerate(TOOLS))
    body = f'''<section class="ch pr-hero"{K({"lx": .27, "ly": 0, "ls": .5, "lrx": .12, "lry": -.6, "dust": .5}, {"lx": 0, "ly": .3, "ls": .5})}>
  <div class="lslot r" aria-hidden="true"></div>
  <div class="wrap"><div class="col">
    <p class="k">Pricing</p>
    <h1 data-split>Three packages. Honest prices.</h1>
    <p class="lede" style="margin-top:20px">One clear price, paid once. Nothing hidden in the small print.</p>
    <div class="pick" id="pick">
      <label for="pages">How many pages do you need? <output id="pages-o">1 page</output></label>
      <input id="pages" type="range" min="1" max="7" step="1" value="1">
      <div class="ticks7" aria-hidden="true"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span></div>
      <div class="pick-out"><div><span id="pick-name">Starter</span><b>$<span id="pick-price">284</span></b></div><a class="btn" id="pick-go" href="{WHOP['starter']}">Choose Starter</a></div>
    </div>
  </div></div>
</section>

<section class="tiers-sec wrap"{K({"lx": 0, "ly": .62, "ls": .3, "lry": 5.6, "lo": 0, "dust": .35})}>
  <p class="k" style="display:flex;justify-content:center">The packages</p>
  <h2 style="margin-top:14px" data-split>Pick a size. Pay once.</h2>
  <p class="lede">Every package gets custom design, motion, mobile polish and three rounds of refinement.</p>
  <div class="tiers">{tiers}</div>
  <a class="zs-add rv" data-direct href="https://whop.com/checkout/plan_BPpCHOeJEhkd4/"><span class="za-t"><small>Optional add-on</small><b>Website Care Plan</b><span class="ln">After delivery, send us one change request every month: new text, photos, prices or hours, or a fix. Cancel anytime.</span></span><span class="za-p"><b><sup>$</sup>48</b><i>/ month</i></span><span class="za-go">Add the Care Plan →</span></a>
  <p class="fine">One-time payment, no subscription. Hosting is not included, and maintenance after delivery comes only with the optional Care Plan ($48 a month, one change request each month, cancel anytime). Domains costing $20 or more carry a 20% markup on the registrar's cost. Extras like domain fees or more pages are quoted first and paid by a separate Whop invoice. See the <a href="{link('legal')}">terms</a>.</p>
</section>

<section class="inc wrap"{K({"lx": 0, "ly": .62, "ls": .3, "lry": 5.6, "lo": 0, "dust": .35})}>
  <p class="k" style="display:flex;justify-content:center">What's in the price</p>
  <h2 style="margin-top:14px" data-split>No surprises.</h2>
  {receipt}
  <div class="inc-grid sr-only">
    <div class="inc-card rv"><h3><i>✓</i>Included</h3><ul><li>The design and code for your website</li><li>All three stages: concept, iteration, final delivery</li><li>Domain registration once you approve our quote</li><li>First year of the domain paid by us if under $20.00 USD</li></ul></div>
    <div class="inc-card no rv" style="--dl:.1s"><h3><i>–</i>Not included</h3><ul><li>Hosting. You choose where the site lives</li><li>Maintenance and updates after final delivery, unless you add the optional Care Plan ($48 a month)</li><li>Domain renewal after the first year</li><li>Domains costing $20 or more carry a 20% markup on the registrar's cost, paid by a separate Whop invoice once you approve the quote</li></ul></div>
  </div>
</section>

<section class="ch" id="process"{K({"lx": .27, "ly": 0, "ls": .5, "lrx": .2, "lry": -.45}, {"lx": 0, "ly": .29, "ls": .32})}>
  <div class="lslot r" aria-hidden="true"></div>
  <div class="wrap"><div class="col">
    <p class="k">Our refinement process</p>
    <h2 class="sw" data-sw>Three rounds to get your site exactly right.</h2>
    <div class="steps3">
      <div class="step" data-step="0"><em>01</em><span><b>Initial concept</b>Once we have your specifications, we develop a first draft for your review.<i class="when" style="font-style:normal">You reply within 72h</i></span></div>
      <div class="step" data-step="1"><em>02</em><span><b>Second iteration</b>We build your first round of feedback into a refined second version.<i class="when" style="font-style:normal">You reply within 72h</i></span></div>
      <div class="step" data-step="2"><em>03</em><span><b>Final delivery</b>After your final round of revisions, we polish and deliver the completed project.<i class="when" style="font-style:normal">Delivered on time, guaranteed</i></span></div>
    </div>
    <p class="note"><b>Full refund if we miss the deadline.</b> Applies when you reply to each feedback request within 72 hours. <a href="{link('legal')}#refund">Refund policy</a></p>
    <p class="note"><b>Want to see it first?</b> If you want, we will build a free 1-page preview of your site before you pay. <a href="{link('about')}#contact">Ask for a preview</a></p>
  </div></div>
</section>

<section class="tools wrap"{K({"lx": 0, "ly": .62, "ls": .3, "lry": 6.2, "lo": 0, "dust": .35})}>
  <p class="k" style="display:flex;justify-content:center">Tool connections</p>
  <h2 style="margin-top:14px" data-split>The tools you need, included.</h2>
  <p class="lede">Every package includes connecting these proven tools to your website, at no extra cost. Each tool runs on your own account, under its own terms and fees.</p>
  <div class="tgrid">{tools}</div>
  <p class="note"><b>What we don't build:</b> user accounts or logins, member areas, custom databases that store your customers' details, admin dashboards, or full online stores with inventory. <a href="{link('legal')}#scope">Scope of work</a></p>
</section>

<section class="cta"{K({"lx": 0, "ly": .16, "ls": .62, "lry": 6.28, "dust": .6}, {"ly": .2}, at='last')}>
  <div class="lslot " aria-hidden="true"></div>
  <div class="wrap"><p class="k" style="display:flex;justify-content:center;margin-bottom:16px">Need something else?</p><h2 data-split>Bigger projects, scoped to you.</h2><p class="lede" style="margin:20px auto 0;text-align:center">Need more than seven pages, or something that is not on our list? Tell us what you need and we will let you know if we can build it, and quote it.</p>
    <div class="actions"><a class="btn" href="{link('about')}#contact">Get a custom quote</a><a class="btn ghost" href="{{{{P:}}}}#start">Send a website brief</a></div></div>
</section>
<script>
// pricing: the page slider picks the package and its price; tool cards light up under the pointer
document.addEventListener('DOMContentLoaded', () => {{
  const T = {J([[n, p, WHOP[k]] for k, n, p, *_ in TIERS])}, r = document.getElementById('pages'), $ = id => document.getElementById(id);
  let shown = 284;
  const upd = () => {{ const n = +r.value, t = n === 1 ? T[0] : n <= 3 ? T[1] : T[2]; $('pages-o').textContent = n + (n > 1 ? ' pages' : ' page');
    dispatchEvent(new CustomEvent('zs:count', {{ detail: n }})); $('pick-name').textContent = t[0]; $('pick-go').textContent = 'Choose ' + t[0]; $('pick-go').href = t[2];
    const from = shown, to = t[1], t0 = performance.now(); shown = to;
    const step = now => {{ const k = Math.min(1, (now - t0) / 500), e = 1 - Math.pow(1 - k, 3); $('pick-price').textContent = Math.round(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); }}; requestAnimationFrame(step); }};
  r.addEventListener('input', upd); upd();
  if (matchMedia('(hover: hover)').matches) document.querySelectorAll('.tool').forEach(c => c.addEventListener('pointermove', e => {{ const b = c.getBoundingClientRect(); c.style.setProperty('--lx', e.clientX - b.left + 'px'); c.style.setProperty('--ly', e.clientY - b.top + 'px'); }}));
}});
</script>'''
    return page('Ziman Sites — Pricing Draft', 'Draft of the new Ziman Sites pricing page.', body, PRICING_CSS, 'pricing')

(ROOT / 'src/samples/zs-pricing.html').write_text(pricing())
print('wrote zs-pricing')


# ---------------- Portfolio ----------------
DEMOS = [('joule', 'Joule', 'Products &amp; E-commerce', '7 pages · Premium $994', 'Real 3D cans float on a glowing charging dock, one scroll flies the can up close, and a full shop with a cart and a build-your-own 12-pack.', 21, '#ff2e8a'),
         ('aurel', 'Aurel', 'Products &amp; E-commerce', '1 page · Starter $284', 'A headphone launch: one scroll brings the headphones up through the name, with specs pinned to the corners and a glass pre-order bar.', 20, '#ececec'),
         ('synthra', 'Synthra', 'Technology &amp; IT', '1 page · Starter $284', 'A slow 4K drift through space plays behind the whole page as you scroll, and a live AI agent you can give tasks to.', 20, '#8f7bff'),
         ('ember-roast', 'Ember Roast', 'Local Services', '1 page · Starter $284', 'A real 3D cup: pick a drink and it is poured live, latte art and all, and you can stir the foam or spin the cup. Then one scroll runs Tuesday\'s roast, plus sliding photo cards and a drink builder.', 25, '#d9884a'),
         ('afterglow', 'Afterglow', 'Service Businesses', '1 page · Starter $284', 'Neon buttons that glow under your cursor, a real map of the service area, and a booking pop-up that opens right over the page.', 20, '#ff2e63'),
         ('ironpath', 'Ironpath', 'Fitness &amp; Wellness', '1 page · Starter $284', 'The headline is up right away while three knurled steel rings close beside it, one for each phase of a 12-week block, plus a live week builder.', 27, '#a3e635'),
         ('deduction', 'Facet', 'Creators &amp; Education', '1 page · Starter $284', 'Real 4K footage of a glossy bubble plays as you scroll, all the way down the page. Plus a sideways project reel and a live-coding playground.', 20, '#67e8f9')]
# Every demo, by package (Ryder, Dec 9: 21 demos, 7 per package). (slug, name, industry, package, pages, what it shows, shot version, accent, path)
# The old demos live at /samples/<slug>; the new ones at /newsamples/<slug>. Page counts are the home page only until the extra pages are built.
PKG = {'premium': 'Premium $994', 'pro': 'Professional $568', 'starter': 'Starter $284'}
ALL = [
  ('joule', 'Joule', 'Energy drinks', 'premium', 7, 'Real 3D cans on a glowing dock, a full shop with a cart and a build-your-own 12-pack.', 21, '#ff2e8a', 'samples'),
  ('ember-roast', 'Ember Roast', 'Coffee bar', 'premium', 7, 'A twelve-seat coffee bar in Toronto that roasts in the back room.', 3, '#d9884a', 'samples'),
  ('ostra', 'Ostra', 'Seafood restaurant', 'premium', 7, 'Six courses timed to the tide on the coast of Galicia, one sitting a night.', 3, '#7fb8c9', 'newsamples'),
  ('halden', 'Halden', 'Architecture studio', 'premium', 7, 'Houses and cabins for the Norwegian coast, drawn to the millimetre.', 3, '#d9d4ca', 'newsamples'),
  ('meridian', 'Meridian', 'Luxury watchmaker', 'premium', 7, 'One hand-wound calibre, assembled by a single watchmaker, five references made to order.', 3, '#c9a96b', 'newsamples'),
  ('casa-lumen', 'Casa Lumen', 'Boutique hotel', 'premium', 7, 'Nine rooms cut into a cliff above the sea, a terrace that follows the sun.', 3, '#e2b25c', 'newsamples'),
  ('solstice', 'Solstice', 'Music festival', 'premium', 7, 'Three nights on a dry lake in Nevada, from sunset to the longest day of the year.', 3, '#ff7a3d', 'newsamples'),
  ('grain', 'GRAIN', 'Streetwear', 'pro', 3, 'A Rotterdam label dropping eleven heavyweight pieces a season.', 3, '#e8e8e8', 'newsamples'),
  ('dew-theory', 'Dew Theory', 'Skincare', 'pro', 3, 'Serums with honest percentages on the label, measured in the lab.', 3, '#f2b8a8', 'newsamples'),
  ('still', 'Still', 'Pilates studio', 'pro', 3, 'Reformer, mat and breath classes for eight people at a time in Lisbon.', 4, '#c8b6a0', 'newsamples'),
  ('sentinel', 'Sentinel', 'Cybersecurity', 'pro', 3, 'A 24/7 security team that watches every laptop, server and cloud account.', 3, '#5ee1ff', 'newsamples'),
  ('hush', 'Hush', 'Dental studio', 'pro', 3, 'Quiet rooms, prices said out loud, and visits that run on time.', 3, '#9cc7b5', 'newsamples'),
  ('sete', 'Sete', 'Electric bikes', 'pro', 3, 'E-bikes built in Lisbon for seven hills: build yours or book a hill test.', 3, '#ffd23f', 'newsamples'),
  ('wildtrail', 'Wildtrail', 'Expedition travel', 'pro', 3, 'Small-group expeditions to Patagonia, Iceland, Namibia and the Himalaya.', 3, '#9fd46a', 'newsamples'),
  ('aurel', 'Aurel', 'Headphones', 'starter', 1, 'Over-ear headphones that answer the city with its exact opposite.', 3, '#ececec', 'samples'),
  ('ledgerline', 'Ledgerline', 'Fintech', 'starter', 1, 'Your next 90 days of cash, drawn live so a short week shows up early.', 3, '#7cf0b4', 'newsamples'),
  ('northgate', 'Northgate', 'Luxury real estate', 'starter', 1, 'A few coastal estates on the North Shore, each shown in person by a partner.', 3, '#d8cbb0', 'newsamples'),
  ('synthra', 'Synthra', 'AI agents', 'starter', 1, 'AI agents that answer the phone and the inbox for a small business.', 3, '#8f7bff', 'samples'),
  ('afterglow', 'Afterglow', 'Car detailing', 'starter', 1, 'Paint correction and ceramic coating in Denver, or at your driveway.', 3, '#ff2e63', 'samples'),
  ('ironpath', 'Ironpath', 'Strength gym', 'starter', 1, 'Every heavy set filmed, traced and read by a coach in Pittsburgh.', 3, '#a3e635', 'samples'),
  ('deduction', 'Facet', 'Coding school', 'starter', 1, 'Evening coding classes in Bristol: the page opens as its own code and builds itself.', 3, '#67e8f9', 'samples'),
]
# the flow-through (tunnel): the top 2 of each package (Ryder, Dec 9). Each package lists Ryder's picks first.
FLOW = ['joule', 'ember-roast', 'grain', 'dew-theory', 'aurel', 'ledgerline']
# real clients only (paid and handed over): logo, name, their website, and our copy of the site we built
# The list is clients/portfolio-clients.json; only clients marked "listed" are shown. The next ones wait, ready, in
# clients/portfolio-ready/ (see clients/make-portfolio-clients.py: `publish <slug>` lists one when its deal is complete).
import json as _json
# an in-progress client's card opens its CURRENT preview (/preview/<page>), not the frozen copy (Ryder, Dec 2: 'not some blurry version')
CLIENTS = [(c['slug'], c['name'], c['domain'], c['url'], (c.get('preview') or c['work']) if c.get('progress') else c['work'], c['about'], bool(c.get('mono')), bool(c.get('progress')))
           for c in _json.loads((ROOT / 'clients/portfolio-clients.json').read_text())['clients'] if c.get('listed')]
PORT_CSS = '''
.pf-hero{min-height:calc(100 * var(--vh, 1vh));display:grid;align-items:center;padding-block:calc(var(--navh) + 30px) 50px}
.pf-hero h1{font-size:clamp(2.6rem,min(6.8vw,12vh),6.8rem);max-width:12ch}
.pf-hero .col{max-width:min(620px,54%)}
.pf-note{display:flex;gap:12px;align-items:flex-start;margin-top:24px;padding:16px 18px;border-radius:18px;background:var(--glass);box-shadow:inset 0 0 0 1px var(--line);color:var(--mut);font-size:.92rem;max-width:520px}
.pf-note b{color:#fff}
.pf-note svg{flex:none;width:22px;height:22px;fill:none;stroke:#fff;stroke-width:1.6}
@media (max-width:760px){.pf-hero .col{max-width:none}}
/* every demo: a grid of cards; the featured one is wide */
.grid-sec{padding-block:calc(var(--navh) + 30px) 80px}
.grid-sec h2,.cl-sec h2{font-size:clamp(2.2rem,5vw,4.4rem);text-align:center}
.grid-sec .lede,.cl-sec .lede{text-align:center;margin:16px auto 0}
.dgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:40px}
@media (max-width:980px){.dgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:620px){.dgrid{grid-template-columns:minmax(0,1fr)}}
.dc{--rx:0deg;--ry:0deg;position:relative;display:grid;gap:12px;align-content:start;padding:12px 12px 20px;border-radius:24px;text-decoration:none;color:#fff;background:rgba(14,20,40,.72);
  box-shadow:inset 0 0 0 1px var(--line);transform:perspective(1000px) rotateX(var(--rx)) rotateY(var(--ry));transition:transform .25s ease-out,box-shadow .4s;overflow:hidden}
.dc .shot{display:block;border-radius:14px;overflow:hidden;aspect-ratio:16/10;background:#111}
.dc .shot img{width:100%;height:100%;object-fit:cover;object-position:50% 0;transition:transform 1.2s cubic-bezier(.2,.8,.2,1),object-position 3.5s ease}
.dc .meta{display:grid;gap:6px;padding:0 6px}
.dc small{font:500 12px var(--m);letter-spacing:.08em;text-transform:uppercase;color:var(--mut)}
.dc b{font-size:1.5rem;letter-spacing:-.03em}
.dc p{color:var(--mut);font-size:.92rem}
.dc .go{font-weight:700;font-size:.92rem;color:var(--ac)}
.dc::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .4s;background:radial-gradient(300px circle at var(--lx,50%) var(--ly,50%),color-mix(in srgb,var(--ac) 22%,transparent),transparent 65%)}
@media (hover:hover){.dc:hover{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ac) 60%,transparent),0 30px 70px -35px var(--ac)}.dc:hover::after{opacity:1}.dc:hover .shot img{transform:scale(1.06);object-position:50% 100%}}
/* every demo: package tabs */
.pk{margin-top:clamp(60px,10vh,110px)}
.pk-h{font:800 clamp(2rem,4.4vw,3.8rem)/1 var(--d);letter-spacing:-.045em;text-align:center;margin-top:14px}
.pk .lede{text-align:center;margin:14px auto 0}
.pk-tabs{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:30px auto 0;padding:6px;width:max-content;max-width:100%;border-radius:99px;background:var(--glass);outline:1px solid var(--line);outline-offset:-1px}
.pk-tab{display:grid;justify-items:center;gap:2px;padding:10px 22px;border:0;border-radius:99px;background:transparent;color:var(--mut);cursor:pointer;font:inherit;transition:background .3s,color .3s}
.pk-tab b{font:800 1.05rem/1.1 var(--d);letter-spacing:-.02em;color:inherit}
.pk-tab span{font:500 11px var(--m);letter-spacing:.06em;text-transform:uppercase;opacity:.8}
.pk-tab[aria-selected="true"]{background:#fff;color:#050506}
@media (hover:hover){.pk-tab:not([aria-selected="true"]):hover{color:#fff;background:rgba(255,255,255,.07)}}
.pk-tab:focus-visible{outline:2px solid #fff;outline-offset:2px}
.pk-panel[data-off]{display:none}
.pk-panel.in > .dc{animation:pkIn .6s cubic-bezier(.2,.8,.2,1) backwards}
.pk-panel.in > .dc:nth-child(2){animation-delay:.05s}.pk-panel.in > .dc:nth-child(3){animation-delay:.1s}.pk-panel.in > .dc:nth-child(4){animation-delay:.15s}.pk-panel.in > .dc:nth-child(n+5){animation-delay:.2s}
@keyframes pkIn{from{opacity:0;transform:translateY(18px)}}
@media (prefers-reduced-motion:reduce){.pk-panel.in > .dc{animation:none}}
@media (max-width:520px){.pk-tabs{flex-wrap:nowrap;gap:2px;padding:4px}.pk-tab{padding:9px 11px}.pk-tab b{font-size:.92rem}.pk-tab span{display:none}}
.dc.wide{grid-column:1 / -1;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:center;gap:30px;padding:14px}
.dc.wide b{font-size:clamp(2.2rem,4vw,3.4rem)}
.dc.wide .meta{gap:12px}
.dc .tag{justify-self:start;padding:6px 11px;border-radius:99px;background:var(--ac);color:#050506;font:700 11px/1 var(--d);letter-spacing:.14em;text-transform:uppercase}
@media (max-width:760px){.dc.wide{grid-template-columns:minmax(0,1fr);gap:14px}}
/* our clients: real clients only. A list you scroll through: on the left the logo, the name, a big "what we made" box
   (our copy of the site) and a small button to their live site; on the right a picture of the site we built */
.cl-sec{padding-block:80px}
.clist{display:grid;margin-top:clamp(36px,6vh,60px)}
.crow{display:grid;grid-template-columns:minmax(0,.86fr) minmax(0,1.14fr);gap:clamp(26px,5vw,76px);align-items:center;padding:clamp(36px,7vh,76px) 0;border-top:1px solid var(--line);text-align:left}
.crow:last-of-type{border-bottom:1px solid var(--line)}
.cinfo{display:grid;gap:16px;justify-items:start;min-width:0}
.cinfo .cn{font:500 12px var(--m);letter-spacing:.1em;color:var(--mut)}
.clogo{height:clamp(54px,6.4vw,84px);width:auto;max-width:min(260px,70%);object-fit:contain;object-position:left center}
.cinfo h3{font:800 clamp(2rem,4.2vw,3.5rem)/.95 var(--d);letter-spacing:-.045em}
.cinfo .cab{color:var(--mut);max-width:34ch;margin-top:-6px}
.cmade{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px 18px;width:100%;margin-top:8px;padding:22px 24px;border-radius:24px;text-decoration:none;color:var(--fg);overflow:hidden;
  background:radial-gradient(120% 140% at var(--mx,20%) var(--my,0%),rgba(255,255,255,.16),transparent 60%),var(--glass);box-shadow:inset 0 0 0 1px rgba(255,255,255,.22),0 30px 60px -30px rgba(0,0,0,.9);
  transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .4s}
.cmade small{grid-column:1;font:500 12px var(--m);letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}
.cmade b{grid-column:1;font:800 clamp(1.3rem,2.2vw,1.8rem)/1.05 var(--d);letter-spacing:-.035em}
.cmade i{grid-column:2;grid-row:1 / span 2;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#050506;font:600 22px/1 var(--d);font-style:normal;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.cmade i svg{display:block;width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2}   /* a drawn arrow, dead centre (a typed → sat off centre) */
@media (hover:hover){.cmade:hover{transform:translateY(-4px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.5),0 40px 70px -30px rgba(0,0,0,1)}.cmade:hover i{transform:translateX(5px) rotate(-45deg)}}
.clive{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 14px;border-radius:99px;text-decoration:none;color:var(--mut);font:500 13px var(--b, inherit);outline:1px solid var(--line);outline-offset:-1px;transition:color .25s,outline-color .25s}
.clive b{font-weight:600;color:var(--fg)}
/* a site that is built but not live at the client's own address yet */
.cprog{display:inline-flex;align-items:center;gap:9px;height:38px;padding:0 14px;border-radius:99px;color:var(--fg);font:600 13px var(--b, inherit);outline:1px solid var(--line);outline-offset:-1px}
.cprog i{width:8px;height:8px;border-radius:50%;background:#ffc94d;box-shadow:0 0 0 0 rgba(255,201,77,.6);animation:cprog 1.8s infinite}
@keyframes cprog{70%{box-shadow:0 0 0 9px rgba(255,201,77,0)}100%{box-shadow:0 0 0 0 rgba(255,201,77,0)}}
@media (prefers-reduced-motion:reduce){.cprog i{animation:none}}
@media (hover:hover){.clive:hover{color:var(--fg);outline-color:rgba(255,255,255,.4)}}
.clive:focus-visible{outline:2px solid #fff;outline-offset:3px}   /* the keyboard ring still wins over the outline ring */
.cshot{display:block;border-radius:20px;overflow:hidden;background:#0b0b0c;box-shadow:0 0 0 1px var(--line),0 50px 90px -40px rgba(0,0,0,1);text-decoration:none;
  transform:perspective(1400px) rotateY(var(--ry,-5deg)) rotateX(var(--rx,2deg));transition:transform .7s cubic-bezier(.2,.8,.2,1),box-shadow .5s}
.cshot .cbar{display:flex;align-items:center;gap:6px;height:34px;padding:0 14px;background:rgba(255,255,255,.06);border-bottom:1px solid var(--line)}
.cshot .cbar u{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.2)}
.cshot .cbar em{margin-left:10px;font:500 12px var(--m);font-style:normal;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cshot img{display:block;width:100%;height:auto;aspect-ratio:1200/750;object-fit:cover}
@media (hover:hover){.cshot:hover{--ry:0deg;--rx:0deg;box-shadow:0 0 0 1px rgba(255,255,255,.35),0 60px 100px -40px rgba(0,0,0,1)}}
.cnext{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-top:26px;padding:22px 26px;border-radius:24px;text-decoration:none;color:var(--fg);outline:1px dashed rgba(255,255,255,.28);outline-offset:-1px;text-align:left;transition:background .3s}
.cnext b{font:800 clamp(1.2rem,2vw,1.6rem) var(--d);letter-spacing:-.03em}.cnext span{color:var(--mut)}
@media (hover:hover){.cnext:hover{background:rgba(255,255,255,.05)}}
@media (max-width:860px){.crow{grid-template-columns:minmax(0,1fr);gap:26px}.cshot{--ry:0deg;--rx:0deg}}
@media (prefers-reduced-motion:reduce){.cshot{transform:none}}
/* white mode: one-color logos turn black with the page; logos with their own colors, and the site pictures, keep them */
html.light .clogo.mono{filter:none}
'''
def portfolio():
    li = ''.join(f'<li data-shot="{s}.jpg?v={v}" data-name="{n}" data-ind="{ind} · {size.split(" · ")[0]}" data-href="{s}"{" data-feat=\"1\"" if i == 0 else ""} data-desc="{d}"><a href="{{{{HOME}}}}samples/{s}"><img src="{{{{ASSETS}}}}shots/{s}.jpg?v={v}" alt="" loading="lazy">{n}</a></li>'
                 for i, (s, n, ind, size, d, v, ac) in enumerate(DEMOS[:4]))
    by = {a[0]: a for a in ALL}
    def lab(a): return f'{a[2]} · {a[4]} page{"s" if a[4] > 1 else ""} · {PKG[a[3]]}'
    def href(a): return f'{{{{HOME}}}}{a[8]}/{a[0]}'
    flow = [by[x] for x in FLOW]
    tunnel = ('<div class="tn"><div class="tn-pin"><div class="tn-view"><div class="tn-glow" aria-hidden="true"></div><div class="tn-world">'
              + ''.join('<i class="tn-ring" aria-hidden="true"></i>' for _ in range(len(flow) + 2))
              + ''.join(f'<a class="tn-p" href="{href(a)}" data-name="{a[1]}" data-ind="{lab(a)}" data-desc="{a[5]}"><img src="{{{{ASSETS}}}}shots/{a[0]}.jpg?v={a[6]}" alt="{a[1]} sample website" loading="lazy"><span>{a[1]}</span></a>' for a in flow)
              + '</div></div><div class="tn-bar" aria-hidden="true">' + '<i></i>' * len(flow) + '</div><div class="tn-cap" aria-live="polite"><div class="wrap"></div></div></div></div>')
    # every demo, by package: three tabs, seven cards each (the first one wide)
    def card(a, wide):
        return (f'<a class="dc{" wide" if wide else ""}" style="--ac:{a[7]}" href="{href(a)}"><span class="shot"><img src="{{{{ASSETS}}}}shots/{a[0]}-960.jpg?v={a[6]}" srcset="{{{{ASSETS}}}}shots/{a[0]}-480.jpg?v={a[6]} 480w, {{{{ASSETS}}}}shots/{a[0]}-960.jpg?v={a[6]} 960w, {{{{ASSETS}}}}shots/{a[0]}.jpg?v={a[6]} 1200w" sizes="(max-width:620px) 92vw, {"60vw" if wide else "31vw"}" alt="{a[1]} sample website" width="1200" height="750" loading="lazy"></span>'
                f'<span class="meta"><small>{PKG[a[3]].split(" ")[0]} · {a[2]} · {a[4]} page{"s" if a[4] > 1 else ""}</small><b>{a[1]}</b><p>{a[5]}</p><span class="go">Open {a[1]} →</span></span></a>')
    # an "All" tab first (Ryder, Dec 9), then one tab per package
    groups = [('all', 'All', f'{len(ALL)} demos', ALL)] + [(key, pname.split(" ")[0], f'{pname.split(" ")[1]} · {len([a for a in ALL if a[3] == key])} demos', [a for a in ALL if a[3] == key]) for key, pname in PKG.items()]
    tabs = ''; panels = ''
    for k, (key, name, sub, items) in enumerate(groups):
        tabs += (f'<button class="pk-tab" role="tab" id="pkt-{key}" aria-controls="pk-{key}" aria-selected="{"true" if k == 0 else "false"}" tabindex="{0 if k == 0 else -1}">'
                 f'<b>{name}</b><span>{sub}</span></button>')
        cards = ''.join(card(a, i == 0 and key != 'all') for i, a in enumerate(items))   # All: 21 = 7 even rows of 3
        panels += f'<div class="dgrid pk-panel" role="tabpanel" id="pk-{key}" aria-labelledby="pkt-{key}"{"" if k == 0 else " data-off"}>{cards}</div>'
    every = (f'<div class="pk" id="every"><p class="k" style="display:flex;justify-content:center">Every demo</p><h3 class="pk-h" data-split>All {len(ALL)}, by package.</h3>'
             f'<p class="lede">Browse all of them, or pick a package to see what each level gets you.</p>'
             f'<div class="pk-tabs" role="tablist" aria-label="Packages">{tabs}</div>{panels}</div>')
    rows = ''.join(f'''<article class="crow rv">
      <div class="cinfo"><span class="cn">{i + 1:02d} / {len(CLIENTS):02d}</span><img class="clogo{" mono" if mono else ""}" src="{{{{ASSETS}}}}clients/{s}-logo.{'svg' if (ROOT / f'assets/clients/{s}-logo.svg').exists() else 'webp'}" alt="{n} logo" loading="lazy">
        <h3>{n}</h3><p class="cab">{about}</p>
        <a class="cmade" href="{work}"><small>{'What we are making' if prog else 'What we made'}</small><b>{'See the current preview' if prog else 'See the site we built'}</b><i aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M0 8h14.5M8 1.5l6.5 6.5L8 14.5"/></svg></i></a>
        {'<span class="cprog"><i aria-hidden="true"></i>In progress</span>' if prog else (f'<a class="clive" href="{url}" target="_blank" rel="noopener">Their live site <b>{dom}</b> ↗</a>' if url else '')}</div>
      <a class="cshot" href="{work}" aria-label="{n}: {'see the current preview' if prog else 'see the site we built'}"><span class="cbar" aria-hidden="true"><u></u><u></u><u></u><em>zimansites.com{work}</em></span><img src="{{{{ASSETS}}}}clients/{s}-site.webp" alt="The {n} website{' we are building' if prog else ' we built'}" width="1600" height="1000" loading="lazy"></a>
    </article>''' for i, (s, n, dom, url, work, about, mono, prog) in enumerate(CLIENTS))
    rows += f'''<a class="cnext rv" href="{link('start')}"><b>Your business could be next.</b><span>Start your site →</span></a>'''
    body = f'''<section class="ch pf-hero"{K({"lx": .27, "ly": 0, "ls": .5, "lrx": .14, "lry": .38, "dust": .5}, {"lx": 0, "ly": .3, "ls": .5})}>
  <div class="lslot r" aria-hidden="true"></div>
  <div class="wrap"><div class="col">
    <p class="k">Portfolio</p>
    <h1 data-split>See the work before you pay for it.</h1>
    <p class="lede" style="margin-top:20px">Complete sample sites, one for each industry we serve, built as our own concepts to show what's possible. Open one and judge it yourself.</p>
    <p class="pf-note"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg><span><b>Best experienced full screen.</b> The samples are built around big, moving scenes, so open them in a full-size window.</span></p>
    <div class="actions" style="margin-top:24px"><a class="btn" href="#demos">See every demo</a><a class="btn ghost" href="#clients">Our clients</a></div>
  </div></div>
</section>

<section class="grid-sec wrap" id="demos"{K({"lx": 0, "ly": .6, "ls": .3, "lo": 0, "dust": .35}, at='top')}>
  <p class="k" style="display:flex;justify-content:center">All demos</p>
  <h2 style="margin-top:14px" data-split>Now see all of them.</h2>
  <p class="lede">Fly through two from each package first. Then browse every demo, sorted by package.</p>
  {tunnel}
  {every}
</section>

<section class="cl-sec wrap" id="clients"{K({"lx": 0, "ly": .62, "ls": .3, "lry": 6.2, "lo": 0, "dust": .35})}>
  <p class="k" style="display:flex;justify-content:center">Our clients</p>
  <h2 style="margin-top:14px" data-split>Real businesses, live sites.</h2>
  <p class="lede">Every site we've delivered and handed over.</p>
  <div class="clist">{rows}</div>
  <div class="rv-port"><p class="k" style="display:flex;justify-content:center">What clients say</p>
    <div class="rv-score sm"><b data-rv="rating">5.0</b><span class="rstars" aria-label="5 out of 5 stars"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg></span><a data-rv="count" href="https://whop.com/zimansites/reviews/" target="_blank" rel="noopener">2 verified reviews on Whop ↗</a></div>
    <div class="rv-list" data-reviews><figure class="rcard rv"><span class="rstars" aria-label="5 out of 5 stars"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg></span><blockquote>“Super modern website, incredibly easy to work with, and an impressive turnaround time. Couldn't be happier with how the website turned out. Highly recommend!”</blockquote><figcaption><b>Brandon Goldberg</b><span>LAMENEE · Verified purchase on Whop</span></figcaption></figure><figure class="rcard rv"><span class="rstars" aria-label="5 out of 5 stars"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7z"/></svg></span><blockquote>“Very Impressive work. Awesome turnaround time!”</blockquote><figcaption><b>Moshe Heller</b><span>Sports Culture · Verified purchase on Whop</span></figcaption></figure></div>
  </div>
</section>

<section class="cta"{K({"lx": 0, "ly": .16, "ls": .62, "lry": 6.28, "dust": .6}, {"ly": .2}, at='last')}>
  <div class="lslot " aria-hidden="true"></div>
  <div class="wrap"><h2 data-split>Like what you see?</h2><p class="lede" style="margin:20px auto 0;text-align:center">Every site is built from scratch around your business, over three rounds of refinement.</p>
    <div class="actions"><a class="btn" href="{link('start')}" data-start>Start your site</a><a class="btn ghost" href="{link('pricing')}">See pricing</a></div></div>
</section>
<script>
// portfolio: demo cards tilt toward the pointer
document.addEventListener('DOMContentLoaded', () => {{
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine) document.querySelectorAll('.dc').forEach(c => {{
    c.addEventListener('pointermove', e => {{ const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--ry', ((x - .5) * 8).toFixed(2) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 6).toFixed(2) + 'deg'); c.style.setProperty('--lx', x * 100 + '%'); c.style.setProperty('--ly', y * 100 + '%'); }});
    c.addEventListener('pointerleave', () => {{ c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); }}); }});
  // every demo: package tabs (arrow keys move between them)
  const tabs = [...document.querySelectorAll('.pk-tab')];
  const pick = (t, focus) => {{ tabs.forEach(x => {{ const on = x === t, pn = document.getElementById(x.getAttribute('aria-controls'));
      x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; if (on) {{ pn.removeAttribute('data-off'); pn.classList.remove('in'); void pn.offsetWidth; pn.classList.add('in'); }} else pn.setAttribute('data-off', ''); }});
    if (focus) t.focus(); dispatchEvent(new Event('zs:remeasure')); }};
  tabs.forEach((t, i) => {{ t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => {{ const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) {{ e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); }} }}); }});
  // clients list: the big "what we made" box is lit where the pointer is
  if (fine) document.querySelectorAll('.cmade').forEach(c => c.addEventListener('pointermove', e => {{ const r = c.getBoundingClientRect(); c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); }}));
}});
</script>'''
    return page('Ziman Sites — Portfolio Draft', 'Draft of the new Ziman Sites portfolio page.', body, PORT_CSS, 'portfolio')

(ROOT / 'src/samples/zs-portfolio.html').write_text(portfolio())
print('wrote zs-portfolio')

# ---------------- About ----------------
ABOUT_CSS = '''
.ab-hero{min-height:calc(100 * var(--vh, 1vh));display:grid;align-items:center;padding-block:calc(var(--navh) + 30px) 50px}
.ab-hero h1{font-size:clamp(2.6rem,min(6.8vw,12vh),6.8rem);max-width:11ch}
.ab-hero .col{max-width:min(600px,52%)}
@media (max-width:760px){.ab-hero .col{max-width:none}}
.fd2{padding-block:calc(var(--navh) + 30px) 80px;text-align:center}
.bigname{display:block;text-decoration:none;color:#fff;margin-top:18px}
.bn-fill{display:block;font:900 clamp(4rem,min(19vw,26vh),17rem)/.84 var(--d);letter-spacing:-.06em;text-transform:uppercase}
.bn-line{display:block;width:min(100%,calc(min(19vw,26vh) * 5.2));height:auto;margin:0 auto;overflow:visible}
.bn-line text{font:900 190px var(--d);letter-spacing:4px;fill:#fff}

.fd{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(30px,6vw,90px);align-items:center;padding-block:calc(var(--navh) + 30px) 90px}
.fd .ph{--rx:0deg;--ry:0deg;position:relative;border-radius:30px;overflow:hidden;aspect-ratio:4/5;box-shadow:0 50px 100px -40px rgba(0,0,0,.9),inset 0 0 0 1px var(--line);transform:perspective(1100px) rotateX(var(--rx)) rotateY(var(--ry));transition:transform .25s ease-out}
.fd .ph img{width:100%;height:100%;object-fit:cover;transform:scale(1.04)}
.fd .ph::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(60% 50% at var(--lx,50%) var(--ly,30%),rgba(255,255,255,.18),transparent 70%);mix-blend-mode:overlay}
.fd .ph .badge{position:absolute;left:16px;bottom:16px;padding:8px 13px;border-radius:99px;font:600 12px var(--d);color:#fff;background:rgba(5,5,6,.6);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}
.fd h2{font-size:clamp(2.2rem,5vw,4.4rem)}
.fd .role{display:block;margin-top:12px;font:500 12.5px var(--m);letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}
.fd .lede{margin-top:20px}
.fd .sig{height:58px;width:auto;filter:invert(1);opacity:.9;margin-top:22px}
.facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;margin-top:26px;border-radius:18px;overflow:hidden;background:var(--line)}
.facts div{padding:16px;background:#0b0b0d}
.facts b{display:block;font:800 1.5rem/1 var(--d);letter-spacing:-.04em}
.facts span{font-size:.8rem;color:var(--mut)}
@media (max-width:860px){.fd{grid-template-columns:minmax(0,1fr)}.fd .ph{max-width:420px}}
.ct{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(30px,5vw,70px);align-items:start;padding-block:calc(var(--navh) + 30px) 90px}
.ct h2{font-size:clamp(2.2rem,4.6vw,4rem)}
.ct .lede{margin-top:18px}
.mailbox{margin-top:24px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:14px 14px 14px 18px;border-radius:18px;background:var(--glass);box-shadow:inset 0 0 0 1px var(--line)}
.mailbox a{font-weight:700;text-decoration:none;flex:1;min-width:0;overflow-wrap:anywhere}
.mailbox .btn{height:40px;padding:0 16px;font-size:13px}
/* the brief: the same finish as the back of Ryder's card (navy-black, a navy glow, fine brushed lines, a navy edge), and every box
   reacts: a navy edge and glow under the mouse, a navy ring while you type, and its label lights up (Ryder, Dec 2) */
.brief{padding:clamp(22px,3vw,32px);border-radius:28px;display:grid;gap:14px;
  background:radial-gradient(120% 70% at 100% 0%,rgba(61,99,232,.3),rgba(61,99,232,0) 58%),radial-gradient(90% 60% at 0% 100%,rgba(29,58,143,.26),rgba(29,58,143,0) 62%),linear-gradient(165deg,#0c1226,#060914 55%,#04060d);
  box-shadow:0 0 0 1px rgba(140,165,255,.28),inset 0 1px 0 rgba(255,255,255,.1),0 40px 90px -40px rgba(0,0,0,.9),0 0 80px -40px rgba(61,99,232,.55)}
.brief::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:repeating-linear-gradient(115deg,rgba(255,255,255,.02) 0 1px,transparent 1px 3px)}
.brief::before{z-index:0}
.brief > :not(.env-stage){position:relative;z-index:1}   /* everything in the brief sits above the texture */
.brief .two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
@media (max-width:560px){.brief .two{grid-template-columns:minmax(0,1fr)}}
.brief label{display:grid;gap:7px;font:600 .85rem var(--d);transition:color .25s}
.brief label:focus-within{color:#b9c8ff}
.brief input,.brief select,.brief textarea{width:100%;padding:14px 16px;border:0;border-radius:14px;font:500 15px var(--d);color:#fff;-webkit-appearance:none;appearance:none;
  background:linear-gradient(180deg,rgba(7,11,26,.9),rgba(4,6,14,.94));box-shadow:inset 0 0 0 1px rgba(130,155,255,.22),inset 0 1px 0 rgba(255,255,255,.04);transition:box-shadow .25s}
.brief select{padding-right:46px;cursor:pointer;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7 10l5 5 5-5' fill='none' stroke='%239fb4ff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") right 16px center/16px no-repeat,linear-gradient(180deg,rgba(7,11,26,.9),rgba(4,6,14,.94))}
.brief input::placeholder,.brief textarea::placeholder{color:rgba(200,212,255,.38)}
.brief input:-webkit-autofill{-webkit-text-fill-color:#fff;-webkit-box-shadow:inset 0 0 0 1px rgba(130,155,255,.22),inset 0 0 0 100px #070b18}
@media (hover:hover){.brief input:hover,.brief select:hover,.brief textarea:hover{box-shadow:inset 0 0 0 1px rgba(150,175,255,.6),0 0 26px -10px rgba(61,99,232,.9)}}
.brief select option{color:#000}
.brief textarea{min-height:120px;resize:vertical}
.brief input:focus,.brief select:focus,.brief textarea:focus{outline:none;box-shadow:inset 0 0 0 1.5px #7f9bff,0 0 0 4px rgba(61,99,232,.22),0 0 34px -10px rgba(61,99,232,.9)}
.brief .row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}
.brief small{color:var(--mut);font-size:.82rem}
.brief .msg{display:none;padding:14px 16px;border-radius:14px;font-size:.92rem;box-shadow:inset 0 0 0 1px var(--line)}
.brief .msg a{color:#fff;font-weight:700}
.brief.ok .msg.ok,.brief.fail .msg.fail{display:block}
@media (max-width:860px){.ct{grid-template-columns:minmax(0,1fr)}}
'''
INDUSTRIES = ['Products &amp; E-commerce', 'Technology &amp; IT', 'Service Businesses', 'Local Services', 'Creators &amp; Education', 'Fitness &amp; Wellness', 'Something else']
def about():
    opts = ''.join(f'<option>{x}</option>' for x in INDUSTRIES)
    body = f'''<section class="ch ab-hero"{K({"lx": .27, "ly": 0, "ls": .5, "lrx": .1, "lry": -.5, "dust": .5}, {"lx": 0, "ly": .3, "ls": .5})}>
  <div class="lslot r" aria-hidden="true"></div>
  <div class="wrap"><div class="col">
    <p class="k">About us</p>
    <h1 data-split>One founder. One clear process.</h1>
    <p class="lede" style="margin-top:20px">Ziman Sites was founded on November 12, 2026 by Ryder Ziman to build custom websites for businesses. Every website follows the same three-step refinement process, so you know what to expect from the first draft to final delivery.</p>
    <div class="actions" style="margin-top:24px"><a class="btn" href="#contact">Contact us</a><a class="btn ghost" href="#founder">Our founder</a></div>
  </div></div>
</section>

<section class="wrap fd2" id="founder"{K({"lx": 0, "ly": 0, "ls": .62, "lry": 3.2, "lrx": .3, "lo": .32, "dust": .35})}>
  <p class="k" style="display:flex;justify-content:center">Founded by</p>
  <div class="bigname">   <!-- just the name, not a link and nothing on hover (Ryder, Dec 2); the button below opens his page -->
    <span class="bn-fill">Ryder</span><span class="sr-only"> Ziman</span>
    <svg class="bn-line" viewBox="0 0 1000 200" aria-hidden="true"><defs><filter id="bnol" x="-5%" y="-10%" width="110%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/><feComposite in="d" in2="SourceAlpha" operator="out" result="o"/><feFlood flood-color="#fff" flood-opacity=".85"/><feComposite in2="o" operator="in"/></filter></defs><text x="500" y="168" text-anchor="middle" filter="url(#bnol)">ZIMAN</text></svg>
  </div>
  <a class="btn ghost" href="{link('ryder')}" style="margin:26px auto 0;display:flex;width:max-content">Meet the founder →</a>
</section>

<section class="wrap ct" id="contact"{K({"lx": -.28, "ly": 0, "ls": .45, "lry": 6.2, "lo": .3, "dust": .35})}>
  <div>
    <p class="k">Contact</p>
    <h2 style="margin-top:14px" data-split>Questions or a custom request? Write to us.</h2>
    <p class="lede">Please contact us before you pay, or immediately after, so we can confirm your specifications and domain. Want to see it first? If you want, we will build a free 1-page preview of your site before you pay.</p>
    <div class="mailbox"><a href="mailto:ryder@zimansites.com" id="mail">ryder@zimansites.com</a><button class="btn ghost" type="button" id="copy">Copy email</button></div>
    <div class="actions" style="margin-top:14px"><a class="btn ghost" href="{link('pricing')}">Packages from $284</a></div>
  </div>
  <form class="brief rv" id="brief" novalidate>
    <div class="two"><label>Your name<input name="name" required autocomplete="name"></label><label>Your email<input name="email" type="email" required autocomplete="email"></label></div>
    <div class="two"><label>Business name<input name="business"></label><label>Industry<select name="industry">{opts}</select></label></div>
    <label>Domain you'd like<input name="domain" placeholder="yourbusiness.com"></label>
    <label>What should the site do?<textarea name="message" required></textarea></label>
    <div class="row"><button class="btn" type="submit">Send my brief</button><small>Goes straight to our inbox. Nothing is stored on this site.</small></div>
    <p class="msg ok">Brief sent. Thank you! We will reply soon.</p>
    <p class="msg fail">It didn't go through automatically. Your brief is ready to send in one click: <a id="gm" href="#">Send with Gmail</a> or <a id="ma" href="#">use your email app</a>.</p>
  </form>
</section>

<section class="cta"{K({"lx": 0, "ly": .16, "ls": .62, "lry": 6.28, "dust": .6}, {"ly": .2}, at='last')}>
  <div class="lslot " aria-hidden="true"></div>
  <div class="wrap"><h2 data-split>Let's build yours.</h2><p class="lede" style="margin:20px auto 0;text-align:center">Tell us about your business. We'll take it from there.</p>
    <div class="actions"><a class="btn" href="{link('start')}" data-start>Get started</a><a class="btn ghost" href="{link('portfolio')}">See our work</a></div></div>
</section>
<script>
// about: the founder photo tilts toward the pointer; copy the email; the brief goes to the inbox (FormSubmit), with Gmail / email-app fallbacks
document.addEventListener('DOMContentLoaded', () => {{
  const ph = document.querySelector('.fd .ph');
  if (ph && matchMedia('(hover: hover) and (pointer: fine)').matches) {{
    ph.addEventListener('pointermove', e => {{ const r = ph.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      ph.style.setProperty('--ry', ((x - .5) * 10).toFixed(2) + 'deg'); ph.style.setProperty('--rx', ((.5 - y) * 8).toFixed(2) + 'deg'); ph.style.setProperty('--lx', x * 100 + '%'); ph.style.setProperty('--ly', y * 100 + '%'); }});
    ph.addEventListener('pointerleave', () => {{ ph.style.setProperty('--rx', '0deg'); ph.style.setProperty('--ry', '0deg'); }}); }}
  const mail = document.getElementById('mail').textContent.trim(), cp = document.getElementById('copy');
  cp.addEventListener('click', async () => {{ try {{ await navigator.clipboard.writeText(mail); cp.textContent = 'Copied'; }} catch (e) {{ getSelection().selectAllChildren(document.getElementById('mail')); cp.textContent = 'Selected'; }} setTimeout(() => cp.textContent = 'Copy email', 1600); }});
  const f = document.getElementById('brief');
  f.addEventListener('submit', async e => {{ e.preventDefault(); f.classList.remove('ok', 'fail');
    const bad = [...f.querySelectorAll('[required]')].find(i => !i.value.trim() || (i.type === 'email' && !/^\\S+@\\S+\\.\\S+$/.test(i.value)));
    if (bad) {{ bad.focus(); bad.style.boxShadow = 'inset 0 0 0 1.5px #ff6b6b'; setTimeout(() => bad.style.boxShadow = '', 1600); return; }}
    const d = Object.fromEntries(new FormData(f)), btn = f.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = 'Sending…';
    const text = `Name: ${{d.name}}\\nEmail: ${{d.email}}\\nBusiness: ${{d.business}}\\nIndustry: ${{d.industry}}\\nDomain: ${{d.domain}}\\n\\n${{d.message}}`;
    // never a long wait (Ryder, Dec 2: a test brief took over 100 s): the send keeps going in the background (keepalive) and
    // after 6 s without an answer the visitor sees "sent"; only a real failure (no connection, or an error back) shows the fallback
    try {{ const send = fetch('https://formsubmit.co/ajax/' + mail, {{ method: 'POST', keepalive: true, headers: {{ 'Content-Type': 'application/json', Accept: 'application/json' }}, body: JSON.stringify({{ _subject: 'Website brief: ' + (d.business || d.name), ...d }}) }});
      const r = await Promise.race([send, new Promise(res => setTimeout(() => res('slow'), 6000))]);
      if (r !== 'slow' && !r.ok) throw 0; f.classList.add('ok'); f.reset(); }}
    catch (err) {{ const s = encodeURIComponent('Website brief: ' + (d.business || d.name)), b = encodeURIComponent(text);
      document.getElementById('gm').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(mail) + '&su=' + s + '&body=' + b;
      document.getElementById('ma').href = 'mailto:' + mail + '?subject=' + s + '&body=' + b; f.classList.add('fail'); }}
    btn.disabled = false; btn.textContent = 'Send my brief'; }});
}});
</script>'''
    return page('Ziman Sites — About Draft', 'Draft of the new Ziman Sites about page.', body, ABOUT_CSS, 'about')

(ROOT / 'src/samples/zs-about.html').write_text(about())
print('wrote zs-about')

# ---------------- Help, Affiliates, Legal: the live pages' exact wording, in the new look ----------------
import re as _re
def carried(page_name, keep_head=False):
    """The live page's main content (built output, so emails and links are filled in), minus its old header and icons,
    with links pointing at the drafts where a draft exists."""
    s = (ROOT / 'clients/zs-redesign/live' / f'{page_name}.html').read_text()
    m = s[s.index('<main'):s.index('</main>')]; m = m[m.index('>') + 1:]
    if not keep_head: m = _re.sub(r'<section class="page-head".*?</section>', '', m, count=1, flags=_re.S)
    m = _re.sub(r'<img class="(?:eb-ico|g-ico)"[^>]*>', '', m)
    m = _re.sub(r'<div class="pfield[^"]*"[^>]*></div>', '', m)
    m = _re.sub(r'\?v=[0-9a-f]{8}', '', m)
    for live, key in [('/products', 'pricing'), ('/portfolio', 'portfolio'), ('/about', 'about'), ('/help', 'help'), ('/legal', 'legal'), ('/affiliates', 'affiliates'), ('/get-started', 'start')]:
        m = _re.sub(rf'href="{live}(#[^"]*)?"', lambda mm, k=key: f'href="{link(k)}{mm.group(1) or ""}"', m)
    m = m.replace('href="/"', f'href="{link("home")}"').replace('href="/#', f'href="{link("home")}#')
    return m
def live_head(page_name):
    s = (ROOT / 'clients/zs-redesign/live' / f'{page_name}.html').read_text()
    h = _re.search(r'<section class="page-head".*?</section>', s, _re.S).group(0)
    h1 = _re.sub(r'<[^>]+>', '', _re.search(r'<h1[^>]*>(.*?)</h1>', h, _re.S).group(1)).strip()
    lede = _re.search(r'<p class="lede"[^>]*>(.*?)</p>', h, _re.S)
    btns = _re.findall(r'<a class="btn[^"]*"[^>]*>.*?</a>', h, _re.S)
    return h1, (lede.group(1).strip() if lede else ''), btns
CARRY_CSS = '''
/* the live pages' content, restyled: sections, headings, boxes, lists, questions */
.carry{position:relative;z-index:2}
.carry .section{padding-block:clamp(60px,9vw,110px)}
.carry .wrap,.carry .narrow{width:min(1240px,100%);margin-inline:auto;padding-inline:max(22px,env(safe-area-inset-left))}
.carry .narrow{width:min(900px,100%)}
.carry .section-head{display:grid;gap:14px;max-width:760px;margin:0 auto clamp(30px,4vw,50px);text-align:center;justify-items:center}
.carry .eyebrow{display:inline-flex;align-items:center;gap:10px;font:500 12.5px/1 var(--m);letter-spacing:.12em;text-transform:uppercase;color:var(--mut)}
.carry .eyebrow::before{content:"";width:6px;height:6px;border-radius:50%;background:#fff;box-shadow:0 0 12px #fff}
.carry h2{font-size:clamp(2rem,4.4vw,3.8rem)}
.carry h3{font-size:1.15rem;letter-spacing:-.02em;margin-bottom:10px}
.carry p,.carry li,.carry dd{color:rgba(255,255,255,.78)}
.carry p + p{margin-top:12px}
.carry a:not(.btn){color:#fff}
.carry .muted{color:var(--mut)}
.carry ul,.carry ol{padding-left:1.2em}
.carry .box,.carry .stat,.carry .condition,.carry .calc,.carry .sheet{padding:clamp(20px,2.6vw,30px);border-radius:24px;background:var(--glass);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px var(--line)}
.carry .grid-2,.carry .split{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.carry .grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.carry .stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
@media (max-width:860px){.carry .grid-2,.carry .split,.carry .grid-3{grid-template-columns:minmax(0,1fr)}.carry .stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
.carry .stat b,.carry .stat strong{display:block;font:800 clamp(2rem,4vw,3rem)/1 var(--d);letter-spacing:-.05em;color:#fff}
.carry .ticks{list-style:none;padding:0;display:grid;gap:10px}
.carry .ticks li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px}
.carry .ticks li::before{content:"";width:6px;height:6px;margin-top:9px;border-radius:50%;background:#fff;box-shadow:0 0 10px #fff}
.carry .timeline{list-style:none;padding:0;display:grid;gap:12px;counter-reset:t}
.carry .timeline li{padding:22px 24px;border-radius:22px;background:var(--glass);box-shadow:inset 0 0 0 1px var(--line)}
.carry .timeline li::before{counter-increment:t;content:"0" counter(t);display:block;font:800 2.4rem/1 var(--d);color:transparent;-webkit-text-stroke:1.3px #fff;margin-bottom:10px}
.carry .btn-row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:24px}
.carry .tabs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:20px}
.carry .tab{height:40px;padding:0 16px;border:0;border-radius:99px;cursor:pointer;font:600 14px var(--d);color:var(--mut);background:rgba(255,255,255,.05);outline:1px solid var(--line);outline-offset:-1px;transition:background .25s,color .25s,outline-color .25s}
.carry .tab[aria-selected=true],.carry .tab[aria-pressed=true]{background:#fff;color:#050506}
.carry .tab:focus-visible{outline:2px solid #fff;outline-offset:3px}
.carry .search input{width:100%;height:54px;padding:0 20px;border:0;border-radius:99px;font:500 16px var(--d);color:#fff;background:rgba(255,255,255,.06);outline:1px solid var(--line);outline-offset:-1px;margin-bottom:16px;transition:outline-color .25s,box-shadow .25s}
.carry .search input:focus{outline-color:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.14)}
.carry details{border-radius:20px;background:var(--glass);box-shadow:inset 0 0 0 1px var(--line);margin-bottom:10px;transition:box-shadow .3s}
.carry details[open]{box-shadow:inset 0 0 0 1px rgba(255,255,255,.4)}
.carry summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 22px;font-weight:700;font-size:1.02rem}
.carry summary::-webkit-details-marker{display:none}
.carry summary::after{content:"";flex:none;width:30px;height:30px;border-radius:50%;background-image:linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor);background-size:12px 2px,2px 12px;background-position:center;background-repeat:no-repeat;transition:transform .3s}
.carry details[open] summary::after{transform:rotate(45deg);background-color:#fff;color:#050506}
.carry summary .cat{display:block;font:500 11.5px var(--m);letter-spacing:.1em;text-transform:uppercase;color:var(--mut);margin-bottom:6px}
.carry details .a{padding:0 22px 22px;color:rgba(255,255,255,.78);overflow:hidden}
.carry .search{max-width:900px;margin:0 auto 6px}
.carry .empty{text-align:center;color:var(--mut);padding:20px}
.carry input[type=range]{width:100%;accent-color:#fff}
'''
def carried_page(name, live, css_extra='', script='', ks=None):
    h1, lede, btns = live_head(live)
    btn_html = ''.join(btns)
    for lv, key in [('/products', 'pricing'), ('/portfolio', 'portfolio'), ('/about', 'about'), ('/help', 'help'), ('/legal', 'legal'), ('/affiliates', 'affiliates'), ('/get-started', 'start')]:
        btn_html = _re.sub(rf'href="{lv}(#[^"]*)?"', lambda mm, k=key: f'href="{link(k)}{mm.group(1) or ""}"', btn_html)
    k = ks or {"lx": .27, "ly": 0, "ls": .5, "lrx": .1, "lry": .6, "dust": .5}
    body = f'''<section class="ch"{K(k, {"lx": 0, "ly": .3, "ls": .5})}>
  <div class="lslot r" aria-hidden="true"></div>
  <div class="wrap"><div class="col" style="max-width:min(620px,54%)">
    <p class="k">{name.title()}</p>
    <h1 data-split style="font-size:clamp(2.6rem,min(6.6vw,12vh),6.6rem)">{h1}</h1>
    {f'<p class="lede" style="margin-top:20px">{lede}</p>' if lede else ''}
    {f'<div class="actions" style="margin-top:24px">{btn_html}</div>' if btn_html else ''}
  </div></div>
</section>
<div class="carry"{K({"lx": 0, "ly": .62, "ls": .3, "lry": 5.6, "lo": 0, "dust": .3}, at="top")}>
{carried(live)}
</div>
{script}'''
    return body
HELP_JS = '''<script>
document.addEventListener('DOMContentLoaded', () => {
  const box = document.querySelector('.faq-filter'); if (box && !document.getElementById('faq-search')) { const s = document.createElement('div'); s.className = 'search'; s.innerHTML = '<input id="faq-search" type="search" placeholder="Search questions" aria-label="Search questions">'; box.before(s); }
  // answers glide open and closed instead of jumping
  document.querySelectorAll('.faq details').forEach(d => { const sm = d.querySelector('summary'), a = d.querySelector('.a'); if (!a) return;
    sm.addEventListener('click', e => { e.preventDefault(); if (matchMedia('(prefers-reduced-motion: reduce)').matches) { d.open = !d.open; return; }
      if (d.open) { const h = a.offsetHeight; a.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => { d.open = false; }; }
      else { d.open = true; const h = a.offsetHeight; a.animate([{ height: '0px', opacity: 0, transform: 'translateY(-6px)' }, { height: h + 'px', opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }); } }); });
  const q = document.getElementById('faq-search'), faq = document.querySelector('.faq'); if (!q || !faq) return; let cat = 'All';
  const run = () => { const term = q.value.trim().toLowerCase(); let shown = 0;
    faq.querySelectorAll('details').forEach(d => { const ok = (cat === 'All' || d.dataset.cat === cat) && d.textContent.toLowerCase().includes(term); d.hidden = !ok; if (ok) shown++; });
    document.querySelector('.empty').hidden = shown > 0; };
  q.addEventListener('input', run);
  document.querySelectorAll('.faq-filter .tab').forEach(b => b.addEventListener('click', () => { cat = b.dataset.cat; document.querySelectorAll('.faq-filter .tab').forEach(o => o.setAttribute('aria-selected', o === b)); run(); }));
});
</script>'''
AFF_JS = '''<script>
document.addEventListener('DOMContentLoaded', () => {
  const r = document.getElementById('refs'); if (!r) return; let rate = 113.6;
  const $ = id => document.getElementById(id), money = v => '$' + v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const upd = () => { $('refs-n').textContent = r.value; $('refs-out').textContent = money(r.value * rate); };
  document.querySelectorAll('.calc-pkgs [data-commission]').forEach(btn => btn.addEventListener('click', () => { rate = parseFloat(btn.dataset.commission);
    document.querySelectorAll('.calc-pkgs [data-commission]').forEach(o => o.setAttribute('aria-pressed', o === btn));
    if ($('refs-pkg')) $('refs-pkg').textContent = btn.dataset.label; if ($('refs-rate')) $('refs-rate').textContent = money(rate); upd(); }));
  r.addEventListener('input', upd); upd();
});
</script>'''
for nm, live, js in [('help', 'help', HELP_JS), ('affiliates', 'affiliates', AFF_JS), ('legal', 'legal', '')]:
    (ROOT / f'src/samples/zs-{nm}.html').write_text(page(f'Ziman Sites — {nm.title()} Draft', f'Draft of the new Ziman Sites {nm} page.', carried_page(nm, live, script=js), CARRY_CSS, nm))
    print('wrote zs-' + nm)


# ---------------- Ryder Ziman (unlisted: linked from About and every footer): ONE screen, nothing to scroll ----------------
_live = (ROOT / 'clients/zs-redesign/live/ryderziman.html').read_text()
def _element(html, start):
    """The whole element that starts at `start`, counting nested divs."""
    i, depth = start, 0
    for m in re.finditer(r'<div\b|</div>', html[start:]):
        depth += 1 if m.group(0) == '<div' else -1
        if depth == 0: return html[start:start + m.end()]
    return html[start:]
_card = _element(_live, _live.index('<div class="rzf" id="flip">'))
_flipbtn = re.search(r'<button class="rzf-btn".*?</button>', _live, re.S).group(0)
_sign = _element(_live, _live.index('<div class="rz-sign">'))
_li = re.search(r'<a class="btn btn-linkedin".*?</a>', _live, re.S).group(0)
for _x in ('_card', '_flipbtn', '_li'): globals()[_x] = _re.sub(r'\?v=[0-9a-f]{8}', '', globals()[_x])
# the back of the card, new (Ryder, Dec 2: 'redo the backside of the card, it's super outdated')
_bs = _card.index('<div class="rzf-back"'); _bk = _element(_card, _bs)
_FB = '<div class="rzf-back" aria-hidden="true">\n            <div class="cb-top"><img class="cb-mark" src="/assets/kz-logo.svg" alt="" width="600" height="335"><span class="cb-tag"><i></i>Ziman Sites</span></div>\n            <div class="cb-id"><b class="cb-nm">Ryder<br>Ziman</b><span class="cb-role">CEO &amp; Founder</span></div>\n            <div class="cb-lines">\n              <a href="mailto:ryder@zimansites.com" tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.6"/><path d="M4 7.5l8 6 8-6"/></svg><span>ryder@zimansites.com</span></a>\n              <a href="https://www.linkedin.com/in/ryderziman" target="_blank" rel="noopener" tabindex="-1"><svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.6 4.77 6v5.56h-4v-4.93c0-1.18-.02-2.7-1.65-2.7-1.65 0-1.9 1.29-1.9 2.62v5.01h-4z"/></svg><span>linkedin.com/in/ryderziman</span></a>\n              <a href="/" tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.9 3.1 2.9 14.9 0 18M12 3c-2.9 3.1-2.9 14.9 0 18"/></svg><span>zimansites.com</span></a>\n            </div>\n            <div class="cb-foot"><a class="cb-save" href="/ryder-ziman.vcf" download="Ryder Ziman.vcf" tabindex="-1">Save contact</a><span class="cb-qr" title="Scan to open this page"><img src="/assets/ryder-qr.svg" alt="QR code that opens zimansites.com/ryderziman" width="29" height="29"></span></div>\n            <i class="cb-sheen" aria-hidden="true"></i>\n          </div>'
_card = _card[:_bs] + _FB + _card[_bs + len(_bk):]
RYDER_CSS = '''
html,body{height:100%}
body.one{overflow:hidden}
.one main{height:100dvh;display:grid;place-items:safe center;overflow:hidden;padding:calc(var(--navh) + 10px) max(22px,env(safe-area-inset-left)) 20px}
.one .zf,.one .draft{display:none}
.rz1{display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(28px,5vw,80px);align-items:center;width:min(1100px,100%)}
.rz1 .cardcol{display:grid;gap:12px;justify-items:center}
.rz1 .rzf{width:min(300px,30vh);aspect-ratio:4/5}
.rz1 .kick{font:500 12.5px var(--m);letter-spacing:.12em;text-transform:uppercase;color:var(--mut)}
.rz1 h1{font:800 clamp(2.4rem,min(5vw,9vh),4.4rem)/1 var(--d);letter-spacing:-.045em;margin-top:10px}
.rz1 h1 span{display:block}
.rz1 h1 span:last-child{color:transparent;-webkit-text-stroke:0;}
.rz1 .rz-sign{margin-top:clamp(10px,2vh,20px);max-width:260px}
.rz1 .row{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:clamp(12px,2.4vh,24px)}
.rz1 .mail{font-weight:700;color:#fff;text-decoration:none;margin-right:6px}
.rz1 .btn-linkedin{height:46px}
.rz1{background:none!important;box-shadow:none!important}
.rz1 .rzf{width:min(320px,38vh)!important;height:auto!important;aspect-ratio:4/5}
.rz1 .rzf > *{width:100%!important;height:100%!important}
.rz1 .rzf-front img{width:100%;height:100%;object-fit:cover}
.rz1 .rzf-back .fb-logo{width:62%!important;height:auto!important}
.rz1 .desc{color:rgba(255,255,255,.75);max-width:52ch;margin-top:clamp(10px,2vh,18px);font-size:clamp(.92rem,1.1vw,1.05rem);line-height:1.6}
@media (max-width:760px){.rz1 .desc{margin-inline:auto;font-size:.9rem}}
.rz1 h1 svg{margin-top:6px}
@media (max-width:760px){.rz1 h1 svg{margin-inline:auto}.rz1 .rzf{width:min(230px,30vh)!important}}
/* when the card sits over the description (phones, narrow windows), Flip card / Show photo is centred under it (Ryder, Dec 2) */
@media (max-width:760px){.rz1 .cardcol .rzf-row{justify-content:center}}
@media (max-width:760px){.rz1{grid-template-columns:minmax(0,1fr);gap:16px;text-align:center;justify-items:center}.rz1 .rzf{width:min(200px,26vh)}.rz1 .row{justify-content:center}.rz1 .rz-sign{margin-inline:auto;max-width:200px}.rz1 h1{font-size:clamp(2.4rem,13vw,4rem)}}
'''
RYDER_CSS += '''
/* the page's own backdrop: slow drifting light threads (the Flow wallpaper, alive), a halo behind the card, and a card that tilts toward the cursor */
canvas.rzbg{position:fixed;inset:0;width:100vw;height:100vh;z-index:1;pointer-events:none;opacity:.9}
html.light canvas.rzbg{filter:none}
.rz1{position:relative;z-index:1}
/* the card and the text sit together as one box, centred (Ryder, Dec 2): the text column is only as wide as its text, so the dark fade behind it ends with the text too */
@media (min-width:761px){.rz1{grid-template-columns:auto minmax(0,max-content);justify-content:center}}
.rz1 .cardcol{position:relative}
.rz1 .txt{position:relative}
.rz1 .txt::before{content:"";position:absolute;inset:-60px -80px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(5,5,6,.85),rgba(5,5,6,.6) 60%,transparent)}
.rz1 .cardcol::before{content:"";position:absolute;left:50%;top:44%;width:150%;aspect-ratio:1;transform:translate(-50%,-50%);z-index:-1;pointer-events:none;border-radius:50%;
  background:radial-gradient(closest-side,rgba(255,255,255,.24),rgba(255,255,255,.07) 55%,transparent);animation:rzhalo 6s ease-in-out infinite alternate}
@keyframes rzhalo{to{transform:translate(-50%,-50%) scale(1.08);opacity:.75}}
.rz1 .rzf{transition:transform .5s cubic-bezier(.2,.8,.2,1);transform:perspective(900px) rotateX(var(--ty,0deg)) rotateY(var(--tx,0deg))}
.rz1 .rzf::after{content:"";position:absolute;inset:0;border-radius:24px;pointer-events:none;z-index:3;
  background:radial-gradient(circle at var(--gx,50%) var(--gy,30%),rgba(255,255,255,.18),transparent 45%);opacity:var(--go,0);transition:opacity .4s}
@media (prefers-reduced-motion:reduce){.rz1 .cardcol::before{animation:none}.rz1 .rzf{transform:none}}

/* Back: to the big RYDER ZIMAN on the About page (Ryder, Dec 2) */
.rz1 .rz-backrow{grid-column:1/-1;justify-self:start;margin-bottom:clamp(-14px,-1.4vh,0px)}
.rz-back{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 17px 0 13px;border-radius:99px;color:#e6e9f4;text-decoration:none;font:600 14px var(--d);
  background:rgba(12,18,40,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);outline:1px solid rgba(140,165,255,.32);outline-offset:-1px;transition:background .25s,outline-color .25s}
.rz-back svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
@media (hover:hover){.rz-back:hover{background:rgba(42,79,196,.35);outline-color:rgba(170,195,255,.65)}.rz-back:hover svg{transform:translateX(-3px)}}
.rz-back:focus-visible{outline:2px solid #fff;outline-offset:3px}
/* the back of the card, new: navy-black with a navy glow, the ZS mark, the name big, contact rows with icons, Save contact and
   a QR code that opens this page; a light sweeps across it as it turns. Sizes follow the card's width (cqw). */
.rz1 .rzf{container-type:inline-size;border-radius:24px}
.rz1 .rzf .rzf-front,.rz1 .rzf .rzf-front img{border-radius:24px}
.rz1 .rzf .rzf-back{text-align:left;justify-content:flex-start;gap:0;padding:7cqw 7.4cqw 7cqw;border-radius:24px;
  background:radial-gradient(120% 80% at 100% 0%,rgba(61,99,232,.42),rgba(61,99,232,0) 58%),radial-gradient(90% 60% at 0% 100%,rgba(29,58,143,.32),rgba(29,58,143,0) 62%),linear-gradient(165deg,#0c1226,#060914 55%,#04060d);
  box-shadow:0 0 0 1px rgba(140,165,255,.3),inset 0 1px 0 rgba(255,255,255,.12),0 40px 90px -30px rgba(0,0,0,.95),0 0 80px -30px rgba(61,99,232,.6)}
.rz1 .rzf .rzf-back::before{background:repeating-linear-gradient(115deg,rgba(255,255,255,.02) 0 1px,transparent 1px 3px);-webkit-mask:none;mask:none}
.rz1 .cb-top{position:relative;display:flex;align-items:center;justify-content:space-between}
.rz1 .cb-mark{width:15cqw;height:auto;filter:brightness(0) invert(1)}
.rz1 .cb-tag{display:inline-flex;align-items:center;gap:.6em;font:500 12px/1 var(--m);font-size:clamp(9px,3.2cqw,12px);letter-spacing:.1em;text-transform:uppercase;color:#9fb4ff}
.rz1 .cb-tag i{width:.55em;height:.55em;border-radius:2px;background:#4d6fe0;box-shadow:0 0 10px #4d6fe0}
.rz1 .cb-id{position:relative;display:grid;justify-items:start;gap:2.4cqw;margin-top:auto}
.rz1 .cb-nm{font:800 40px/1.06 var(--d);font-size:13cqw;letter-spacing:-.05em;color:#fff}
.rz1 .cb-role{font:500 12px/1 var(--m);font-size:clamp(9px,3.4cqw,13px);letter-spacing:.1em;text-transform:uppercase;color:#9fb4ff}
.rz1 .rzf-back .cb-lines{position:relative;display:grid;gap:2.6cqw;margin-top:5.6cqw;padding-top:5cqw;font-size:13px;font-size:clamp(10px,3.9cqw,14px);
  background:linear-gradient(90deg,rgba(110,140,255,.65),rgba(110,140,255,0)) top left/100% 1px no-repeat}
.rz1 .rzf-back .cb-lines a{display:flex;align-items:center;gap:2.8cqw;min-width:0;color:#e3e8f6;text-decoration:none}
.rz1 .rzf-back .cb-lines a span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rz1 .rzf-back .cb-lines svg{flex:none;width:4.6cqw;height:4.6cqw;fill:none;stroke:#9fb4ff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.rz1 .rzf-back .cb-lines svg.fill{fill:#9fb4ff;stroke:none}
@media (hover:hover){.rz1 .rzf-back .cb-lines a:hover{color:#fff;text-decoration:none}}
.rz1 .cb-foot{position:relative;display:flex;align-items:flex-end;justify-content:space-between;gap:4cqw;margin-top:5.6cqw}
.rz1 .rzf-back .cb-save{display:inline-flex;align-items:center;height:12cqw;min-height:32px;padding:0 5.5cqw;border-radius:99px;background:#fff;color:#070a16;
  font:700 14px var(--d);font-size:clamp(10px,4cqw,14px);text-decoration:none;box-shadow:0 10px 30px -12px rgba(255,255,255,.45)}
.rz1 .cb-qr{flex:none;width:23cqw;aspect-ratio:1;padding:3.4cqw;border-radius:3.4cqw;background:#fff;box-shadow:0 0 0 1px rgba(255,255,255,.4),0 12px 30px -14px rgba(0,0,0,.8)}
.rz1 .cb-qr img{display:block;width:100%;height:100%}
.rz1 .cb-sheen{position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.16) 48%,transparent 60%) -160% 0/260% 100% no-repeat}
.rz1 .rzf.on .cb-sheen{animation:fbSheen 1.6s .45s cubic-bezier(.3,.6,.2,1) both}
@keyframes fbSheen{to{background-position:160% 0}}
.rz1 .rzf-back .cb-save{transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s}
@media (hover:hover){.rz1 .rzf-back .cb-save:hover{transform:translateY(-2px);box-shadow:0 14px 34px -12px rgba(255,255,255,.6)}}
@media (prefers-reduced-motion:reduce){.rz1 .rzf.on .cb-sheen{animation:none}}
'''
def ryder():
    body = f'''<section class="rz1 rz">
  <div class="rz-backrow"><a class="rz-back" href="{link('about')}#founder" aria-label="Back to About"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Back</a></div>
  <div class="cardcol">{_card}<div class="rzf-row">{_flipbtn}</div></div>
  <div class="txt">
    <p class="kick">CEO &amp; Founder · Ziman Sites</p>
    <h1>Ryder Ziman</h1>
    <p class="desc">Ryder Ziman is a tech entrepreneur and the CEO &amp; founder of Ziman Sites. He works directly with business owners to understand what their website needs to do: make a strong first impression, explain what they offer and turn visitors into customers. Every project gets his personal attention, a clear three-round process and an honest, one-time price.</p>
    {_sign}
    <div class="row"><a class="mail" href="mailto:ryder@zimansites.com">ryder@zimansites.com</a><button class="btn ghost" type="button" data-copy="ryder@zimansites.com">Copy email</button></div>
    <div class="row">{_li}<a class="btn ghost" href="/ryder-ziman.vcf" download="Ryder Ziman.vcf">Save contact</a></div>
  </div>
</section>
<script src="{{{{ASSETS}}}}zs-cove.js"></script>
<script>
document.body.classList.add('one');
(function () {{
  var fine = matchMedia('(pointer: fine)').matches;   // (the background is the stage of light, assets/zs-cove.js)
  var f = document.getElementById('flip');
  if (f && fine) {{ f.addEventListener('pointermove', function (e) {{ var r = f.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height;
      f.style.setProperty('--tx', ((u - .5) * 14).toFixed(2) + 'deg'); f.style.setProperty('--ty', ((.5 - v) * 12).toFixed(2) + 'deg'); f.style.setProperty('--gx', (u * 100) + '%'); f.style.setProperty('--gy', (v * 100) + '%'); f.style.setProperty('--go', 1); }});
    f.addEventListener('pointerleave', function () {{ ['--tx', '--ty'].forEach(function (k) {{ f.style.setProperty(k, '0deg'); }}); f.style.setProperty('--go', 0); }}); }}
}})();
(function () {{ var sec = document.querySelector('.rz1'), nav = document.querySelector('.nav');
  function fit() {{ sec.style.scale = ''; var m = document.querySelector('main'), cs = getComputedStyle(m), avail = m.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - 8, h = sec.scrollHeight; var s = h > avail ? avail / h : 1; sec.style.scale = s < 1 ? s.toFixed(3) : ''; sec.style.transformOrigin = '50% 0'; sec.style.marginBottom = s < 1 ? (-(h - avail)) + 'px' : ''; }}
  fit(); addEventListener('resize', fit); addEventListener('load', fit); document.fonts && document.fonts.ready.then(fit); sec.querySelectorAll('img').forEach(function (i) {{ i.addEventListener('load', fit); }}); }})();
(function () {{
  var f = document.getElementById('flip'), b = document.getElementById('flip-btn');
  function flip() {{ var on = !f.classList.contains('on'); f.classList.toggle('on', on); b.setAttribute('aria-pressed', on); var s = b.querySelector('span'); if (s) s.textContent = on ? 'Show photo' : 'Flip card';
    f.querySelector('.rzf-back').setAttribute('aria-hidden', !on); f.querySelectorAll('.rzf-back a').forEach(function (a) {{ a.tabIndex = on ? 0 : -1; }}); }}
  b && b.addEventListener('click', flip); f && f.querySelector('.rzf-front').addEventListener('click', flip);
  var sg = document.querySelector('.rz-sign'); if (sg) setTimeout(function () {{ sg.classList.add('go'); }}, 600);
  document.addEventListener('click', function (e) {{ var c = e.target.closest('[data-copy]'); if (!c || !navigator.clipboard) return; navigator.clipboard.writeText(c.dataset.copy).then(function () {{ var o = c.textContent; c.textContent = 'Copied'; setTimeout(function () {{ c.textContent = o; }}, 1500); }}).catch(function () {{}}); }});
}})();
</script>'''
    return page('Ryder Ziman — Draft', 'Draft of the new Ryder Ziman page.', body, RYDER_CSS, 'ryder').replace('</head>', '<link rel="stylesheet" href="{{ASSETS}}zs-ryder.css">\n</head>', 1)
# ---------------- Website designs (Dec 7): a gallery of the demos, one big screenshot each, so they show up in Google Images ----------------
# Real <img> tags with descriptive file names (assets/designs/) and alt text. ONLY our own demos, never client sites.
DESIGNS = [  # (demo page, image file (assets/designs/), heading, what it is, alt)
    ('ember-roast', 'coffee-shop-website-design-ember-roast', 'Coffee shop website design', 'Ember Roast is a fictional neighbourhood coffee shop.', 'Coffee shop website design: Ember Roast home page with a 3D latte cup, built by Ziman Sites'),
    ('joule', 'energy-drink-website-design-joule', 'Energy drink website design', 'Joule is a fictional sparkling energy drink brand with a full 7-page site and shop.', 'Energy drink website design: Joule home page with 3D cans, built by Ziman Sites'),
    ('joule', 'energy-drink-landing-page-design-joule', 'Energy drink landing page design', 'The pink "All buzz. No crash." screen of the Joule demo.', 'Energy drink landing page design: Joule All buzz No crash hero, built by Ziman Sites'),
    ('joule', 'energy-drink-flavor-page-design-joule', 'Product flavor page design', 'One of the six flavor screens of the Joule demo.', 'Energy drink flavor page design: Joule Dragon Fruit, built by Ziman Sites'),
    ('aurel', 'headphones-product-website-design-aurel', 'Product launch website design', 'Aurel is a fictional headphone brand launching its first pair.', 'Headphones product website design: Aurel launch page, built by Ziman Sites'),
    ('synthra', 'ai-company-website-design-synthra', 'AI company website design', 'Synthra is a fictional AI agent company.', 'AI company website design: Synthra home page with a space background, built by Ziman Sites'),
    ('afterglow', 'car-detailing-website-design-afterglow', 'Car detailing website design', 'Afterglow is a fictional car detailing business.', 'Car detailing website design: Afterglow home page with neon buttons, built by Ziman Sites'),
    ('ironpath', 'gym-website-design-ironpath', 'Gym website design', 'Ironpath is a fictional strength gym.', 'Gym website design: Ironpath strength gym home page, built by Ziman Sites'),
    ('deduction', 'coding-course-website-design-facet', 'Online course website design', 'Facet is a fictional coding school for beginners.', 'Online course website design: Facet coding school home page, built by Ziman Sites'),
]
COMPONENTS = [  # (where it lives: demo[#section] or one of our pages, image file (assets/designs/), heading, what it does, alt)
    ('ember-roast#build', 'drink-builder-component-coffee-shop-website', 'Drink builder', 'Pick a drink, milk and size and watch the cup fill to match, with price, caffeine and wait time updating live.', 'Interactive drink builder on a coffee shop website'),
    ('ember-roast#menu', 'menu-list-design-coffee-shop-website', 'Menu list', 'A big, readable menu with numbered rows and prices lined up on the right.', 'Coffee shop menu list section'),
    ('ember-roast#roast', 'roast-curve-chart-coffee-shop-website', 'Scroll-driven chart', 'A roast curve that draws itself as you scroll, with a timer and temperature counting up.', 'Animated roast curve chart on a coffee shop website'),
    ('ember-roast#ritual', 'process-steps-section-coffee-shop-website', 'Process steps', 'Four steps laid out as photo cards that slide across as you scroll.', 'Four step process section with photo cards'),
    ('ember-roast#pricing', 'subscription-pricing-cards-coffee-shop', 'Subscription cards', 'Three subscription plans with product photos and the middle plan lifted as the best value.', 'Coffee subscription pricing cards'),
    ('ember-roast#visit', 'opening-hours-section-coffee-shop-website', 'Opening hours', 'Location blurb next to a clean hours table that highlights today.', 'Opening hours and location section on a coffee shop website'),
    ('ember-roast', 'email-signup-section-coffee-shop-website', 'Email sign up', 'A warm closing section with a one-field newsletter sign up.', 'Newsletter sign up section on a coffee shop website'),
    ('ember-roast#about', 'scroll-reveal-text-coffee-shop-website', 'Scroll reveal statement', 'A brand statement that fills in word by word as you scroll.', 'Scroll reveal brand statement on a coffee shop website'),
    ('ember-roast', 'textured-headline-coffee-shop-website', 'Textured headline', 'Giant type filled with a photo of coffee beans.', 'Big headline filled with a coffee bean texture'),
    ('afterglow#services', 'service-cards-car-detailing-website', 'Service cards', 'Four packages with what each includes and a glowing most popular card.', 'Car detailing service package cards'),
    ('afterglow#area', 'service-area-map-car-detailing-website', 'Service area map', 'A glowing county map with every town served, plus the list as tags.', 'Service area map on a car detailing website'),
    ('afterglow#faq', 'faq-accordion-car-detailing-website', 'FAQ accordion', 'Common questions that open one at a time.', 'FAQ accordion on a car detailing website'),
    ('afterglow#book', 'quote-request-form-car-detailing-website', 'Quote request form', 'A short booking form with a gradient submit button.', 'Quote request form on a car detailing website'),
    ('afterglow', 'photo-gallery-grid-car-detailing-website', 'Photo gallery grid', 'A mixed-size gallery of finished cars, each with a label.', 'Photo gallery grid of detailed cars'),
    ('afterglow', 'how-it-works-steps-car-detailing-website', 'How it works', 'Four numbered steps from request to drive away.', 'How it works steps on a car detailing website'),
    ('ironpath#plan', 'workout-plan-builder-gym-website', 'Plan builder', 'Pick a goal and days per week and the week plan builds itself.', 'Interactive workout plan builder on a gym website'),
    ('ironpath#join', 'membership-pricing-cards-gym-website', 'Membership pricing', 'Three monthly plans with the coached plan highlighted.', 'Gym membership pricing cards'),
    ('ironpath#method', 'timeline-section-gym-website', 'Program timeline', 'Three training phases on a timeline with progress bars.', 'Training program timeline on a gym website'),
    ('ironpath', 'stats-row-gym-website', 'Number row', 'Big key numbers in a row of cards.', 'Row of key numbers on a gym website'),
    ('aurel#sound', 'spec-stats-cards-product-website', 'Spec cards', 'Four headline specs with big numbers and short notes.', 'Product spec cards on a headphones website'),
    ('aurel#design', 'materials-feature-list-product-website', 'Feature list with 3D product', 'The 3D headphones turn while a numbered list walks through the materials.', '3D product with a numbered feature list'),
    ('aurel#quiet', 'noise-cancelling-demo-product-website', 'Interactive product demo', 'Switch between Off, Aware and Quiet and the noise meter reacts.', 'Interactive noise cancelling demo on a headphones website'),
    ('aurel#specs', 'tech-specs-table-product-website', 'Tech specs table', 'Every spec on one card in two tidy columns.', 'Technical specs table on a headphones website'),
    ('aurel#order', 'pre-order-checkout-card-product-website', 'Order card', 'The product next to a simple order summary with one button.', 'Pre order card on a product launch website'),
    ('synthra#agent', 'ai-agent-demo-saas-website', 'Live agent demo', 'Pick a task and watch the agent plan it, log each step and ask for approval.', 'Interactive AI agent demo on a SaaS website'),
    ('synthra#pricing', 'saas-pricing-table-ai-company-website', 'SaaS pricing', 'Three plans with a highlighted team tier and book a demo buttons.', 'SaaS pricing table on an AI company website'),
    ('synthra#about', 'feature-cards-saas-website', 'Feature cards', 'Three cards that each show a mini piece of the product.', 'Feature cards with product snippets on a SaaS website'),
    ('deduction#play', 'live-code-editor-course-website', 'Live code editor', 'A real code playground: edit the code and the preview updates as you type.', 'Live code editor on an online course website'),
    ('deduction#path', 'course-curriculum-section-course-website', 'Course curriculum', 'Six modules on a path, with a preview of what you build.', 'Course curriculum section on an online course website'),
    ('deduction#builds', 'project-showcase-carousel-course-website', 'Project showcase', 'Student projects in a sideways scrolling row of glass cards.', 'Project showcase carousel on a course website'),
    ('deduction#pricing', 'course-pricing-cards-online-school', 'Course pricing', 'Free, monthly and lifetime plans side by side.', 'Course pricing cards on an online school website'),
    ('deduction#about', 'benefit-cards-course-website', 'Benefit cards', 'Three benefit cards, each with a small live widget.', 'Benefit cards with widgets on a course website'),
    ('joule#range', 'product-lineup-energy-drink-website', 'Product lineup', 'Every flavor standing in a row with its name and price.', 'Energy drink product lineup section'),
    ('joule#why', 'nutrition-callout-energy-drink-website', 'Product callout', 'A big claim next to the 3D can turning to show its label.', 'Nutrition callout with a 3D can'),
    ('joule#faq', 'faq-section-energy-drink-website', 'FAQ section', 'A bold heading beside a clean list of questions.', 'FAQ section on an energy drink website'),
    ('joule#join', 'newsletter-signup-energy-drink-website', 'Newsletter sign up', 'A loud headline with a single email field.', 'Newsletter sign up on an energy drink website'),
    ('joule-shop#flavors', 'product-grid-ecommerce-energy-drink', 'Product grid', 'Shop cards with a glow in each flavor color, quantity and add to cart.', 'Ecommerce product grid on an energy drink shop'),
    ('joule-shop#mix', 'build-a-box-ecommerce-energy-drink', 'Build your own box', 'Pick 12 cans and watch the box fill up.', 'Build your own box tool on an energy drink shop'),
    ('joule-shop', 'shop-hero-add-to-cart-energy-drink', 'Shop hero and cart toast', 'A shop header with filters and a small added to cart message.', 'Shop hero with add to cart message'),
    ('joule-lab', 'flavor-radar-chart-energy-drink-website', 'Flavor profile chart', 'Pick a flavor and its taste chart reshapes.', 'Flavor profile radar chart on an energy drink website'),
    ('joule-lab#quiz', 'product-quiz-energy-drink-website', 'Product quiz', 'A short quiz that recommends the right flavor.', 'Product finder quiz on an energy drink website'),
    ('joule-story', 'about-page-hero-energy-drink-website', 'About page hero', 'A story page opener with the can floating beside it.', 'About page hero on an energy drink website'),
    ('joule-story#inside', 'ingredient-cards-energy-drink-website', 'Ingredient cards', 'A sideways row of big ingredient cards, one color each.', 'Ingredient cards on an energy drink website'),
    ('joule-story', 'label-callouts-energy-drink-website', 'Label callouts', 'The back of the can with callouts pointing to each part.', 'Product label callouts on an energy drink website'),
    ('joule-club', 'membership-card-generator-website', 'Live membership card', 'Type your name and it appears on the members card right away.', 'Live membership card on a loyalty page'),
    ('joule-club#tiers', 'rewards-tiers-loyalty-program-website', 'Rewards tiers', 'Three loyalty tiers and what each unlocks.', 'Rewards tiers for a loyalty program'),
    ('joule-contact#write', 'contact-form-energy-drink-website', 'Contact form', 'Tabs for the type of message and a simple form.', 'Contact form with tabs on an energy drink website'),
    ('joule-contact', 'contact-page-hero-energy-drink-website', 'Contact page hero', 'A big hello next to the 3D can.', 'Contact page hero on an energy drink website'),
    ('pricing', 'pricing-cards-web-design-agency', 'Pricing cards', 'Three packages with what is included and a glowing popular plan.', 'Pricing cards on the Ziman Sites website'),
    ('pricing', 'price-receipt-calculator-web-design', 'Price receipt', 'Pick a package and a printed receipt shows exactly what you pay.', 'Interactive price receipt on the Ziman Sites website'),
    ('pricing', 'three-step-process-web-design-agency', 'Process steps', 'Three rounds of work with a 3D bar chart beside them.', 'Three step process section on the Ziman Sites website'),
    ('pricing', 'feature-grid-web-design-agency', 'Feature grid', 'Six tools in a tidy grid with icons.', 'Feature grid of included tools on the Ziman Sites website'),
    ('pricing', 'package-picker-popup-web-design', 'Package picker popup', 'A popup to choose a package, with the add-on underneath.', 'Package picker popup on the Ziman Sites website'),
    ('help', 'searchable-help-center-design', 'Searchable help center', 'Ask a question or filter the FAQ by topic.', 'Searchable help center on the Ziman Sites website'),
    ('about#contact', 'contact-form-web-design-agency', 'Contact section', 'Contact details next to a full project form.', 'Contact form on the Ziman Sites website'),
    ('ryder', 'founder-profile-card-design', 'Founder card', 'A flip card with photo, signature and contact buttons.', 'Founder profile card on the Ziman Sites website'),
]
DESIGNS_CSS = """
.wd-hero{padding-block:calc(var(--navh) + 70px) 30px;text-align:center}
.wd-hero h1{font-size:clamp(2.6rem,7vw,6.4rem);max-width:14ch;margin:14px auto 0}
.wd-hero .lede{margin:20px auto 0;max-width:60ch}
.wd-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;padding-block:40px 90px}
@media (max-width:760px){.wd-grid{grid-template-columns:minmax(0,1fr)}}
.wd{margin:0;display:grid;gap:14px;align-content:start;padding:14px 14px 22px;border-radius:26px;background:linear-gradient(180deg,rgba(20,38,96,.42),rgba(7,13,34,.6));box-shadow:inset 0 0 0 1px rgba(150,175,255,.2);transition:box-shadow .4s}
@media (hover:hover) and (pointer:fine){.wd:hover{box-shadow:inset 0 0 0 1px rgba(170,195,255,.6),0 0 0 1px rgba(77,111,224,.3),0 0 70px -6px rgba(61,99,232,.62)}}
.wd a.shot{display:block;border-radius:16px;overflow:hidden;box-shadow:0 20px 50px -20px rgba(0,0,0,.8)}
.wd img{display:block;width:100%;height:auto;aspect-ratio:16/10;object-fit:cover}
.wd figcaption{padding:0 8px;display:grid;gap:6px}
.wd h2{font-size:1.4rem;letter-spacing:-.03em}
.wd p{color:var(--mut);font-size:.95rem;line-height:1.5}
.wd .open{color:#fff;font-weight:700;text-decoration:none;margin-top:4px}
.wd .open:hover{text-decoration:underline}
.wd-sub{padding-top:30px;text-align:center}
.wd-sub h2{font-size:clamp(2rem,4.6vw,3.6rem);letter-spacing:-.04em}
.wd-sub .lede{margin:16px auto 0;max-width:60ch}
.wd-grid.c3{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
@media (max-width:1000px){.wd-grid.c3{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:620px){.wd-grid.c3{grid-template-columns:minmax(0,1fr)}}
.wd-grid.c3 .wd h2{font-size:1.15rem}
.wd .tag{font-family:var(--mono,ui-monospace,monospace);font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:var(--mut)}
"""
def designs():
    by = {d[0]: d for d in DEMOS}
    cards = ''; shown = set()
    for i, (slug, img, head, what, alt) in enumerate(DESIGNS):
        desc = by[slug][4]; desc = desc[0].lower() + desc[1:]
        more = '' if slug in shown else f' A sample site by Ziman Sites: {desc}'; shown.add(slug)
        lazy = '' if i < 2 else ' loading="lazy"'
        cards += (f'<figure class="wd rv"><a class="shot" href="{{{{S:{slug}}}}}"><img src="{{{{ASSETS}}}}designs/{img}.jpg" alt="{alt}" width="1200" height="750"{lazy} decoding="async"></a>'
                  f'<figcaption><h2>{head}</h2><p>{what}{more}</p><a class="open" href="{{{{S:{slug}}}}}">Open the live demo →</a></figcaption></figure>')
    names = {d[0]: d[1] for d in DEMOS}
    comps = ''
    for where, img, head, what, alt in COMPONENTS:
        slug, _, sec = where.partition('#')
        if slug not in ('pricing', 'help', 'about', 'ryder'): href, src = f'{{{{S:{slug}}}}}' + (f'#{sec}' if sec else ''), f'{names[slug.split("-")[0] if slug.startswith("joule") else slug]} demo'
        else: href, src = link(slug) + (f'#{sec}' if sec else ''), 'Ziman Sites'
        comps += (f'<figure class="wd rv"><a class="shot" href="{href}"><img src="{{{{ASSETS}}}}designs/{img}.jpg" alt="{alt}, built by Ziman Sites" width="1200" height="750" loading="lazy" decoding="async"></a>'
                  f'<figcaption><span class="tag">{src}</span><h2>{head}</h2><p>{what}</p><a class="open" href="{href}">See it live →</a></figcaption></figure>')
    body = f"""<section class="wd-hero wrap">
  <p class="k" style="display:flex;justify-content:center">Website designs</p>
  <h1 data-split>Website designs, built by hand.</h1>
  <p class="lede">Custom website designs by Ziman Sites for coffee shops, gyms, car detailers, product brands, tech companies and more. Every one is a live demo you can open and try. These are our own concept sites for fictional businesses, built to show what we can make for yours.</p>
</section>
<section class="wrap"><div class="wd-grid">{cards}</div></section>
<section class="wd-sub wrap"><p class="k" style="display:flex;justify-content:center">Design components</p><h2 data-split>The parts we build with.</h2><p class="lede">Sections and interactive pieces from our demos and our own site: pricing cards, product builders, maps, forms, quizzes and more. Click any one to see it working.</p></section>
<section class="wrap"><div class="wd-grid c3">{comps}</div></section>
<section class="cta"{K({"lx": 0, "ly": .16, "ls": .62, "lry": 6.28, "dust": .6}, {"ly": .2}, at='last')}>
  <div class="lslot " aria-hidden="true"></div>
  <div class="wrap"><p class="k" style="display:flex;justify-content:center;margin-bottom:16px">Like one of these?</p><h2 data-split>Let's design yours.</h2><p class="lede" style="margin:20px auto 0;text-align:center">Custom websites from $284, paid once.</p>
    <div class="actions"><a class="btn" href="{link('pricing')}">See pricing</a><a class="btn ghost" href="{link('portfolio')}">See the portfolio</a></div></div>
</section>"""
    return page('Ziman Sites — Website Designs Draft', 'Draft of the website designs gallery.', body, DESIGNS_CSS, 'designs')
(ROOT / 'src/samples/zs-designs.html').write_text(designs())
print('wrote zs-designs')
(ROOT / 'src/samples/zs-ryder.html').write_text(ryder())
print('wrote zs-ryder')

# the home draft's menu points at the drafts that exist
h = ROOT / 'src/samples/zs-draft.html'; s = h.read_text()
a = s.index('<header class="nav">'); b = s.index('<main>', a)     # the header, the phone menu and the settings panel, all replaced in one go
s = s[:a] + nav('home') + '\n' + s[b:]
a = s.index('<footer'); b = s.index('</footer>', a) + len('</footer>')
s = s[:a] + foot() + s[b:]
s = s.replace('<a class="btn ghost" href="{{P:products}}">See pricing</a>', f'<a class="btn ghost" href="{link("pricing")}">See pricing</a>')
h.write_text(s)
print('updated zs-draft menu')
