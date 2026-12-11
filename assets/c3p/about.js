/* Ziman Sites, /concept-about. Our own code, written from the "About" spec in clients/zs-redesign/c3pages/backgrounds.json:
   a navy aurora (two curtain layers of soft rays hanging from a bright wavy lip) over a dark horizon and ground band.
   - scroll brings the dawn up: the curtain lowers (65% -> 42% of the screen height on a desktop) and brightens (.8 -> 1.1);
   - scrolling makes the curtains sway faster, then they calm down at rest;
   - each chapter that reaches the middle of the screen lifts the front curtain about 15% for half a second;
   - desktop pointer "wind": the rays lean with the pointer's horizontal offset (eased over about a second);
   - phones: the curtain's lip stays near the top (80% -> 72% up the screen), no wind, 30 fps, DPR cap 1.25; reduced motion: one still frame.
   Plus the page itself: the hero comes in when the loader lifts, "Ziman" fills with light from the bottom up as it
   crosses the screen, the chapter rail marks where you are, and the email copy and brief form (FormSubmit, with
   Gmail / email-app fallbacks, exactly as on the live About page). */
(() => {
  'use strict';
  // the curtains' lips and the hill's top line depend only on the screen column: worked out once per column in a small
  // pre-pass (bg.js "pre", a texture as wide as the canvas and 2 rows high: yb | yf, then yg | -, 16 bits each over two
  // bytes) instead of once for every pixel. Same maths, so the same look (the 16-bit values are within 1/30000 of the
  // screen height of the exact ones)
  const PRE = `
#include <c3p-noise>
uniform float u_base;
float lipY(float x, float t, float base, float ph) {
  return base + .06 * sin(x * 2.1 + t * .25 + ph) + .035 * (c3_noise1(x * 4. + t * .12 + ph * 5.) - .5);
}
vec2 pack16(float y){ float k = floor(clamp((y + .5) * .5, 0., 1.) * 65535. + .5); float hi = floor(k / 256.); return vec2(hi, k - hi * 256.) / 255.; }
void main() {
  float asp = u_res.x / u_res.y;
  float x = (gl_FragCoord.x / u_res.x - .5) * max(asp, .75) / 1.6 + .5;   // (as in the main shader)
  float t = u_time;
  if (gl_FragCoord.y < 1.) {
    gl_FragColor = vec4(pack16(lipY(x + .3, t * .8, u_base + .05, 2.4)), pack16(lipY(x, t, u_base, 0.)));
  } else {
    float yg = u_base - .085 + .045 * sin(x * 1.3 + .7) + .05 * (x - .5) + .03 * (c3_noise1(x * 2.6 + 11.) - .5);
    gl_FragColor = vec4(pack16(yg), 0., 0.);
  }
}
`;

  const FRAG = `
#include <c3p-noise>
uniform sampler2D u_pre;   // the per-column values (the pre-pass above)
uniform vec2 u_preRes;
uniform float u_base;    // the curtain's lip, 0..1 of the screen height from the bottom (eased)
uniform float u_int;     // overall intensity (eased)
uniform float u_pulse;   // 0..1, a chapter just came in
uniform float u_wind;    // -1..1, the pointer's lean (desktop)

float rays(float x, float t) {
  float w = c3_noise1(x * 3. + t * .2);
  float n = c3_noise1(x * 38. + .6 * w + t * .35);
  return n * n;
}
// three taps side by side so the streaks stay soft
float rays3(float x, float t) { return (rays(x - .009, t) + 1.4 * rays(x, t) + rays(x + .009, t)) * (1. / 3.4); }
float unpack16(vec2 b){ return (floor(b.x * 255. + .5) * 256. + floor(b.y * 255. + .5)) / 65535. * 2. - .5; }

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float asp = u_res.x / u_res.y;
  float x = (uv.x - .5) * max(asp, .75) / 1.6 + .5;   // the same ray width on any screen shape
  float y = uv.y, t = u_time;
  vec4 c0 = texture2D(u_pre, vec2(gl_FragCoord.x, .5) / u_preRes), c1 = texture2D(u_pre, vec2(gl_FragCoord.x, 1.5) / u_preRes);

  // sky: near black at the top, navy toward the horizon
  vec3 col = mix(vec3(.020, .039, .110), vec3(.039, .078, .200), 1. - smoothstep(.45, 1., y));

  // back curtain: deeper navy, higher, slower, a parallax step to the side
  float yb = unpack16(c0.xy);   // lipY(x + .3, t * .8, u_base + .05, 2.4), from the pre-pass
  float db = y - yb;
  float rb = rays((x + .3 + db * u_wind * .15) * .7 + 3.1, t * .8);
  float Ib = (db > 0. ? exp(-db * 2.2) : exp(db * 60.)) * rb;

  // front curtain: brighter navy, turning ice white near the lip
  float yf = unpack16(c0.zw);   // lipY(x, t, u_base, 0.)
  float df = y - yf;
  float xf = x + df * u_wind * .15;
  float rf = rays3(xf, t);
  float folds = .72 + .28 * c3_noise1(xf * 7. - t * .1 + 40.);
  float If = (df > 0. ? exp(-df * 3.) : exp(df * 60.)) * rf * folds;
  float lip = exp(-(df * 55.) * (df * 55.)) * (.5 + .5 * rf);
  vec3 front = mix(vec3(.165, .310, .769), vec3(.812, .851, .961), exp(-max(df, 0.) * 9.) * .8);
  float boost = u_int * (1. + .15 * u_pulse);

  vec3 c = vec3(.114, .227, .561) * Ib * .55 * u_int + front * If * boost + vec3(.910, .925, .961) * lip * .45 * boost;
  c += vec3(.165, .310, .769) * exp(min(df, 0.) * 7.) * step(df, 0.) * (.35 + .65 * rf) * .6 * boost;   // mist on the water under the lip
  col += 1. - exp(-c * 1.2);
  col = mix(col, vec3(.020, .039, .110), smoothstep(.8, 1.02, y) * .55);   // the sky darkens again toward the top (calm under the menu bar)

  // the ground: a dark hill whose top line never sways (it follows the lowering base, not the curtain)
  float yg = unpack16(c1.xy);   // u_base - .085 + .045 * sin(x * 1.3 + .7) + .05 * (x - .5) + .03 * (c3_noise1(x * 2.6 + 11.) - .5)
  float dg = y - yg;
  float g = 1. - smoothstep(-.012, .012, dg);
  vec3 ground = vec3(.018, .034, .098);
  ground += vec3(.165, .310, .769) * exp(min(dg, 0.) * 18.) * rf * .25 * boost;   // the curtain's faint reflection just under the ridge
  col = mix(col, ground, g);
  col += vec3(.812, .851, .961) * exp(-(dg * 140.) * (dg * 140.)) * .12 * boost;     // a thin rim light along the ridge

  // a soft vignette and a little grain
  vec2 q = (uv - .5) * vec2(1.15, 1.);
  col *= 1. - .28 * smoothstep(.45, 1.1, length(q));
  col += c3_grain(gl_FragCoord.xy, t) * .028;
  gl_FragColor = vec4(col, 1.);
}
`;

  const D = document, html = D.documentElement;
  const sm = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);

  addEventListener('DOMContentLoaded', () => {
    const body = D.body;
    const RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

    // ---------- the hero comes in when the loader lifts ----------
    let went = false;
    const go = () => { if (went) return; went = true; requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('ab-go'))); };
    if (html.classList.contains('loading')) { addEventListener('zs:shown', go, { once: true }); setTimeout(go, 11000); } else go();

    // ---------- the aurora ----------
    let pulseAt = -1, windV = 0;
    const st = { base: .65, int: .8, pulse: 0 };
    const bg = window.C3BG ? C3BG.start({
      frag: FRAG,
      pre: { frag: PRE, size: (s, b) => [b.canvas.width, 2] },   // one texel per screen column, 2 rows
      uniforms: { u_base: .65, u_int: .8, u_pulse: 0, u_wind: 0 },
      dprCap: 2, phoneDprCap: 1.25, scale: .75, phoneFps: 30, fadeMs: 800,
      onFrame(s, bg) {
        const p = s.prog;
        const baseT = s.phone ? .80 - .08 * p : .65 - .23 * p;   // phones: the lip stays high, between the menu bar and the words
        const intT = .8 + .3 * p;
        if (s.first) { st.base = baseT; st.int = intT; }
        const k = 1 - Math.exp(-s.dt / .4);
        st.base += (baseT - st.base) * k; st.int += (intT - st.int) * k;
        // a chapter came in: up in .2 s, held, back down by 1 s
        if (pulseAt >= 0) {
          const e = (s.now - pulseAt) / 1000;
          st.pulse = e < .2 ? sm(e / .2) : e < .5 ? 1 : 1 - sm((e - .5) / .5);
          if (e > 1) { pulseAt = -1; st.pulse = 0; }
        }
        // wind (desktop only): the pointer's horizontal offset, eased over about a second
        const windT = !s.phone && C3BG.fine ? (s.pointer[0] - .5) * 2 * s.hover : 0;
        windV += (windT - windV) * (1 - Math.exp(-s.dt / 1));
        // scrolling makes the curtains sway faster; at rest they calm down
        bg.timeScale = 1 + Math.min(Math.abs(s.scrollV) * .004, 1.5);
        const U = bg.uniforms;
        U.u_base = st.base; U.u_int = st.int; U.u_pulse = st.pulse; U.u_wind = windV;
        return false;
      }
    }) : null;

    // ---------- chapters: the rail marks the one in the middle of the screen; a new one lifts the aurora ----------
    const rail = D.querySelector('.ab-rail');
    const links = rail ? [...rail.querySelectorAll('a[data-ch]')] : [];
    const secs = [...D.querySelectorAll('[data-ch-sec]')];
    let cur = null;
    const mark = id => {
      if (id === cur) return;
      const firstMark = cur === null; cur = id;
      links.forEach(a => a.classList.toggle('on', a.dataset.ch === id));
      if (!firstMark && !RM && bg && bg.ok) pulseAt = performance.now();
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) mark(e.target.dataset.chSec); }), { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
      secs.forEach(s => io.observe(s));
      // the rail fades away over the footer
      const foot = D.querySelector('footer.zf');
      if (rail && foot) new IntersectionObserver(es => es.forEach(e => rail.classList.toggle('ab-off', e.isIntersecting)), { rootMargin: '0px 0px -25% 0px' }).observe(foot);
    }
    if (!cur) mark('top');

    // ---------- "Ziman" fills with light from the bottom up as it crosses the screen ----------
    const nm = D.querySelector('.ab-name-b em');
    if (nm) {
      if (RM) nm.style.setProperty('--fill', '1');
      else {
        let top = 0, hgt = 1, vh = innerHeight, on = false, q = 0, last = -1;
        const measure = () => { const r = nm.getBoundingClientRect(); top = r.top + scrollY; hgt = r.height || 1; vh = innerHeight; upd(); };
        const upd = () => {
          q = 0;
          // 0 when the word's bottom is at the bottom of the screen, 1 once its top reaches 35% from the top
          const bot = top - scrollY + hgt;
          const f = Math.round(sm((vh - bot) / Math.max(1, vh * .65 - hgt)) * 100) / 100;   // 0.01 steps: ~10x fewer repaints, no visible change
          if (f !== last) { last = f; nm.style.setProperty('--fill', String(f)); }
        };
        addEventListener('scroll', () => { if (on && !q) q = requestAnimationFrame(upd); }, { passive: true });
        addEventListener('resize', measure); addEventListener('load', measure); addEventListener('zs:remeasure', measure); addEventListener('zs:shown', measure);
        if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { on = e.isIntersecting; if (on) measure(); }), { rootMargin: '20% 0px 20% 0px' }).observe(nm);
        else on = true;
        measure();
      }
    }

    // ---------- a label that changes eases out and back in (never an instant swap) ----------
    const swap = (btn, text) => {
      const sp = btn.querySelector('span') || btn;
      if (RM) { sp.textContent = text; return; }
      sp.style.opacity = '0';
      setTimeout(() => { sp.textContent = text; sp.style.opacity = '1'; }, 150);
    };

    // ---------- copy the email ----------
    const mailEl = D.getElementById('mail'), cp = D.getElementById('copy');
    const mail = mailEl ? mailEl.textContent.trim() : 'ryder@zimansites.com';
    if (cp) {
      let tm = 0;
      cp.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(mail); swap(cp, 'Copied'); }
        catch (e) { getSelection().selectAllChildren(mailEl); swap(cp, 'Selected'); }
        clearTimeout(tm); tm = setTimeout(() => swap(cp, 'Copy email'), 1600);
      });
    }

    // ---------- the brief goes to the inbox (FormSubmit), with Gmail / email-app fallbacks ----------
    const f = D.getElementById('brief');
    if (f) f.addEventListener('submit', async e => {
      e.preventDefault(); f.classList.remove('ok', 'fail');
      const bad = [...f.querySelectorAll('[required]')].find(i => !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)));
      if (bad) { bad.focus(); bad.classList.add('ab-bad'); setTimeout(() => bad.classList.remove('ab-bad'), 1600); return; }
      const d = Object.fromEntries(new FormData(f)), btn = f.querySelector('[type=submit]');
      btn.disabled = true; swap(btn, 'Sending…');
      const text = `Name: ${d.name}\nEmail: ${d.email}\nBusiness: ${d.business}\nIndustry: ${d.industry}\nDomain: ${d.domain}\n\n${d.message}`;
      // never a long wait: the send keeps going in the background (keepalive) and after 6 s without an answer the
      // visitor sees "sent"; only a real failure (no connection, or an error back) shows the fallback
      try {
        const send = fetch('https://formsubmit.co/ajax/' + mail, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ _subject: 'Website brief: ' + (d.business || d.name), ...d }) });
        const r = await Promise.race([send, new Promise(res => setTimeout(() => res('slow'), 6000))]);
        if (r !== 'slow' && !r.ok) throw 0;
        f.classList.add('ok'); f.reset();
      } catch (err) {
        const s = encodeURIComponent('Website brief: ' + (d.business || d.name)), b = encodeURIComponent(text);
        D.getElementById('gm').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(mail) + '&su=' + s + '&body=' + b;
        D.getElementById('ma').href = 'mailto:' + mail + '?subject=' + s + '&body=' + b;
        f.classList.add('fail');
      }
      btn.disabled = false; swap(btn, 'Send my brief');
    });
  });
})();
