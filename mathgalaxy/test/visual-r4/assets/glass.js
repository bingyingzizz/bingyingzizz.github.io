/* ==========================================================================
   首页大标题的星光晶体。经典脚本，零依赖，只在首页加载；由 home.js 在画好星空之后调用。
   --------------------------------------------------------------------------
   字是一块有厚度、半透明、会散射光的晶体，星光在里面一直缓缓地流。分两段做，才能既真又省：

   ① 追踪（只在排版变化时做一次）：字形 → 距离场 → 倒圆角的直拉体，每个像素追一条折射光线，
      把「从哪里出去、走了多长、三种颜色差多少、这里的法线」存进三张半精度纹理。
   ② 合成（每帧）：用存好的折射去取字后面**真的那片星空**，再叠上字里的东西：
        · 星河 —— 三层不同深浅的星点沿一条微弯的流线漂移，亮带走到哪里，哪里的星密一些；
        · 散射 —— 光从左上照进来，在笔画的另一侧浮出来，越厚的地方越亮；
        · 边 —— 一根细亮边、一点薄膜干涉的虹彩、两处小高光。光源极慢地摆动，边上的光随之走。
      每个像素十几次取样，手机也画得动；看不见、进了星图、切到后台就停。

   往下滚时 melt(p)：晶体从上到下散成星点（home.js 接着把这些星点带到下一段去），往回滚原样聚拢。
   字形、排版都不归它管：标题仍是普通文字（可选中、可朗读、能被检索），画面盖在同一个位置。
   没有 WebGL2 或半精度纹理时退回 home.css 里的渐变字。

   MGGlass.mount({ ttl, sky, view, hues, touch, still, awake }) → { resize, sweep, melt, points, wake, stop, info } | null
   ========================================================================== */
(function (win) {
  'use strict';
  var doc = win.document;

  var VERT = '#version 300 es\nin vec2 a;out vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';

  /* ------------------------------------------------------------------ ① 追踪 */
  var TRACE = `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 v;
layout(location=0) out vec4 o0;   // 法线 xy，覆盖率，在晶体里走过的长度
layout(location=1) out vec4 o1;   // 绿光出口的偏移 xy，蓝光比绿光多偏的 xy（单位 em）
layout(location=2) out vec4 o2;   // 光路中点的偏移 xy，从侧面出去的程度，入射处有多深（0 正面 1 背面）
uniform sampler2D uS; uniform vec2 uR, uV; uniform float uT, uB, uPx, uEm;
float sd(vec2 p) { return texture(uS, p / uR).r; }
/* 前后都倒圆角的直拉体；y 向下，z 朝人，正面在 z=0，背面在 z=-uT */
float body(vec3 p) {
  vec2 q = vec2(sd(p.xy) + uB, abs(p.z + uT * .5) - uT * .5 + uB);
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uB;
}
vec3 normal(vec3 p) {
  float e = uEm * .014 + .6, d = sd(p.xy);
  vec2 g = vec2(sd(p.xy + vec2(e, 0.)) - sd(p.xy - vec2(e, 0.)), sd(p.xy + vec2(0., e)) - sd(p.xy - vec2(0., e))) / (2. * e);
  g /= max(length(g), .55);
  vec2 m = max(vec2(d + uB, abs(p.z + uT * .5) - uT * .5 + uB), 0.);
  if (m.x + m.y < 1e-3) m = vec2(0., 1.);
  return normalize(vec3(g * m.x, sign(p.z + uT * .5) * m.y));
}
float inside(vec3 p, vec3 d) {
  float t = .35;
  for (int i = 0; i < 18; i++) { float s = -body(p + d * t); if (s < .04) break; t += max(s, .3); }
  return t;
}
void main() {
  vec2 px = v * uR;
  vec3 ro = vec3(px, 0.), rd = normalize(vec3(uV + (px - uR * .5) / (uEm * 13.), -1.));
  float far = uT / -rd.z, t = 0., m = 1e3, tm = 0.;
  o0 = o1 = o2 = vec4(0.);
  if (sd(px) < uT * 1.2 + 2.) for (int i = 0; i < 40; i++) {
    float s = body(ro + rd * t);
    if (s < m) { m = s; tm = t; }
    if (s < .03 || t > far) break;
    t += max(s, .12);
  }
  float cover = clamp(1. - (m - .03) / uPx, 0., 1.);
  if (cover <= 0.) return;
  vec3 p = ro + rd * tm, n = normal(p);
  vec2 mid = px, out0 = px, out1 = px; float len = 0., side = 0.;
  for (int k = 0; k < 2; k++) {
    float ior = k == 0 ? 1.45 : 1.53, L = 0., sd0 = 1.;
    vec3 d = refract(rd, n, 1. / ior), q = p; vec2 pos = px;
    for (int j = 0; j < 2; j++) {
      float s = inside(q, d);
      q += d * s; L += s;
      if (k == 0 && j == 0) mid = p.xy + d.xy * s * .5;
      vec3 qq = normal(q), e = refract(d, -qq, ior);
      pos = q.xy;
      if (dot(e, e) > .01) { sd0 = smoothstep(.2, .9, length(e.xy)); pos = q.xy + e.xy / max(-e.z, .22) * (uEm * .30 + uT + q.z); break; }
      d = reflect(d, -qq);
    }
    if (k == 0) { out0 = pos; len = L; side = sd0; } else out1 = pos;
  }
  o0 = vec4(n.xy, cover, min(len / uEm, 2.));
  o1 = vec4(clamp((out0 - px) / uEm, -1., 1.), clamp((out1 - out0) / uEm, -.12, .12));
  o2 = vec4((mid - px) / uEm, side, clamp(-p.z / uT, 0., 1.));
}`;

  /* ------------------------------------------------------------------ ② 合成 */
  var LOOK = `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 v; out vec4 o;
uniform sampler2D uS, uK, uN, uA, uX, uM;
uniform vec2 uR, uLit, uTilt; uniform vec4 uKr; uniform vec3 uHue[4];
uniform float uPx, uEm, uTm, uFlash, uMelt;
float sd(vec2 p) { return texture(uS, p / uR).r / uEm; }
vec4 N(vec2 p) { return texture(uN, p); }                     // r 细星 g 亮星 b 云 a 另一种云
vec3 K(vec2 p) { return texture(uK, p * uKr.xy + uKr.zw).rgb; }
vec3 hue(float h) {
  return h < .5 ? mix(uHue[0], uHue[1], smoothstep(.30, .48, h)) : mix(uHue[1], h < .66 ? uHue[2] : mix(uHue[2], uHue[3], smoothstep(.66, .80, h)), smoothstep(.50, .62, h));
}
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec4 a = texelFetch(uA, at, 0), x = texelFetch(uX, at, 0), c = texelFetch(uM, at, 0);
  vec2 px = v * uR, q = px / uEm, lit = normalize(uLit); float s = sd(px), t = uTm;

  /* 字背后：右下一层软影把字从星空里托出来，再透过去一点光 */
  float shade = smoothstep(.085, -.05, sd(px + uLit * uEm * .055)) * .62;
  float pool = smoothstep(.20, -.06, sd(px + uLit * uEm * .12));
  vec3 neb0 = hue(N(q * .09 + vec2(t * .003, 0.)).a + q.x * .05);
  vec4 back = vec4(neb0 * pool * .085 * (1. + uFlash), shade);

  float cov = a.z;
  /* 散成星点：按噪声一片片松开，边界上闪一下 */
  float th = N(q * .31).a * .55 + N(q * 1.9 + .3).b * .22 + v.y * .34, mk = uMelt * 1.24 - .06, keep = smoothstep(mk - .07, mk + .07, th);
  if (cov <= 0.) { o = back * (1. - uMelt) * step(.001, 1. - uMelt); return; }

  vec3 n = vec3(a.xy, sqrt(max(0., 1. - dot(a.xy, a.xy))));
  float L = a.w, deep = c.w, e = .026;
  vec2 g = vec2(sd(px + vec2(e, 0.) * uEm) - sd(px - vec2(e, 0.) * uEm), sd(px + vec2(0., e) * uEm) - sd(px - vec2(0., e) * uEm)) / (2. * e);
  float edge = exp(min(s, 0.) * 24.), awayL = max(-dot(g, lit), 0.), nearL = max(dot(g, lit), 0.);

  /* 星河的流线：整体往右，随位置微微起伏 */
  vec2 m = q + c.xy + uTilt * (.012 + .03 * L);
  vec2 r = vec2(m.x, m.y + .12 * sin(m.x * 1.25 + .5) + .03 * sin(m.x * 3.1 - t * .16));
  vec2 go = vec2(-t * .020, t * .0035);
  float cloud = N(r * vec2(.150, .27) + go * .55 + (N(m * .11 + vec2(t * .0025, -t * .002)).a - .5) * .20).b;
  float dens = smoothstep(.40, .70, cloud);
  /* 颜色跟着星图走：左边靛蓝，往右经青、紫到琥珀，云动的时候慢慢换位 */
  vec3 neb = mix(hue(.37 + m.x * .125 + (N(m * .085 + vec2(t * .0035, t * .001)).a - .5) * .75), vec3(.72, .73, .86), .40);
  /* 一道很宽的亮，十来秒从头走到尾 */
  float u = m.x * .93 + m.y * .36, span = uR.x / uEm + 1.4, crest = exp(-pow((u + .7 - fract(t / 12.) * span) / .34, 2.));
  crest += uFlash * exp(-pow((u - (1. - uFlash) * 3.6) / .5, 2.));

  /* 透过去的星空：折射 + 轻微色散，像隔着缓缓流动的水 */
  vec2 w = vec2(sin(q.y * 3.3 + t * .27) + sin(q.x * 2.1 - t * .19 + 1.7), cos(q.x * 2.9 - t * .23) + sin(q.y * 3.9 + t * .15)) * .0085;
  float wall = smoothstep(.75, .15, n.z), calm = 1. - .85 * wall;           // 侧壁上光路乱跳：只留一点点透
  vec2 og = x.xy * calm + w + uTilt * L * .05, d3 = x.zw * 1.4 * calm;
  vec3 k3 = vec3(K(px + (og - d3) * uEm).r, K(px + og * uEm).g, K(px + (og + d3) * uEm).b);
  k3 = mix(vec3(dot(k3, vec3(.30, .48, .22))), k3, .64);                     // 透过来的颜色收一收：要的是透明，不是染色的金属
  vec3 col = (k3 * 1.30 + k3 * k3 * 3.0) * exp(-L * vec3(1.15, .85, .45)) * (1. - .45 * c.z) * (1. - .5 * wall);

  /* 散射：晶体微微发乳，颜色取自星图的星云 */
  float haze = 1. - exp(-L * 3.4);
  col += neb * haze * (.170 + .38 * dens + .26 * crest);
  col += mix(neb, vec3(.80, .90, 1.), .30) * awayL * edge * (.50 + .30 * crest) * haze * mix(1.15, .55, wall);
  col += vec3(.62, .72, 1.) * nearL * edge * .16;

  /* 字里的星 */
  float tw = .5 + .5 * sin(t * 1.15 + cloud * 46. + m.x * 11.);
  float s1 = N(r * .50 + go).r, s2 = N(r * .78 + go * 1.65 + .37).r, s3 = N(r * .36 + go * .82 + vec2(.61, .13)).g;
  col += vec3(.90, .94, 1.) * (s1 * .75 + s2 * .55) * (.16 + dens * 1.05 + crest * .5);
  col += mix(neb, vec3(1.), .72) * s3 * (.30 + .85 * tw) * (.35 + dens * .9 + crest * .4);

  /* 侧壁：厚度看得见，越往里越沉 */
  col *= mix(1., mix(.78, .30, deep), wall);
  col += neb * wall * (1. - deep) * (1. - deep) * .10;

  /* 边：菲涅耳 + 薄膜虹彩 + 两处高光 + 一根发丝亮边 */
  float fr = pow(1. - n.z, 2.4);
  vec3 film = .5 + .5 * cos(6.2832 * (vec3(.02, .30, .60) + fr * .75 + m.x * .20 + m.y * .13 + t * .014));
  col += (film * .42 + .20) * fr * (.34 + .30 * crest) * (1. - .55 * wall);
  col += vec3(1.) * pow(max(dot(n, normalize(vec3(uLit, .80) + vec3(0., 0., 1.))), 0.), 150.) * 1.15 * (1. + uFlash);
  col += vec3(1., .87, .66) * pow(max(dot(n, normalize(vec3(.70, .52, .46) + vec3(0., 0., 1.))), 0.), 110.) * .62;
  float hair = 1. - smoothstep(0., 1.35, abs(s * uEm + .75) / max(uPx * 1.3, .8));
  col += mix(vec3(.80, .88, 1.), film, .35) * hair * (.31 + .58 * nearL + .26 * awayL + .34 * crest);

  col = col / (1. + max(col - .80, 0.) * .75);
  float burn = (1. - smoothstep(0., .10, abs(th - mk))) * step(.002, uMelt) * step(uMelt, .998);
  col += (vec3(.75, .84, 1.) * .35 + (s1 + s3) * 1.6) * burn;
  cov *= keep;
  o = vec4(col, 1.) * cov + back * (1. - uMelt) * (1. - cov);
}`;

  /* ---------------------------------------------------------- 字形 → 距离场（一维抛物线包络，两趟） */
  function edt1(f, off, step, n, d, v, z) {
    var k = 0, q, s, r;
    v[0] = 0; z[0] = -1e20; z[1] = 1e20;
    for (q = 0; q < n; q++) d[q] = f[off + q * step];
    for (q = 1; q < n; q++) {
      do { r = v[k]; s = (d[q] - d[r] + q * q - r * r) / (q - r) / 2; } while (s <= z[k] && --k > -1);
      k++; v[k] = q; z[k] = s; z[k + 1] = 1e20;
    }
    for (q = 0, k = 0; q < n; q++) { while (z[k + 1] < q) k++; r = v[k]; f[off + q * step] = d[r] + (q - r) * (q - r); }
  }
  function edt(g, w, h, d, v, z) {
    for (var x = 0; x < w; x++) edt1(g, x, w, h, d, v, z);
    for (var y = 0; y < h; y++) edt1(g, y * w, 1, w, d, v, z);
  }
  function blur(s, t, w, h, dx) {
    var n = w * h;
    for (var i = 0; i < n; i++) { var p = i - dx < 0 ? i : i - dx, q = i + dx >= n ? i : i + dx; t[i] = (s[p] + s[q]) * 0.25 + s[i] * 0.5; }
  }
  function field(img, w, h, scale) {
    var n = w * h, a = new Float32Array(n), b = new Float32Array(n), m = Math.max(w, h), out = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var t = img[i * 4 + 3] / 255;
      if (t >= 0.996) { a[i] = 0; b[i] = 1e20; } else if (t <= 0.004) { a[i] = 1e20; b[i] = 0; }
      else { var u = Math.max(0, 0.5 - t), q = Math.max(0, t - 0.5); a[i] = u * u; b[i] = q * q; }
    }
    var d = new Float64Array(m), v = new Uint16Array(m), z = new Float64Array(m + 1);
    edt(a, w, h, d, v, z); edt(b, w, h, d, v, z);
    for (i = 0; i < n; i++) out[i] = (Math.sqrt(a[i]) - Math.sqrt(b[i])) / scale;
    for (var pass = 0; pass < 2; pass++) { blur(out, a, w, h, 1); blur(a, out, w, h, w); }
    return out;
  }

  /* ---------------------------------------------------------- 星尘与云：一张 256 的无缝图 */
  var dust = null;
  function dustTile() {
    if (dust) return dust;
    var N = 256, seed = 20261225, px = new Float32Array(N * N * 4), out = new Uint8Array(N * N * 4), i, j;
    function rnd() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
    function noise(ch, oct) {                              // 周期值噪声，几层叠加，再拉到 0..1
      var amp = 1, lo = 1e9, hi = -1e9;
      for (var o = 0; o < oct.length; o++, amp *= 0.52) {
        var c = oct[o], g = new Float32Array(c * c); for (i = 0; i < c * c; i++) g[i] = rnd();
        for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
          var fx = x / N * c, fy = y / N * c, x0 = fx | 0, y0 = fy | 0, u = fx - x0, v = fy - y0, x1 = (x0 + 1) % c, y1 = (y0 + 1) % c;
          u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
          px[(y * N + x) * 4 + ch] += amp * ((g[y0 * c + x0] * (1 - u) + g[y0 * c + x1] * u) * (1 - v) + (g[y1 * c + x0] * (1 - u) + g[y1 * c + x1] * u) * v);
        }
      }
      for (i = ch; i < px.length; i += 4) { lo = Math.min(lo, px[i]); hi = Math.max(hi, px[i]); }
      for (i = ch; i < px.length; i += 4) px[i] = (px[i] - lo) / (hi - lo);
    }
    function star(ch, x, y, r, b, cross) {
      var R = Math.ceil(r * (cross ? 5 : 3));
      for (j = -R; j <= R; j++) for (i = -R; i <= R; i++) {
        var X = Math.floor(x) + i, Y = Math.floor(y) + j, dx = X + 0.5 - x, dy = Y + 0.5 - y, q = (dx * dx + dy * dy) / (r * r), I = Math.exp(-q * 1.6);
        if (cross) I += 0.30 * Math.exp(-q * 0.22) + 0.42 * (Math.exp(-dx * dx * 2.4 - Math.abs(dy) / (r * 1.5)) + Math.exp(-dy * dy * 2.4 - Math.abs(dx) / (r * 1.5)));
        var k = (((Y % N) + N) % N * N + ((X % N) + N) % N) * 4 + ch; px[k] = Math.min(1, px[k] + I * b);
      }
    }
    noise(2, [3, 7, 15, 31]); noise(3, [2, 5, 11]);
    for (var s = 0; s < 330; s++) star(0, rnd() * N, rnd() * N, 0.62 + rnd() * 0.5, 0.25 + rnd() * rnd() * 0.85, false);
    for (s = 0; s < 22; s++) star(1, rnd() * N, rnd() * N, 1.0 + rnd() * 0.8, 0.55 + rnd() * 0.45, true);
    for (i = 0; i < px.length; i++) out[i] = Math.round(Math.min(1, px[i]) * 255);
    return (dust = out);
  }

  function mount(o) {
    var ttl = o.ttl, spans = [].slice.call(ttl.querySelectorAll('span')), root = doc.documentElement;
    if (!spans.length || !win.WebGL2RenderingContext) return null;
    var gl = null, cv = null, P1, P2, U1 = {}, U2 = {}, tex = {}, fbo = null, box, em, S = 1, slow = false, cost = 0, lost = false, dead = false;
    var tilt = [0, 0], aim = [0, 0], flash = 0, melt = 0, raf = 0, T = 7, last = 0, every = 0, lag = 0, on = false, seenY = -1, sdf = null, sw = 0, sh = 0, top = 0, left = 0, crop = null, wantMelt = 0;

    function program(frag, names, bag) {
      var p = gl.createProgram();
      [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]].forEach(function (x) {
        var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(p, s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) mount.error = gl.getShaderInfoLog(s);
      });
      gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
      names.split(' ').forEach(function (k) { bag[k] = gl.getUniformLocation(p, k); });
      return p;
    }
    function setup() {
      cv = doc.createElement('canvas'); cv.className = 'glass'; cv.setAttribute('aria-hidden', 'true');
      gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
      if (!gl) return false;
      if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) { mount.error = 'no half float'; return false; }
      var info = gl.getExtension('WEBGL_debug_renderer_info'), name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
      slow = /swiftshader|llvmpipe|software|basic render/i.test(name);
      P1 = program(TRACE, 'uS uR uV uT uB uPx uEm', U1);
      P2 = P1 && program(LOOK, 'uS uK uN uA uX uM uR uLit uTilt uKr uHue uPx uEm uTm uFlash uMelt', U2);
      if (!P2) return false;
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      bind(2, 'uN', gl.REPEAT, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, dustTile()); gl.generateMipmap(gl.TEXTURE_2D);
      cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; cancelAnimationFrame(raf); raf = 0; });
      cv.addEventListener('webglcontextrestored', function () { lost = false; if (!dead) { drop(); if (!resize()) fail(); } });
      return true;
    }
    function bind(unit, name, wrap, mip, near) {
      var t = tex[name] || (tex[name] = gl.createTexture()), f = near ? gl.NEAREST : gl.LINEAR;
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : f);
      return t;
    }
    /** 量字：每个字母按浏览器自己排好的位置画，字距、字体回退都不用猜 */
    function shape() {
      var cs = getComputedStyle(spans[0]), base = ttl.getBoundingClientRect(), all = [];
      em = parseFloat(cs.fontSize);
      top = base.top + scrollY; left = base.left;
      var pad = Math.ceil(em * 0.24), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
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
        y0 = Math.min(y0, by - em * 0.80); y1 = Math.max(y1, by + em * 0.28);
      });
      box = { x: Math.floor(x0 - pad), y: Math.floor(y0 - pad), w: Math.ceil(x1 - x0 + pad * 2), h: Math.ceil(y1 - y0 + pad * 2) };
      var ss = Math.min(2, Math.max(1.25, win.devicePixelRatio || 1));
      if (box.w * box.h * ss * ss > 820000) ss = Math.sqrt(820000 / box.w / box.h);
      var c = doc.createElement('canvas'), g; sw = c.width = Math.round(box.w * ss); sh = c.height = Math.round(box.h * ss);
      g = c.getContext('2d', { willReadFrequently: true }); g.setTransform(c.width / box.w, 0, 0, c.height / box.h, 0, 0);
      g.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + em + 'px ' + cs.fontFamily; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff';
      all.forEach(function (q) { g.fillText(q[0], q[1] - box.x, q[2] - box.y); });
      sdf = field(g.getImageData(0, 0, c.width, c.height).data, c.width, c.height, ss);
      bind(0, 'uS', gl.CLAMP_TO_EDGE);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, c.width, c.height, 0, gl.RED, gl.FLOAT, sdf);
    }
    /** 字后面那片真的星空：往上多裁一截，滚动时字往上走、天不动，透过去的星就会在字里滑过 */
    function backdrop() {
      var k = o.sky.width / (parseFloat(o.sky.style.width) || innerWidth), m = em * 0.7, up = Math.min(top + box.y, innerHeight * 0.75);
      var w = Math.ceil(box.w + m * 2), h = Math.ceil(box.h + m * 2 + up), x = left + box.x - m, y = top + box.y - m - up, q = Math.min(1, 1600 / Math.max(w, h)), c = doc.createElement('canvas'), g;
      c.width = Math.round(w * q); c.height = Math.round(h * q); g = c.getContext('2d');
      g.fillStyle = '#0b0e14'; g.fillRect(0, 0, c.width, c.height);
      g.drawImage(o.sky, x * k, y * k, w * k, h * k, 0, 0, c.width, c.height);
      bind(1, 'uK', gl.CLAMP_TO_EDGE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      crop = { x: x, y: y, w: w, h: h }; seenY = -1;
    }
    function drop() { tex = {}; fbo = null; if (cv) cv.remove(); cv = gl = null; }
    function fail() { drop(); root.classList.remove('glass-on'); }

    /** 晶体的折射一次算好，存着 */
    function trace() {
      cv.width = Math.round(box.w * S); cv.height = Math.round(box.h * S);
      ['uA', 'uX', 'uM'].forEach(function (n, i) { bind(3 + i, n, gl.CLAMP_TO_EDGE, false, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, cv.width, cv.height, 0, gl.RGBA, gl.HALF_FLOAT, null); });
      fbo = fbo || gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      ['uA', 'uX', 'uM'].forEach(function (n, i) { gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, tex[n], 0); });
      gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1, gl.COLOR_ATTACHMENT2]);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) { mount.error = 'fbo'; return false; }
      gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(P1);
      /* 读写同一张纹理不允许：追踪时把输出纹理从取样单元上摘下来 */
      for (var i = 3; i < 6; i++) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, null); }
      gl.uniform1i(U1.uS, 0); gl.uniform2f(U1.uR, box.w, box.h); gl.uniform2f(U1.uV, -0.33, -0.31);
      gl.uniform1f(U1.uT, em * 0.128); gl.uniform1f(U1.uB, em * 0.026); gl.uniform1f(U1.uPx, 1 / S); gl.uniform1f(U1.uEm, em);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      ['uA', 'uX', 'uM'].forEach(function (n, k) { gl.activeTexture(gl.TEXTURE0 + 3 + k); gl.bindTexture(gl.TEXTURE_2D, tex[n]); });
      gl.useProgram(P2);
      ['uS', 'uK', 'uN', 'uA', 'uX', 'uM'].forEach(function (n, k) { gl.uniform1i(U2[n], k); });
      gl.uniform2f(U2.uR, box.w, box.h); gl.uniform1f(U2.uEm, em); gl.uniform1f(U2.uPx, 1 / S);
      gl.uniform3fv(U2.uHue, new Float32Array(o.hues.reduce(function (a, b) { return a.concat(b); }, [])));
      return true;
    }
    function paint() {
      if (scrollY !== seenY) {                               // 标题随页面走，天空钉在屏幕上：两者的差就是字里星空的位移
        seenY = scrollY;
        var v = o.view(), X = (left + box.x - v.x) / v.f, Y = (top - scrollY + box.y - v.y) / v.f;
        gl.uniform4f(U2.uKr, 1 / v.f / crop.w, 1 / v.f / crop.h, (X - crop.x) / crop.w, (Y - crop.y) / crop.h);
      }
      var sway = Math.sin(T * 0.19) * 0.16, sw2 = Math.cos(T * 0.13) * 0.12;
      gl.uniform2f(U2.uLit, -0.58 + sway + tilt[0] * 0.34, -0.66 + sw2 + tilt[1] * 0.28);
      gl.uniform2f(U2.uTilt, tilt[0], tilt[1]);
      gl.uniform1f(U2.uTm, T); gl.uniform1f(U2.uFlash, flash); gl.uniform1f(U2.uMelt, melt);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function timed() { var one = new Uint8Array(4), t0 = performance.now(); paint(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one); return performance.now() - t0; }
    function fit(scale) { S = scale; return trace(); }

    function resize() {
      if (dead) return false;
      if (!gl && !setup()) return false;
      if (lost) return true;
      shape(); backdrop();
      var most = o.touch ? 620000 : 1150000, want = Math.min(2, Math.max(1.5, win.devicePixelRatio || 1));
      if (!fit(Math.min(want, Math.sqrt(most / box.w / box.h)))) return false;
      cost = timed(); if (!slow) cost = timed();
      if (gl.isContextLost() || gl.getError()) return false;
      /* 画不动就先降分辨率，再降帧数；连这也画不动（纯软件渲染）就停在一帧上 */
      if (cost > 14 && S > 1 && !mount.force) { fit(1); cost = timed(); }
      every = cost > 60 ? 1e9 : cost > 14 ? 80 : o.touch ? 32 : 0;
      paint();
      cv.style.left = box.x + 'px'; cv.style.top = box.y + 'px'; cv.style.width = box.w + 'px'; cv.style.height = box.h + 'px';
      if (!cv.parentNode) ttl.appendChild(cv);
      root.classList.add('glass-on'); kick();
      return true;
    }
    function step(now) {
      raf = 0;
      if (!cv || lost || dead) return;
      if (!on || doc.hidden) { last = 0; return; }
      var dt = last ? now - last : Math.max(16, every < 1e9 ? every : 16);     // 刚起步：立刻画第一帧
      if (every < 1e9 && dt < every - 5) { raf = requestAnimationFrame(step); return; }
      last = now;
      /* 连着一段时间跟不上：先降分辨率，再放慢 */
      if (every < 1e9 && dt < 400) { lag = lag * 0.95 + (dt - Math.max(16.7, every)) * 0.05; if (lag > 11) { lag = 0; if (S > 1.05) fit(Math.max(1, S * 0.75)); else every = Math.min(90, every + 24); } }
      if (!o.still) T += Math.min(dt, 100) / 1000;
      tilt[0] += (aim[0] - tilt[0]) * 0.08; tilt[1] += (aim[1] - tilt[1]) * 0.08;
      flash = Math.max(0, flash - dt / 1500); melt = wantMelt;
      paint();
      if (every < 1e9 && !o.still) raf = requestAnimationFrame(step);
    }
    function kick() { if (!raf && cv && !lost && !dead && on) { last = 0; raf = requestAnimationFrame(step); } }
    if (!o.touch && !o.still) win.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      aim[0] = (e.clientX / innerWidth - 0.5) * 2; aim[1] = (e.clientY / innerHeight - 0.5) * 2;
    }, { passive: true });
    doc.addEventListener('visibilitychange', kick);

    if (!resize()) { fail(); return null; }
    return {
      get info() { return { slow: slow, cost: Math.round(cost), box: box, S: S, every: every, run: !!raf, melt: melt, error: mount.error }; },
      resize: function () { if (!resize()) fail(); },
      /** 看得见才跑 */
      wake: function (v) { on = !!v; kick(); },
      /** 开屏那道光扫过来：从左到右亮一遍 */
      sweep: function () { if (o.still || slow) return; flash = 1; kick(); },
      /** 0 完整 … 1 散尽。只改数值，跟着下一帧画 */
      melt: function (p) { if (p === wantMelt) return; wantMelt = p; if (every >= 1e9 || o.still) { if (cv && !lost) { melt = p; paint(); } } else kick(); },
      at: function (t) { if (t != null) T = t; if (cv && !lost) paint(); return T; },
      /** 笔画里均匀撒 n 个点（相对 .ttl 左上角的像素） */
      points: function (n) {
        var out = [], seed = 7, tries = 0; if (!sdf) return out;
        function rnd() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
        while (out.length < n && tries++ < n * 40) { var x = rnd() * sw | 0, y = rnd() * sh | 0; if (sdf[y * sw + x] < -em * 0.012) out.push([box.x + x / sw * box.w, box.y + y / sh * box.h]); }
        return out;
      },
      stop: function () { dead = true; cancelAnimationFrame(raf); fail(); }
    };
  }
  win.MGGlass = { mount: mount };
})(window);
