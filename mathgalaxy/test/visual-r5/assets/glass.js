/* ==========================================================================
   首页大标题的晶体字。经典脚本，零依赖，只在首页加载；由 home.js 在画好星空之后调用。
   --------------------------------------------------------------------------
   字是一块吹圆了的透明晶体，不是贴图也不是描边：
     ① 形体（只在排版变化时算一次）：在字形里解 ∇²u = −1（边上 u = 0）。h = √(2u) 对一根直笔画
        恰好是半圆柱，对任何字形都是处处光滑的鼓面 —— 没有中线的折痕，也没有「倒角一圈亮边」。
     ② 光（每帧）：按鼓面的法线折射字后面**真的那片星空**；左上一盏柔光灯在肩上留下一道细高光，
        穿过晶体后在另一侧聚成一片亮（玻璃之所以像玻璃，靠的是这一片）；厚的地方微微发乳。
     ③ 里面的星光：两层细星与一条很淡的星河，沿同一条弯流慢慢走；星点在着色器里按真实像素算，
        多高的屏幕密度都是清楚的点。
   轮廓用屏幕原生分辨率的字形，⛔ 不为省电降分辨率：画不动就少画几帧，再画不动就停在一帧。
   字形、排版不归它管：标题仍是普通文字（可选中、可朗读、能被检索），画面盖在同一个位置，
   随页面一起滚走，不散、不淡。没有 WebGL2 时退回 home.css 里的渐变字。

   MGGlass.mount({ ttl, sky, view, touch, still }) → { resize, sweep, wake, at, stop, info } | null
   ========================================================================== */
(function (win) {
  'use strict';
  var doc = win.document;
  var VERT = '#version 300 es\nin vec2 a;out vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  var LOOK = `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 v; out vec4 o;
uniform sampler2D uC, uU, uK, uN;              // 字形覆盖率 · 鼓面 u · 背后的星空 · 噪声
uniform vec2 uR, uTexel, uTilt; uniform vec4 uKr;
uniform float uEm, uPx, uTm, uFlash, uH;
const vec3 V = vec3(0., 0., 1.);
float U(vec2 p) { return texture(uU, p / uR).r; }
vec3 K(vec2 p, float l) { return textureLod(uK, p * uKr.xy + uKr.zw, l).rgb; }
vec2 hash(vec2 p) { vec3 q = fract(p.xyx * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
/* 每格一颗星，整颗都在格子里，只查一格 */
float stars(vec2 p, float cell, float keep, float size, float t) {
  vec2 g = p / cell, id = floor(g), h = hash(id), k = hash(id + 71.7);
  if (k.x > keep) return 0.;
  vec2 d = (g - id - .28 - h * .44) * cell; float r = max(size * (.6 + .8 * k.y), uPx * .62 / uEm), q = dot(d, d) / (r * r);
  return (exp(-q * 1.5) + .16 * exp(-q * .16)) * (.62 + .38 * sin(t * (.5 + k.y) + k.x * 40.)) * (.45 + .55 * h.x);
}
void main() {
  vec2 px = v * uR, q = px / uEm; float t = uTm, cov = texture(uC, v).a;
  vec3 L = normalize(vec3(-.52 + .10 * sin(t * .17) + uTilt.x * .22, -.66 + .06 * cos(t * .13) + uTilt.y * .2, .62));

  /* 字落在星空上的影：右下一层很软的暗 */
  float sh = 0.; for (int i = 0; i < 4; i++) { float f = float(i); sh += textureLod(uC, (px - vec2(.028, .040) * uEm * (.5 + f * .55)) / uR, 2.2 + f).a; }
  vec4 back = vec4(0., 0., 0., min(.5, sh * .135));
  if (cov < .003) { o = back; return; }

  /* 鼓面与法线 */
  vec2 e = uTexel * 1.25;
  float u0 = max(U(px), 0.), h = sqrt(2. * u0 + 1e-6) / uEm;
  vec2 g = vec2(U(px + vec2(e.x, 0.)) - U(px - vec2(e.x, 0.)), U(px + vec2(0., e.y)) - U(px - vec2(0., e.y))) / (2. * e);
  vec2 s = g / max(h * uEm, uEm * .012);                  // ∇h
  s *= .92 / sqrt(1. + dot(s, s) * .10);                  // 贴边处的坡收一收，免得糊成一圈
  vec3 n = normalize(vec3(-s, 1.));
  float th = clamp(h / uH, 0., 1.), rim = 1. - n.z;

  /* 透过去的星空 */
  vec3 d = refract(-V, n, 1. / 1.46);
  vec2 off = d.xy / max(-d.z, .3) * (h * .9 + .055) + uTilt * .02;
  float lod = 1. + rim * 2.6;
  vec3 far = vec3(K(px + off * uEm * .98, lod).r, K(px + off * uEm, lod).g, K(px + off * uEm * 1.02, lod).b);
  vec3 col = far * 1.15 + far * far * 1.3;

  /* 晶体里的光：冰蓝、淡紫与暖白慢慢换位；不是均匀的一层漆，而是哪里有光、哪里就亮 */
  vec2 m = q - s * h * .55;                               // 里面的东西比表面深一点：有视差
  float a1 = texture(uN, m * .11 + vec2(-t * .0045, t * .0016)).r, a2 = texture(uN, m * vec2(.19, .30) + vec2(-t * .010, .3)).g, a3 = texture(uN, m * vec2(.42, .55) + vec2(-t * .014, t * .004)).r;
  float hue = clamp(px.x / uR.x * .92 + q.y * .04 - .06 + (a1 - .5) * .7, 0., 1.);
  vec3 tint = mix(mix(vec3(.26, .60, 1.), vec3(.62, .46, 1.), smoothstep(.10, .50, hue)), vec3(1., .66, .62), smoothstep(.52, .92, hue) * .80);
  float river = smoothstep(.40, .78, a2 * .72 + a3 * .28);
  float lam = dot(n, L), side = dot(n.xy, -normalize(L.xy));
  float through = smoothstep(-.35, .80, side);            // 光从左上进、在右下聚拢
  float milk = (.35 + .65 * th) * (.12 + .46 * river * river);
  col += tint * milk;
  col += mix(tint, vec3(.95, .97, 1.), .25 + .60 * through) * pow(through, 2.1) * (1.15 + .40 * river);
  col += mix(tint, vec3(1.), .5) * smoothstep(.30, .85, rim) * .42;          // 四周一圈柔和的亮：从暗处托出轮廓
  /* 迎光的肩：先暗一线再起高光，体积就出来了 */
  col *= 1. - .38 * smoothstep(.10, .85, -side) * smoothstep(.62, .20, rim);

  /* 里面的星 */
  vec2 w = m + vec2(0., .055 * sin(m.x * 2.1 + t * .05)); vec2 go = vec2(-t * .016, 0.);
  float st = stars(w + go, .062, .50, .0050, t) + .8 * stars(w * 1.0 + go * 1.7 + 9.3, .047, .42, .0036, t * 1.3) + 1.25 * stars(w + go * .7 + 4.1, .21, .55, .0098, t * .7);
  col += mix(tint, vec3(1.), .78) * st * (.42 + 1.5 * river + .25 * th);

  /* 表面：天光、柔光灯、细高光 */
  vec3 r = reflect(-V, n);
  float fr = .03 + .85 * pow(rim, 2.6);
  vec3 sky = mix(vec3(.10, .13, .26), vec3(.86, .91, 1.), smoothstep(.45, -.75, r.y + r.x * .35));
  col = mix(col, sky, fr);
  float lamp = dot(r, L), box = smoothstep(.80, .93, lamp), key = smoothstep(.955, .985, lamp);
  col += vec3(.84, .90, 1.) * box * .26 + vec3(1.) * key * .95;
  float kick = smoothstep(.90, .99, dot(r, normalize(vec3(.62, .60, .50))));
  col += vec3(1., .92, .84) * kick * .40;

  /* 一道很宽、很淡的光慢慢走过；开屏那一下亮一些 */
  float x = q.x + q.y * .35, span = uR.x / uEm + 2.4;
  float crest = exp(-pow((x + 1.2 - fract(t / 17.) * span) / .42, 2.)) * .20 + uFlash * exp(-pow((x - (1. - uFlash) * 4.) / .6, 2.)) * .7;
  col += mix(tint, vec3(1.), .5) * crest * (.35 + through + st);

  col = 1. - exp(-col * 1.45);                            // 亮处收住，不冲成一片白
  o = vec4(col, 1.) * cov + back * (1. - cov);
}`;

  /** 字形里解 ∇²u = −1。只在笔画里头迭代，笔画窄，几十遍就到位 */
  function inflate(img, w, h) {
    var n = w * h, u = new Float32Array(n), at = [], i, k, y, x;
    for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) { i = y * w + x; if (img[i * 4 + 3] > 127) at.push(i); }
    var idx = [Int32Array.from(at.filter(function (i) { return ((i % w) + (i / w | 0)) & 1; })), Int32Array.from(at.filter(function (i) { return !(((i % w) + (i / w | 0)) & 1); }))];
    for (var it = 0; it < 90; it++) {
      var om = it < 8 ? 1.3 : it < 70 ? 1.86 : 1.2;
      for (k = 0; k < 2; k++) { var L = idx[k]; for (var j = 0; j < L.length; j++) { i = L[j]; u[i] += om * ((u[i - 1] + u[i + 1] + u[i - w] + u[i + w] + 1) * 0.25 - u[i]); } }
    }
    var top = 0, t = new Float32Array(n);
    for (i = 0; i < n; i++) if (u[i] > top) top = u[i];
    for (var pass = 0; pass < 2; pass++) {                 // 抹掉像素台阶
      for (y = 0; y < h; y++) for (x = 1; x < w - 1; x++) { i = y * w + x; t[i] = (u[i - 1] + u[i + 1]) * 0.25 + u[i] * 0.5; }
      for (y = 1; y < h - 1; y++) for (x = 0; x < w; x++) { i = y * w + x; u[i] = (t[i - w] + t[i + w]) * 0.25 + t[i] * 0.5; }
    }
    return { u: u, top: Math.max(0, top) };
  }

  var cloud = null;
  function noiseTile() {                                    // 两种柔和的周期噪声，128 见方
    if (cloud) return cloud;
    var N = 128, seed = 20261225, px = new Float32Array(N * N * 2), out = new Uint8Array(N * N * 4), i;
    function rnd() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
    [[2, 5, 9], [3, 7, 13]].forEach(function (oct, ch) {
      var amp = 1, lo = 1e9, hi = -1e9;
      oct.forEach(function (c) {
        var g = new Float32Array(c * c); for (i = 0; i < c * c; i++) g[i] = rnd();
        for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
          var fx = x / N * c, fy = y / N * c, x0 = fx | 0, y0 = fy | 0, u = fx - x0, v = fy - y0, x1 = (x0 + 1) % c, y1 = (y0 + 1) % c;
          u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
          px[(y * N + x) * 2 + ch] += amp * ((g[y0 * c + x0] * (1 - u) + g[y0 * c + x1] * u) * (1 - v) + (g[y1 * c + x0] * (1 - u) + g[y1 * c + x1] * u) * v);
        }
        amp *= 0.5;
      });
      for (i = ch; i < px.length; i += 2) { lo = Math.min(lo, px[i]); hi = Math.max(hi, px[i]); }
      for (i = 0; i < N * N; i++) out[i * 4 + ch] = Math.round((px[i * 2 + ch] - lo) / (hi - lo) * 255);
    });
    return (cloud = out);
  }

  function mount(o) {
    var ttl = o.ttl, spans = [].slice.call(ttl.querySelectorAll('span')), root = doc.documentElement;
    if (!spans.length || !win.WebGL2RenderingContext) return null;
    var gl = null, cv = null, P = null, L = {}, tex = {}, box, em, S = 1, slow = false, cost = 0, lost = false, dead = false, high = 0.1;
    var tilt = [0, 0], aim = [0, 0], flash = 0, raf = 0, T = 7, last = 0, every = 0, lag = 0, on = false, seenY = -1, top = 0, left = 0, crop = null, seenW = 0, texel = [1, 1];

    function setup() {
      cv = doc.createElement('canvas'); cv.className = 'glass'; cv.setAttribute('aria-hidden', 'true');
      gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
      if (!gl) return false;
      var info = gl.getExtension('WEBGL_debug_renderer_info'), name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
      slow = /swiftshader|llvmpipe|software|basic render/i.test(name);
      P = gl.createProgram();
      [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, LOOK]].forEach(function (x) {
        var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(P, s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) mount.error = gl.getShaderInfoLog(s);
      });
      gl.bindAttribLocation(P, 0, 'a'); gl.linkProgram(P);
      if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return false;
      'uC uU uK uN uR uTexel uTilt uKr uEm uPx uTm uFlash uH'.split(' ').forEach(function (k) { L[k] = gl.getUniformLocation(P, k); });
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      bind(3, 'uN', gl.REPEAT);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 128, 128, 0, gl.RGBA, gl.UNSIGNED_BYTE, noiseTile());
      cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; cancelAnimationFrame(raf); raf = 0; });
      cv.addEventListener('webglcontextrestored', function () { lost = false; if (!dead) { drop(); if (!resize()) fail(); } });
      return true;
    }
    function bind(unit, name, wrap, mip) {
      var t = tex[name] || (tex[name] = gl.createTexture());
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    }
    /** 量字：每个字母按浏览器自己排好的位置画，字距、字体回退都不用猜 */
    function shape() {
      var cs = getComputedStyle(spans[0]), base = ttl.getBoundingClientRect(), all = [];
      em = parseFloat(cs.fontSize); top = base.top + scrollY; left = base.left;
      var pad = Math.ceil(em * 0.16), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      spans.forEach(function (s) {
        var probe = doc.createElement('i'); probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
        s.appendChild(probe);
        var by = probe.getBoundingClientRect().bottom - base.top, node = s.firstChild, r = doc.createRange();
        for (var i = 0; i < node.length; i++) {
          r.setStart(node, i); r.setEnd(node, i + 1);
          var q = r.getBoundingClientRect(); all.push([node.data[i], q.left - base.left, by]);
          x0 = Math.min(x0, q.left - base.left); x1 = Math.max(x1, q.right - base.left);
        }
        probe.remove();
        y0 = Math.min(y0, by - em * 0.80); y1 = Math.max(y1, by + em * 0.30);
      });
      /* 画布四边落在设备像素上：字的边才不会被合成器再糊一遍 */
      var R = win.devicePixelRatio || 1, snap = function (a, b) { return Math.floor((a + b) * R) / R - b; };
      box = { x: snap(x0 - pad, left), y: snap(y0 - pad, top) }; box.w = Math.ceil((x1 + pad - box.x) * R) / R; box.h = Math.ceil((y1 + pad - box.y) * R) / R;
      var most = o.touch ? 1.7e6 : 3.6e6;
      S = Math.min(R < 1.5 ? Math.max(1.5, R) : Math.min(R, 3), Math.sqrt(most / box.w / box.h));
      function glyphs(s) {
        var c = doc.createElement('canvas'), g; c.width = Math.round(box.w * s); c.height = Math.round(box.h * s);
        g = c.getContext('2d', { willReadFrequently: true }); g.setTransform(c.width / box.w, 0, 0, c.height / box.h, 0, 0);
        g.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + em + 'px ' + cs.fontFamily; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff';
        all.forEach(function (q) { g.fillText(q[0], q[1] - box.x, q[2] - box.y); });
        return c;
      }
      var c = glyphs(S); cv.width = c.width; cv.height = c.height;
      bind(0, 'uC', gl.CLAMP_TO_EDGE, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
      var q = Math.min(S, Math.sqrt(9e5 / box.w / box.h)), b = q === S ? c : glyphs(q), f = inflate(b.getContext('2d').getImageData(0, 0, b.width, b.height).data, b.width, b.height), k = b.width / box.w;
      for (var i = 0; i < f.u.length; i++) f.u[i] /= k * k;
      high = Math.sqrt(2 * f.top) / k / em; texel = [box.w / b.width, box.h / b.height];
      bind(1, 'uU', gl.CLAMP_TO_EDGE); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, b.width, b.height, 0, gl.RED, gl.FLOAT, f.u);
    }
    /** 字后面那片真的星空：往上多裁一截，滚动时字往上走、天不动，透过去的星就会在字里滑过 */
    function backdrop() {
      var k = o.sky.width / (parseFloat(o.sky.style.width) || innerWidth), m = em * 0.6, up = Math.min(top + box.y, innerHeight * 0.75);
      var w = Math.ceil(box.w + m * 2), h = Math.ceil(box.h + m * 2 + up), x = left + box.x - m, y = top + box.y - m - up, q = Math.min(k, 2400 / Math.max(w, h)), c = doc.createElement('canvas'), g;
      c.width = Math.round(w * q); c.height = Math.round(h * q); g = c.getContext('2d');
      g.fillStyle = '#090c14'; g.fillRect(0, 0, c.width, c.height);
      g.drawImage(o.sky, x * k, y * k, w * k, h * k, 0, 0, c.width, c.height);
      bind(2, 'uK', gl.CLAMP_TO_EDGE, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
      crop = { x: x, y: y, w: w, h: h }; seenY = -1;
    }
    function drop() { tex = {}; if (cv) cv.remove(); cv = gl = null; }
    function fail() { drop(); root.classList.remove('glass-on'); }

    function paint() {
      if (scrollY !== seenY) {                               // 标题随页面走，天空钉在屏幕上：两者的差就是字里星空的位移
        seenY = scrollY;
        var v = o.view(), X = (left + box.x - v.x) / v.f, Y = (top - scrollY + box.y - v.y) / v.f;
        gl.uniform4f(L.uKr, 1 / v.f / crop.w, 1 / v.f / crop.h, (X - crop.x) / crop.w, (Y - crop.y) / crop.h);
      }
      gl.uniform2f(L.uTilt, tilt[0], tilt[1]); gl.uniform1f(L.uTm, T); gl.uniform1f(L.uFlash, flash);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function timed() { var one = new Uint8Array(4), t0 = performance.now(); paint(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one); return performance.now() - t0; }

    function resize() {
      if (dead) return false;
      if (!gl && !setup()) return false;
      if (lost) return true;
      shape(); backdrop();
      gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(P);
      ['uC', 'uU', 'uK', 'uN'].forEach(function (n, k) { gl.uniform1i(L[n], k); });
      gl.uniform2f(L.uR, box.w, box.h); gl.uniform2f(L.uTexel, texel[0], texel[1]); gl.uniform1f(L.uEm, em); gl.uniform1f(L.uPx, box.w / cv.width); gl.uniform1f(L.uH, high);
      cost = timed(); if (!slow) cost = Math.min(timed(), timed());
      if (gl.isContextLost() || gl.getError()) return false;
      /* 画不动就少画几帧；纯软件渲染停在一帧上。清晰度不降 */
      every = slow && cost > 40 ? 1e9 : cost > 24 ? 90 : cost > 12 || o.touch ? 32 : 0;
      cv.style.left = box.x + 'px'; cv.style.top = box.y + 'px'; cv.style.width = box.w + 'px'; cv.style.height = box.h + 'px';
      if (!cv.parentNode) ttl.appendChild(cv);
      root.classList.add('glass-on'); seenW = innerWidth; kick();
      return true;
    }
    function step(now) {
      raf = 0;
      if (!cv || lost || dead) return;
      if (!on || doc.hidden) { last = 0; return; }
      var dt = last ? now - last : 1e3;                      // 刚起步：立刻画第一帧
      if (every < 1e9 && dt < every - 5) { raf = requestAnimationFrame(step); return; }
      if (last && every < 1e9 && dt < 400) { lag = lag * 0.95 + (dt - Math.max(16.7, every)) * 0.05; if (lag > 12) { lag = 0; every = Math.min(100, every + 24); } }
      last = now; dt = Math.min(dt, 50);
      if (!o.still) T += Math.min(Math.max(dt, every < 1e9 ? every : 0), 100) / 1000;
      tilt[0] += (aim[0] - tilt[0]) * 0.07; tilt[1] += (aim[1] - tilt[1]) * 0.07; flash = Math.max(0, flash - dt / 1700);
      paint();
      if (every < 1e9 && !o.still) raf = requestAnimationFrame(step);
    }
    function kick() { if (!raf && cv && !lost && !dead && on) { last = 0; raf = requestAnimationFrame(step); } }
    if (!o.touch && !o.still) win.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      aim[0] = (e.clientX / innerWidth - 0.5) * 2; aim[1] = (e.clientY / innerHeight - 0.5) * 2;
    }, { passive: true });
    if (o.still) win.addEventListener('scroll', kick, { passive: true });
    doc.addEventListener('visibilitychange', kick);

    if (!resize()) { fail(); return null; }
    return {
      get info() { return { slow: slow, cost: Math.round(cost), box: box, S: S, every: every, run: !!raf, error: mount.error }; },
      resize: function () { if (!resize()) fail(); },
      /** 看得见才跑 */
      wake: function (v) { on = !!v; kick(); },
      /** 开屏那道光扫过来：从左到右亮一遍 */
      sweep: function () { if (o.still || slow) return; flash = 1; kick(); },
      at: function (t) { if (t != null) T = t; if (cv && !lost) paint(); return T; },
      stop: function () { dead = true; cancelAnimationFrame(raf); fail(); }
    };
  }
  win.MGGlass = { mount: mount };
})(window);
