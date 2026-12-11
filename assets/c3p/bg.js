/* Ziman Sites, the pages in the /concept design (/concept-<key>): the shared WebGL background runtime. All our own code, no
   libraries. Each page brings its own fragment shader (written from its spec in clients/zs-redesign/c3pages/backgrounds.json)
   and starts it with window.C3BG.start({...}); this file gives it one fixed full-screen canvas behind the page and runs it:
   - ONE canvas per page (class c3p-bg, fixed, z-index -1, pointer-events none, aria-hidden), one full-screen triangle, WebGL 1;
   - built-in uniforms (declared for you, do not redeclare): u_res (drawing buffer px), u_time (s), u_dpr (buffer px per CSS
     px), u_pointer (0..1, y up, eased; fine pointers only, else .5,.5), u_hover (0..1 eased: a fine pointer is over the
     window), u_scroll (scrollY in px), u_scrollV (eased scroll velocity, px/s, + = down), u_prog (0..1 page progress);
     CSS px in the shader: gl_FragCoord.xy / u_dpr (origin bottom left, y up); bg.rect(el) / bg.point(x, y) convert DOM rects;
   - optional pre-pass (pre: { frag, size(s, bg) -> [w, h] }): a second shader drawn first, each frame, into a small RGBA8
     texture of that size (NEAREST, clamped); the main shader reads it as "uniform sampler2D u_pre; uniform vec2 u_preRes;"
     (declare them). Same built-in and page uniforms as the main shader (u_res is still the canvas). For values that are the
     same over a whole block of pixels (a cell): worked out once per block instead of once per pixel, same look;
   - "#include <c3p-noise>" in a shader pastes our small noise kit: c3_hash, c3_hash2, c3_noise (2D value noise), c3_noise1
     (1D), c3_fbm3, c3_fbm4, c3_grain;
   - fades the canvas in after its first frame (no pop), pauses while the tab is hidden or a popup/menu covers the page,
     draws only the first frame while the loader is up (and tells the loader it is ready: zs:progress);
   - phones (max-width 767px or a coarse pointer, decided once at load): their own DPR cap and an fps cap (30 by default);
     touch screens only resize on a new width (the address bar never resizes it); resolution is NEVER lowered at runtime;
   - prefers-reduced-motion: one still frame (u_time = stillTime), no loop; bg.invalidate() / bg.burst(ms) can still draw;
   - no WebGL (or a software renderer, or a shader error): <html> gets "c3p-nogl", the canvas is removed and the page's CSS
     fallback shows. Reduced motion also sets "c3p-still"; a running background sets "c3p-gl".
   See clients/zs-redesign/c3pages/_example.html for a page that uses all of it. */
(() => {
  'use strict';
  const D = document, W = window, html = D.documentElement;
  const mm = q => !!(W.matchMedia && W.matchMedia(q).matches);
  const RM = mm('(prefers-reduced-motion: reduce)');
  const FINE = mm('(hover: hover) and (pointer: fine)');
  const COARSE = mm('(pointer: coarse)') || !mm('(hover: hover)');
  const LITE = COARSE || mm('(max-width: 767px)');   // decided once: a phone-class device gets the phone caps for good
  const SW = /[?&]c3psw\b/.test(location.search);    // testing only: allow a software WebGL renderer

  const NOISE = `
float c3_hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 c3_hash2(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float c3_noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
  return mix(mix(c3_hash(i), c3_hash(i + vec2(1., 0.)), u.x), mix(c3_hash(i + vec2(0., 1.)), c3_hash(i + vec2(1., 1.)), u.x), u.y); }
float c3_noise1(float x){ float i = floor(x), f = fract(x); float u = f * f * (3. - 2. * f); return mix(c3_hash(vec2(i, 17.)), c3_hash(vec2(i + 1., 17.)), u); }
float c3_fbm3(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 3; i++){ v += a * c3_noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return v / .875; }
float c3_fbm4(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++){ v += a * c3_noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return v / .9375; }
float c3_grain(vec2 fc, float t){ return c3_hash(fc + floor(t * 24.) * 17.13) - .5; }
`;
  const HEAD = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res; uniform float u_time; uniform float u_dpr; uniform vec2 u_pointer; uniform float u_hover;
uniform float u_scroll; uniform float u_scrollV; uniform float u_prog;
varying vec2 v_uv;
`;
  const VERT = 'attribute vec2 a_p; varying vec2 v_uv; void main(){ v_uv = a_p * .5 + .5; gl_Position = vec4(a_p, 0., 1.); }';

  let active = null;   // one background per page

  function start(o) {
    if (active) { console.warn('C3BG: one background per page; the first one keeps running'); return active; }
    o = Object.assign({ dprCap: 2, phoneDprCap: 1.5, scale: 1, fps: 0, phoneFps: 30, fadeMs: 600, onDemand: false, idleFps: 0,
      phoneIdleFps: null, alpha: false, clear: null, pointerEase: .25, scrollEase: .3, stillTime: 0, uniforms: {} }, o || {});
    let frag = o.frag || '';
    if (typeof frag !== 'string' || /^[#.][\w-]+$/.test(frag)) { const el = typeof frag === 'string' ? D.querySelector(frag) : frag; frag = el ? el.textContent : ''; }
    // phones, pages that opt in (nativeScroll): the canvas lives in the document, a little taller than the screen, so the
    // phone scrolls it with the page between our frames (no stutter against the text); each frame moves it back over the
    // screen. The shader still sees the screen: gl_FragCoord is shifted so (0, 0) is the screen's bottom left, as before.
    const NATIVE = !!o.nativeScroll && COARSE && !RM;
    if (NATIVE) frag = frag.replace(/gl_FragCoord/g, 'c3_FC');
    frag = (NATIVE ? HEAD + 'uniform float u_c3oy;\n#define c3_FC (gl_FragCoord - vec4(0., u_c3oy, 0., 0.))\n' : HEAD) + frag.replace(/^[ \t]*#include\s*<c3p-noise>[ \t]*$/m, NOISE);
    const PRE = o.pre && o.pre.frag ? HEAD + o.pre.frag.replace(/^[ \t]*#include\s*<c3p-noise>[ \t]*$/m, NOISE) : null;
    const U = o.uniforms;
    const cap = (LITE ? o.phoneDprCap : o.dprCap) || 1;
    const fps = LITE ? o.phoneFps : o.fps;
    const idleFps = LITE && o.phoneIdleFps != null ? o.phoneIdleFps : o.idleFps;
    const ondemand = !!o.onDemand;

    let running = true, raf = 0, idleT = 0, lastT = 0, lastDraw = 0, frames = 0, want = true, burstUntil = 0, more = false;
    const cv = D.createElement('canvas');
    // nativeScroll (Dec 11, Ryder's iPhone video of the Ryder page: the glow slid off the card while scrolling): iPhones show
    // a WebGL canvas's new picture a frame apart from its new position, so moving the WebGL canvas every frame made the light
    // jump against the page. Now WebGL draws off screen and each frame is copied into a plain 2D canvas (vis); the copy and
    // the move land on screen together, like the Home page's ending on phones.
    const vis = NATIVE ? D.createElement('canvas') : cv;   // the canvas the page shows
    const ctx2 = NATIVE ? vis.getContext('2d', { alpha: !!o.alpha }) : null;
    vis.style.cssText = (NATIVE ? 'position:absolute;will-change:transform;' : 'position:fixed;') + 'left:0;top:0;width:100%;height:100vh;z-index:-1;pointer-events:none;display:block';
    vis.style.height = '100lvh';   // the largest viewport: the address bar never uncovers an edge
    vis.className = 'c3p-bg'; vis.setAttribute('aria-hidden', 'true');
    vis.style.opacity = '0'; vis.style.transition = 'opacity ' + Math.max(0, +o.fadeMs || 0) + 'ms ease';

    const bg = active = {
      canvas: cv, gl: null, ok: false, phone: LITE, reduced: RM, timeScale: 1, uniforms: U,
      w: 1, h: 1, dpr: 1,
      set(name, v) { U[name] = v; if (v && typeof v === 'object' && (v.tex || isSrc(v))) texDirty.add(name); kick(); return bg; },
      texture(name, src, opt) { U[name] = Object.assign({ tex: src }, opt || {}); texDirty.add(name); kick(); return bg; },
      invalidate() { want = true; kick(); return bg; },
      burst(ms) { burstUntil = Math.max(burstUntil, performance.now() + (ms || 500)); kick(); return bg; },
      rect(r) { if (r && r.getBoundingClientRect) r = r.getBoundingClientRect(); return [r.left, bg.h - r.bottom, r.right, bg.h - r.top]; },
      point(x, y) { return [x, bg.h - y]; },
      uv(x, y) { return [x / bg.w, 1 - y / bg.h]; },
      stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; clearTimeout(idleT); },
      resume() { if (!bg.ok || running) return; running = true; lastT = 0; kick(); }
    };

    const fail = why => {
      if (why) console.warn('C3BG: still background (' + why + ')');
      html.classList.add('c3p-nogl'); html.classList.remove('c3p-gl');
      if (vis.parentNode) vis.remove();
      bg.ok = false; running = false; ready();
    };
    let readied = false;
    const ready = () => { if (readied) return; readied = true; setTimeout(() => dispatchEvent(new CustomEvent('zs:progress', { detail: 1 })), 0); };

    if (RM) html.classList.add('c3p-still');
    let gl = null;
    try {
      gl = cv.getContext('webgl', { alpha: !!o.alpha, antialias: false, depth: false, stencil: false, premultipliedAlpha: true,
        preserveDrawingBuffer: false, failIfMajorPerformanceCaveat: !SW });
    } catch (e) { gl = null; }
    if (!gl) { fail('no WebGL'); return bg; }
    bg.gl = gl;

    // ---------- program, the triangle, uniforms ----------
    let prog = null, buf = null, info = {}, texs = {}, units = {}, flat = {};
    let preProg = null, preInfo = null, preFbo = null, preTex = null, preUnit = 0, preW = 0, preH = 0;   // the optional pre-pass
    const texDirty = new Set();
    const isSrc = v => (W.HTMLCanvasElement && v instanceof HTMLCanvasElement) || (W.HTMLImageElement && v instanceof HTMLImageElement) ||
      (W.ImageBitmap && v instanceof ImageBitmap) || (W.ImageData && v instanceof ImageData) || (W.HTMLVideoElement && v instanceof HTMLVideoElement);
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) {
        const log = gl.getShaderInfoLog(s) || '';
        const lines = src.split('\n').map((l, i) => String(i + 1).padStart(4) + '  ' + l).join('\n');
        console.error('C3BG shader error:\n' + log + '\n' + lines); return null; }
      return s; };
    const link = src => {
      const v = sh(gl.VERTEX_SHADER, VERT), f = sh(gl.FRAGMENT_SHADER, src); if (!v || !f) return null;
      const p = gl.createProgram(); gl.attachShader(p, v); gl.attachShader(p, f); gl.bindAttribLocation(p, 0, 'a_p'); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error('C3BG link error: ' + gl.getProgramInfoLog(p)); return null; }
      return p;
    };
    const uniformsOf = p => {
      const out = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); out[a.name.replace(/\[0\]$/, '')] = { loc: gl.getUniformLocation(p, a.name), type: a.type, size: a.size }; }
      return out;
    };
    const build = () => {
      prog = link(frag); if (!prog) return false;
      preProg = PRE ? link(PRE) : null; if (PRE && !preProg) return false;
      gl.useProgram(prog);
      buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      info = uniformsOf(prog); preInfo = preProg ? uniformsOf(preProg) : null;
      texs = {}; units = {}; let unit = 0;
      // one texture unit per page texture (shared by both programs); the pre-pass result gets the next one
      [info, preInfo || {}].forEach(inf => { for (const name in inf) if (inf[name].type === gl.SAMPLER_2D && name !== 'u_pre' && units[name] == null) { units[name] = unit++; texDirty.add(name); } });
      preUnit = unit;
      [[prog, info], [preProg, preInfo]].forEach(([p, inf]) => { if (!p) return; gl.useProgram(p);
        for (const name in inf) if (inf[name].type === gl.SAMPLER_2D) gl.uniform1i(inf[name].loc, name === 'u_pre' ? preUnit : units[name]); });
      gl.useProgram(prog);
      if (preProg) {
        preTex = gl.createTexture(); preW = preH = 0;
        gl.activeTexture(gl.TEXTURE0 + preUnit); gl.bindTexture(gl.TEXTURE_2D, preTex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        preFbo = gl.createFramebuffer();
      }
      const c = o.clear; if (c) { const k = col(c); gl.clearColor(k[0], k[1], k[2], k[3]); }
      return true;
    };
    // the pre-pass target follows the size the page asks for (re-allocated only when it changes)
    const preSize = (w, h) => {
      w = Math.max(1, Math.min(maxPx, Math.round(w))); h = Math.max(1, Math.min(maxPx, Math.round(h)));
      if (w === preW && h === preH) return;
      preW = w; preH = h;
      gl.activeTexture(gl.TEXTURE0 + preUnit); gl.bindTexture(gl.TEXTURE_2D, preTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, preFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, preTex, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    };
    const col = c => { if (Array.isArray(c)) return [c[0], c[1], c[2], c[3] == null ? 1 : c[3]];
      const m = String(c).replace('#', ''), h = m.length === 3 ? m.replace(/./g, x => x + x) : m;
      return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255, 1]; };
    const pot = n => (n & (n - 1)) === 0;
    const upload = name => {
      const v = U[name], spec = v && v.tex ? v : { tex: v }, src = spec.tex; if (!src || units[name] == null) return;
      let t = texs[name]; if (!t) t = texs[name] = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + units[name]); gl.bindTexture(gl.TEXTURE_2D, t);
      const fmt = spec.format === 'luminance_alpha' ? gl.LUMINANCE_ALPHA : spec.format === 'luminance' ? gl.LUMINANCE : spec.format === 'alpha' ? gl.ALPHA : gl.RGBA;
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, !!spec.flipY);
      try { gl.texImage2D(gl.TEXTURE_2D, 0, fmt, fmt, gl.UNSIGNED_BYTE, src); } catch (e) { console.error('C3BG texture ' + name, e); return; }
      const w = src.width || src.naturalWidth || src.videoWidth || 0, h = src.height || src.naturalHeight || src.videoHeight || 0;
      const filt = spec.filter === 'nearest' ? gl.NEAREST : gl.LINEAR;
      const rep = spec.wrap === 'repeat' && pot(w) && pot(h) ? gl.REPEAT : gl.CLAMP_TO_EDGE;   // WebGL 1: repeat only on power-of-two sizes
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filt); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filt);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, rep); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, rep);
    };
    const toF32 = (name, v) => {
      if (v instanceof Float32Array) return v;
      if (!Array.isArray(v)) return null;
      const out = []; (function f(a) { for (const x of a) Array.isArray(x) ? f(x) : out.push(+x || 0); })(v);
      let b = flat[name]; if (!b || b.length !== out.length) b = flat[name] = new Float32Array(out.length);
      b.set(out); return b;
    };
    const setU = (name, v, inf) => {
      const u = (inf || info)[name]; if (!u || v == null) return;
      const T = u.type, L = u.loc;
      if (T === gl.SAMPLER_2D) return;
      if (T === gl.FLOAT) { if (typeof v === 'number' && u.size === 1) gl.uniform1f(L, v); else { const a = toF32(name, typeof v === 'number' ? [v] : v); a && gl.uniform1fv(L, a); } return; }
      if (T === gl.INT || T === gl.BOOL) { if (typeof v === 'number' || typeof v === 'boolean') gl.uniform1i(L, +v); else gl.uniform1iv(L, new Int32Array(toF32(name, v))); return; }
      const a = toF32(name, v); if (!a) return;
      if (T === gl.FLOAT_VEC2) gl.uniform2fv(L, a); else if (T === gl.FLOAT_VEC3) gl.uniform3fv(L, a); else if (T === gl.FLOAT_VEC4) gl.uniform4fv(L, a);
      else if (T === gl.FLOAT_MAT2) gl.uniformMatrix2fv(L, false, a); else if (T === gl.FLOAT_MAT3) gl.uniformMatrix3fv(L, false, a); else if (T === gl.FLOAT_MAT4) gl.uniformMatrix4fv(L, false, a);
    };

    // ---------- size: CSS size of the canvas (100% x 100lvh) times a FIXED pixel ratio ----------
    let maxPx = 8192, maxScroll = 1, docH = 1, MG = 0, vpH = 1, oyB = 0;   // MG: the extra CSS px above and below (nativeScroll)
    const size = () => {
      if (NATIVE) vis.style.height = '100lvh';
      const r = vis.getBoundingClientRect();
      bg.w = Math.max(1, r.width || innerWidth); bg.h = Math.max(1, r.height || innerHeight);
      if (NATIVE) { MG = Math.round(Math.max(120, bg.h * .2)); vis.style.height = (bg.h + 2 * MG) + 'px'; }
      const ch = bg.h + 2 * MG;
      const want = Math.min(W.devicePixelRatio || 1, cap) * (o.scale || 1);
      const k = Math.min(want, maxPx / bg.w, maxPx / ch);
      const pw = Math.max(1, Math.round(bg.w * k)), ph = Math.max(1, Math.round(ch * k));
      if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
      bg.dpr = pw / bg.w; vpH = MG ? Math.round(bg.h * bg.dpr) : ph;
      gl.viewport(0, 0, pw, ph);
    };
    const measure = () => { docH = (D.scrollingElement || html).scrollHeight; maxScroll = Math.max(1, docH - innerHeight); };
    // nativeScroll: put the canvas over the screen for this frame (never past the end of the page, so it adds no scroll)
    const place = () => {
      const ch = bg.h + 2 * MG, dp = W.devicePixelRatio || 1;
      const top = Math.round(Math.max(0, Math.min(sy - MG, docH - ch)) * dp) / dp;
      vis.style.transform = 'translate3d(0,' + top + 'px,0)';
      oyB = ((top + ch) - (sy + bg.h)) * bg.dpr;
    };

    // ---------- state the frame reads (events only write numbers; nothing in the frame reads layout) ----------
    let t = RM ? +o.stillTime || 0 : 0, sy = scrollY, lastSy = scrollY, sv = 0;
    const P = [.5, .5], PT = [.5, .5]; let hv = 0, hvT = 0;
    const s = { t: 0, dt: 0, now: 0, w: 1, h: 1, dpr: 1, phone: LITE, reduced: RM, scroll: 0, scrollV: 0, prog: 0, pointer: P, hover: 0, frame: 0, first: true };
    let held = html.classList.contains('loading');   // under the loader only the first frame is drawn
    // a popup, the settings panel or the phone menu covers the page: nothing is drawn under it (no work, no blur redraws)
    const panels = [...D.querySelectorAll('.stp, .setp')], dialogs = D.getElementsByTagName('dialog');
    const covered = () => { if (D.body.classList.contains('menu-open')) return true;
      for (const p of panels) if (p.classList.contains('open')) return true;
      for (let i = 0; i < dialogs.length; i++) if (dialogs[i].open) return true; return false; };

    function kick() {
      if (!running || raf || D.hidden || !bg.ok) return;
      clearTimeout(idleT); idleT = 0;
      raf = requestAnimationFrame(frame);
    }
    function frame(now) {
      raf = 0;
      if (!running || D.hidden) return;
      if (frames && (held || covered())) { lastT = 0; if (!held) idleT = setTimeout(kick, 250); return; }   // paused: look again in a moment
      const iv = fps > 0 ? 1000 / fps : 0;
      if (iv && lastDraw && now - lastDraw < iv - 4) { raf = requestAnimationFrame(frame); return; }
      try { draw(now); } catch (e) { console.error('C3BG frame error', e); running = false; return; }
      next(now);
    }
    function draw(now) {
      const dt = lastT ? Math.min(.1, (now - lastT) / 1000) : 1 / 60;
      lastT = now; lastDraw = now;
      sy = scrollY;
      if (NATIVE) place();
      const raw = frames ? (sy - lastSy) / Math.max(dt, 1 / 240) : 0; lastSy = sy;
      sv += (raw - sv) * (1 - Math.exp(-dt / Math.max(.01, o.scrollEase)));
      if (Math.abs(sv) < .5 && raw === 0) sv = 0;
      const ke = 1 - Math.exp(-dt / Math.max(.01, o.pointerEase));
      P[0] += (PT[0] - P[0]) * ke; P[1] += (PT[1] - P[1]) * ke; hv += (hvT - hv) * ke;
      if (!RM) t += dt * bg.timeScale;
      s.t = t; s.dt = dt; s.now = now; s.w = bg.w; s.h = bg.h; s.dpr = bg.dpr; s.scroll = sy; s.scrollV = sv;
      s.prog = Math.min(1, Math.max(0, sy / maxScroll)); s.hover = hv; s.frame = frames; s.first = !frames;
      more = !!(o.onFrame && o.onFrame(s, bg));
      texDirty.forEach(upload); texDirty.clear();
      const vals = {};
      for (const k in U) if (info[k] || (preInfo && preInfo[k])) vals[k] = typeof U[k] === 'function' ? U[k](s) : U[k];
      const setAll = inf => {
        setU('u_res', [cv.width, vpH], inf); setU('u_c3oy', oyB, inf); setU('u_time', t, inf); setU('u_dpr', bg.dpr, inf); setU('u_pointer', P, inf); setU('u_hover', hv, inf);
        setU('u_scroll', sy, inf); setU('u_scrollV', sv, inf); setU('u_prog', s.prog, inf); setU('u_preRes', [preW, preH], inf);
        for (const k in vals) if (inf[k]) setU(k, vals[k], inf);
      };
      if (preProg) {   // the pre-pass: into its own small texture first
        const ps = o.pre.size ? o.pre.size(s, bg) : [cv.width, cv.height];
        preSize(ps[0], ps[1]);
        gl.bindFramebuffer(gl.FRAMEBUFFER, preFbo); gl.viewport(0, 0, preW, preH);
        gl.useProgram(preProg); setAll(preInfo);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height);
      }
      gl.useProgram(prog);
      setAll(info);
      if (o.alpha || o.clear) gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (ctx2) {   // nativeScroll: copy the frame into the canvas the page shows (same frame as its move)
        if (vis.width !== cv.width || vis.height !== cv.height) { vis.width = cv.width; vis.height = cv.height; }
        ctx2.globalCompositeOperation = 'copy'; ctx2.drawImage(cv, 0, 0);
      }
      want = false;
      if (!frames++) {   // first frame: fade the canvas in, tell the loader, then wait for the page to show
        html.classList.add('c3p-gl');
        requestAnimationFrame(() => { vis.style.opacity = '1'; });
        ready();
      }
    }
    function next(now) {
      if (held) return;   // zs:shown starts it
      const moving = Math.abs(PT[0] - P[0]) + Math.abs(PT[1] - P[1]) > 1e-4 || Math.abs(hvT - hv) > 1e-3 || sv !== 0 || scrollY !== sy;
      if (now < burstUntil || want || more) { kick(); return; }
      if (RM) return;                               // one still frame
      if (!ondemand) { kick(); return; }
      if (moving) { kick(); return; }
      if (idleFps > 0) idleT = setTimeout(kick, 1000 / idleFps);
    }

    // ---------- events (each only stores numbers and maybe asks for a frame) ----------
    const isTouch = COARSE;
    let lw = innerWidth, lh = innerHeight;
    const onResize = () => {
      if (isTouch && innerWidth === lw) return;   // the address bar sliding never resizes the canvas
      if (!isTouch && innerWidth === lw && innerHeight === lh) return;
      lw = innerWidth; lh = innerHeight; size(); measure(); want = true; kick();
    };
    addEventListener('resize', onResize);
    addEventListener('orientationchange', () => { lw = -1; setTimeout(onResize, 120); });
    addEventListener('scroll', () => { if (ondemand && !RM) kick(); }, { passive: true });
    if (FINE) {
      addEventListener('pointermove', e => { if (e.pointerType === 'touch') return;
        PT[0] = e.clientX / bg.w; PT[1] = 1 - e.clientY / bg.h; hvT = 1; if (!RM) kick(); }, { passive: true });
      D.addEventListener('mouseout', e => { if (!e.relatedTarget) { hvT = 0; if (!RM) kick(); } }, { passive: true });
      addEventListener('blur', () => { hvT = 0; if (!RM) kick(); });
    }
    D.addEventListener('visibilitychange', () => { if (D.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; clearTimeout(idleT); } else { lastT = 0; want = true; kick(); } });
    addEventListener('zs:shown', () => { if (held) { held = false; lastT = 0; want = true; kick(); } });
    if (held) setTimeout(() => { if (held) { held = false; lastT = 0; kick(); } }, 10000);
    addEventListener('load', measure); addEventListener('zs:remeasure', measure);
    if (W.ResizeObserver) { let q = 0; new ResizeObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; measure(); }); }).observe(D.body); }
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); bg.ok = false; if (raf) cancelAnimationFrame(raf); raf = 0; }, false);
    cv.addEventListener('webglcontextrestored', () => { texDirty.clear(); if (build()) { bg.ok = true; size(); want = true; kick(); } else fail('lost'); }, false);

    // ---------- go ----------
    D.body.insertBefore(vis, D.body.firstChild);
    maxPx = Math.min(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) || 8192, (gl.getParameter(gl.MAX_VIEWPORT_DIMS) || [8192])[0] || 8192, 8192);
    if (!build()) { fail('shader error'); return bg; }
    bg.ok = true;
    size(); measure();
    kick();
    return bg;
  }

  W.C3BG = { start, phone: LITE, reduced: RM, fine: FINE, NOISE };
})();
