/* ==========================================================================
   首页大标题 Math Galaxy：一组原创字形，切成宝石。经典脚本，零依赖，只在首页加载。
   --------------------------------------------------------------------------
   字形  全部在这个文件里画（单位：基线 0，x 高 500），没有字体。l 是积分号，x、y 带着一副坐标轴。
   切工  每一笔是一颗独立的长石：正面（冠部）和背面（亭部）各有自己的一套平面切面，按真的三维网格建。
         笔画相交处由深度测试决定谁在上面，和真的两块石头相贯一样。
   光路  只在排版变化时算一次：每个像素从正面折进去，在背面与正面之间最多弹五次再出来，
         红绿蓝三路折射率不同，所以会分开。结果存成四张表。
   每帧  查表 + 光源位置 + 星河：底下是真的那片星空；星河在石头里面流，经过每个切面都会错开、
         被点亮。星点按真实像素算，多高的屏幕密度都是清楚的点。
   画不动就少画几帧，⛔ 不为省电降分辨率；没有 WebGL2 时用同一套字形的矢量图。

   MGGlass.mount({ ttl, sky, view, touch, still }) → { resize, sweep, wake, at, stop, info } | null
   ========================================================================== */
(function (win) {
  'use strict';
  var doc = win.document;

  /* ---------------------------------------------------------------- 字形 */
  /** 三次贝塞尔折成 n 段：弧线由少量平面接成 */
  function bez(p, n) {
    var o = [];
    for (var k = 0; k <= n; k++) {
      var t = k / n, u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
      o.push([a * p[0] + b * p[2] + c * p[4] + d * p[6], a * p[1] + b * p[3] + c * p[5] + d * p[7]]);
    }
    return o;
  }
  /** 一笔：segs = [[控制点 ×8, 段数]…]，ws = [进度, 笔宽]…。返回一串 [左x, 左y, 右x, 右y] */
  function pen(segs, ws) {
    var pts = [], L = [0], i;
    segs.forEach(function (s) { var q = bez(s[0], s[1]); pts = pts.concat(pts.length ? q.slice(1) : q); });
    for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return pts.map(function (p, i) {
      var t = L[i] / L[L.length - 1], w = ws[ws.length - 1][1];
      for (var j = 1; j < ws.length; j++) if (t <= ws[j][0]) { var k = (t - ws[j - 1][0]) / (ws[j][0] - ws[j - 1][0]); k = k * k * (3 - 2 * k); w = ws[j - 1][1] + (ws[j][1] - ws[j - 1][1]) * k; break; }
      var a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, pts.length - 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / d * w / 2, ny = (b[0] - a[0]) / d * w / 2;
      return [p[0] + nx, p[1] + ny, p[0] - nx, p[1] - ny];
    });
  }
  function line(a, b, n) { return [[a[0], a[1], a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3, a[0] + (b[0] - a[0]) * 2 / 3, a[1] + (b[1] - a[1]) * 2 / 3, b[0], b[1]], n || 1]; }
  var FORM = {
    M: [[[24, 0, 58, 0], [96, 700, 146, 700]], [[372, 0, 398, 0], [634, 700, 672, 700]],
      [[96, 700, 214, 700], [325, 120, 438, 120], [372, 0, 396, 0]], [[652, 0, 772, 0], [634, 700, 750, 700]]],
    a: [pen([[[414, 392, 372, 470, 312, 508, 244, 508], 4], [[244, 508, 126, 508, 66, 400, 66, 246], 5], [[66, 246, 66, 96, 126, -8, 228, -8], 5], [[228, -8, 312, -8, 372, 40, 414, 130], 4]], [[0, 22], [.22, 32], [.5, 112], [.78, 32], [1, 22]]),
      [[394, 500, 500, 500], [394, 70, 500, 70], [394, 0, 544, 0]]],
    t: [[[204, 640, 208, 640], [104, 466, 208, 466]].concat(pen([line([156, 440], [156, 140]), [[156, 140, 156, 30, 200, 6, 236, 8], 4], [[236, 8, 272, 10, 304, 34, 326, 66], 3]], [[0, 104], [.55, 104], [.72, 74], [.84, 34], [1, 12]]).map(function (s) { return [s[2], s[3], s[0], s[1]]; })),
      [[40, 498, 14, 466], [322, 498, 300, 466]]],
    h: [[[54, 0, 160, 0], [54, 722, 160, 770]], pen([[[140, 350, 176, 440, 230, 484, 300, 484], 4], [[300, 484, 390, 484, 428, 420, 428, 320], 4], line([428, 320], [428, 0])], [[0, 14], [.22, 32], [.45, 96], [.55, 106], [1, 106]])],
    G: [pen([[[630, 530, 588, 640, 490, 690, 388, 690], 5], [[388, 690, 200, 690, 100, 540, 100, 350], 6], [[100, 350, 100, 160, 200, 10, 388, 10], 6], [[388, 10, 480, 10, 560, 36, 606, 76], 4]], [[0, 54], [.1, 34], [.2, 30], [.36, 92], [.5, 124], [.64, 92], [.8, 30], [1, 40]]),
      [[556, 310, 662, 310], [556, 96, 662, 96], [570, 34, 606, 30]], [[458, 326, 430, 296], [738, 326, 710, 296]]],
    S: [pen([[[292, 596, 286, 742, 178, 770, 160, 560], 7], line([160, 560], [134, -60]), [[134, -60, 116, -270, 8, -242, 2, -96], 7]], [[0, 56], [.1, 26], [.27, 86], [.5, 112], [.73, 86], [.9, 26], [1, 56]])],
    x: [[[392, 500, 434, 500], [28, 0, 70, 0]], [[18, 500, 142, 500], [330, 0, 454, 0]]],
    y: [[[424, 500, 466, 500], [262, 130, 315, 130]], [[-10, 500, 114, 500], [209, 130, 315, 130], [209, -172, 315, -172], [257, -240, 267, -240]]]
  };
  var WORD = [['M', 0, 0], ['a', 800, 0], ['t', 1362, 0], ['h', 1712, 0], ['G', 0, 1], ['a', 736, 1], ['S', 1298, 1], ['a', 1588, 1], ['x', 2150, 1], ['y', 2616, 1]];
  var LEAD = 930, WIDE = 3262, HIGH = 770 + LEAD + 246, ORG = 2878;      // ORG：坐标原点的 x
  /** 坐标轴：细金属丝，正向带箭头，等距刻度 */
  function axes() {
    var o = [], w = 5.2, x0 = 2606, x1 = 3250, y0 = 150, y1 = 760, h = 25, l = 74, r = 21, u = 124, t = 3.2, k;
    function add() { o.push([].slice.call(arguments)); }
    add([x0, -w], [x1 - l * .7, -w], [x1 - l * .7, w], [x0, w]); add([x1, 0], [x1 - l, h], [x1 - l * .72, 0], [x1 - l, -h]);
    add([ORG - w, y0], [ORG + w, y0], [ORG + w, y1 - l * .7], [ORG - w, y1 - l * .7]); add([ORG, y1], [ORG + h, y1 - l], [ORG, y1 - l * .72], [ORG - h, y1 - l]);
    for (k = -2; k * u < x1 - ORG - l - 20; k++) if (k && ORG + k * u > x0 + 20) add([ORG + k * u - t, -r], [ORG + k * u + t, -r], [ORG + k * u + t, r], [ORG + k * u - t, r]);
    for (k = 3; k * u < y1 - l - 20; k++) add([ORG - r, k * u - t], [ORG + r, k * u - t], [ORG + r, k * u + t], [ORG - r, k * u + t]);
    return o.map(function (p) { return p.map(function (q) { return [q[0], 770 + LEAD - q[1]]; }); });
  }
  /** 全部笔画，换到「左上为原点、y 向下」的字标坐标 */
  function strokes() {
    var o = [];
    WORD.forEach(function (g) {
      FORM[g[0]].forEach(function (s) { o.push(s.map(function (q) { return [q[0] + g[1], 770 + g[2] * LEAD - q[1], q[2] + g[1], 770 + g[2] * LEAD - q[3]]; })); });
    });
    return o;
  }

  /* ---------------------------------------------------------------- 切工 */
  /** 把一笔切成宝石：返回正反两面的三角形 [x, y, 高, nx, ny]…（高与 x、y 同单位，背面的高朝里量） */
  function cut(s) {
    var st = [], i, k, front = [], back = [];
    for (i = 0; i < s.length - 1; i++) {                    // 长的段再分：一格约半个笔宽，切面才不会拉成长条
      var a = s[i], b = s[i + 1], w = (Math.hypot(a[0] - a[2], a[1] - a[3]) + Math.hypot(b[0] - b[2], b[1] - b[3])) / 2;
      var len = Math.hypot(a[0] + a[2] - b[0] - b[2], a[1] + a[3] - b[1] - b[3]) / 2, n = Math.max(1, Math.round(len / Math.max(w * 1.12, 58)));
      for (k = 0; k < n; k++) st.push(a.map(function (v, j) { return v + (b[j] - v) * k / n; }));
    }
    st.push(s[s.length - 1]);
    var N = st.length - 1;
    function at(i, f, h, along) {                           // 第 i 站，横向 f ∈ [0,1]，高 h × 笔宽，沿笔方向挪 along × 笔宽
      var q = st[i], w = Math.hypot(q[0] - q[2], q[1] - q[3]), x = q[0] + (q[2] - q[0]) * f, y = q[1] + (q[3] - q[1]) * f;
      if (along) { var p = st[i ? i - 1 : 1], g = i ? -1 : 1, dx = (p[0] + p[2] - q[0] - q[2]) / 2, dy = (p[1] + p[3] - q[1] - q[3]) / 2, d = Math.hypot(dx, dy) || 1, m = Math.min(along * w, d * .55); x += dx / d * m; y += dy / d * m; }
      return [x, y, h * Math.min(w, 116)];
    }
    function mix(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; }
    function tri(to, a, b, c) {
      var ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      var x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, d = Math.hypot(x, y, z);
      if (d < 1e-6) return; if (z < 0) d = -d;
      x /= d; y /= d;
      [a, b, c].forEach(function (p) { to.push(p[0], p[1], p[2], x, y); });
    }
    /* 冠部：外沿 E → 风筝面的内角 M（一站深、一站浅）→ 中央台面 C（微微起伏） */
    var rows = [], pav = [];
    for (i = 0; i <= N; i++) {
      var odd = i & 1, end = i === 0 || i === N, al = end ? .30 : 0, m = odd ? .19 : .33, mh = odd ? .200 : .262;
      rows.push([at(i, 0, 0), at(i, m, mh, al), at(i, odd ? .45 : .55, odd ? .285 : .262, al * 1.3), at(i, 1 - m, mh, al), at(i, 1, 0)]);
      pav.push([at(i, 0, 0), at(i, odd ? .40 : .60, odd ? .40 : .31, al * 1.4), at(i, 1, 0)]);
    }
    for (i = 0; i < N; i++) {
      var A = rows[i], B = rows[i + 1], P = pav[i], Q = pav[i + 1], o = i & 1, e;
      for (k = 0; k < 2; k++) {
        var E0 = A[k ? 4 : 0], E1 = B[k ? 4 : 0], M0 = A[k ? 3 : 1], M1 = B[k ? 3 : 1];
        e = mix(E0, E1);
        if (o) { tri(front, E0, e, M0); tri(front, e, M1, M0); tri(front, e, E1, M1); } else { tri(front, E1, e, M1); tri(front, e, M0, M1); tri(front, e, E0, M0); }
        if ((i + k) & 1) { tri(front, M0, M1, A[2]); tri(front, M1, B[2], A[2]); } else { tri(front, M0, M1, B[2]); tri(front, M0, B[2], A[2]); }
        var F0 = P[k ? 2 : 0], F1 = Q[k ? 2 : 0], g = mix(F0, F1);
        tri(back, F0, g, P[1]); tri(back, g, F1, Q[1]); tri(back, g, Q[1], P[1]);
      }
    }
    [[rows[0], pav[0]], [rows[N], pav[N]]].forEach(function (z) {
      var r = z[0], p = z[1], c = mix(r[0], r[4]);
      tri(front, r[0], c, r[1]); tri(front, c, r[2], r[1]); tri(front, c, r[3], r[2]); tri(front, c, r[4], r[3]);
      tri(back, p[0], c, p[1]); tri(back, c, p[2], p[1]);
    });
    return { front: front, back: back };
  }

  /* ---------------------------------------------------------------- 着色器 */
  var HEAD = '#version 300 es\nprecision highp float; precision highp sampler2D;\n';
  var MESH_V = '#version 300 es\nlayout(location=0) in vec3 a; layout(location=1) in vec2 n; uniform vec4 uM; uniform vec2 uR; flat out vec2 vn; out float vh;\n' +
    'void main(){ vec2 p = a.xy * uM.z + uM.xy; vn = n; vh = a.z * uM.z; gl_Position = vec4(p / uR * 2. - 1., .8 - a.z / 60., 1.); }';
  var MESH_F = HEAD + 'flat in vec2 vn; in float vh; out vec4 o; void main(){ o = vec4(vn, vh, 1.); }';
  var FULL = '#version 300 es\nlayout(location=0) in vec2 a; out vec2 v; uniform float uFlip; void main(){ v = vec2(a.x * .5 + .5, .5 + a.y * .5 * uFlip); gl_Position = vec4(a, 0., 1.); }';

  /* 光路：dir 的编码 —— 往下（朝星空）出去的，长度 ≤ 1；往上（朝看的人）出去的，长度记成 2 − r */
  var TRACE = HEAD + `
in vec2 v; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; layout(location=2) out vec4 o2; layout(location=3) out vec4 o3;
uniform sampler2D uF, uB; uniform vec2 uR, uPix; uniform float uK;
vec4 F(vec2 p) { return textureLod(uF, p / uR, 0.); }   // 循环里不能用要求导的采样：编译器会把循环全展开，一编就是几秒
vec4 B(vec2 p) { return textureLod(uB, p / uR, 0.); }
vec3 N(vec4 t) { return vec3(t.xy, sqrt(max(1. - dot(t.xy, t.xy), .0004))); }
vec2 enc(vec3 d) { float r = length(d.xy); return d.z <= 0. ? d.xy : d.xy / max(r, 1e-4) * (2. - r); }
void run(vec2 p, vec4 f, float ior, out vec3 dir, out vec2 off, out vec2 q1, out vec2 q2, out float len) {
  vec3 d = refract(vec3(0., 0., -1.), N(f), 1. / ior), pos = vec3(p, f.z); q1 = q2 = p; len = 0.;
  for (int i = 0; i < 6; i++) {
    bool down = d.z < 0.; float t = 0.; vec2 xy = pos.xy; vec4 s;
    for (int j = 0; j < 7; j++) {                         // 找下一个面：高度场上迭代几步
      s = down ? B(xy) : F(xy);
      float g = down ? pos.z + s.z : s.z - pos.z;
      t = mix(t, clamp(g / max(abs(d.z), .08), 0., 130. * uK), j < 2 ? 1. : .65); xy = pos.xy + d.xy * t;
    }
    s = down ? B(xy) : F(xy); len += t;
    if (s.a < .5) { dir = d; off = xy; if (i == 0) q1 = q2 = xy; return; }
    vec3 n = N(s); if (down) n.z = -n.z;
    if (i == 0) q1 = q2 = xy; else if (i == 2) q2 = xy;
    vec3 o = refract(d, -n, ior);
    pos = vec3(xy, down ? -s.z : s.z); dir = d; off = xy;
    if (dot(o, o) > .01) { dir = o; return; }
    d = reflect(d, n);
  }
}
void main() {
  vec2 p = v * uR; vec4 f = F(p);
  if (f.a < .5) { o0 = o1 = o2 = o3 = vec4(0.); return; }
  vec3 dr, dg, db; vec2 a, b, c; float l;
  for (int i = 0; i < 3; i++) { db = dr; dr = dg; run(p, f, i == 0 ? 1.70 : i == 1 ? 1.86 : 1.77, dg, a, b, c, l); }
  vec3 sw = dr; dr = db; db = sw;
  float e = 0.; vec2 px = uPix * .75;                     // 切面之间的棱
  for (int i = 0; i < 4; i++) { vec4 s = F(p + px * vec2(i < 2 ? float(i * 2 - 1) : 0., i < 2 ? 0. : float(i * 2 - 5))); e = max(e, s.a < .5 ? 0. : length(s.xy - f.xy)); }
  o0 = vec4(a - p, enc(dg)); o1 = vec4(enc(dr), enc(db)); o2 = vec4(f.xy, min(e * 2.2, 1.), l); o3 = vec4(b - p, c - p);
}`;

  var LOOK = HEAD + `
in vec2 v; out vec4 o;
uniform sampler2D u0, u1, u2, u3, uC, uK, uN;
uniform vec2 uR, uTilt; uniform vec4 uKr, uM; uniform float uCalm, uPx, uTm, uFlash, uFire, uBand;
vec3 K(vec2 p, float l) { return textureLod(uK, p * uKr.xy + uKr.zw, l).rgb; }
vec2 hash(vec2 p) { vec3 q = fract(p.xyx * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
vec3 dec(vec2 e) { float r = length(e); return r <= 1. ? vec3(e, -sqrt(max(1. - r * r, 0.))) : vec3(e / r * (2. - r), sqrt(max(1. - (2. - r) * (2. - r), 0.))); }

/* 星河：两行字接成一条，从 Math 的左边流进来，过了 h 再从 G 流到 y。w.x 沿河，w.y 离河心多远 */
vec2 along(vec2 p) {
  vec2 q = (p - uM.xy) / uM.z / 1000.; float two = step(1.0, q.y); float x = q.x + two * 2.35;
  float mid = mix(.50, 1.43, two) + .13 * sin(x * 2.1 + uTm * .05) + .05 * sin(x * 5.3 - uTm * .07);
  return vec2(x, q.y - mid);
}
vec3 hue(float x) {                                        // 沿河换色：取自星图各星系的颜色
  x = fract(x) * 5.;
  vec3 a = vec3(.36, .62, 1.), b = vec3(.62, .48, 1.), c = vec3(1., .50, .74), d = vec3(1., .78, .42), e = vec3(.34, .92, .84);
  return x < 1. ? mix(a, b, smoothstep(0., 1., x)) : x < 2. ? mix(b, c, smoothstep(0., 1., x - 1.)) : x < 3. ? mix(c, d, smoothstep(0., 1., x - 2.)) : x < 4. ? mix(d, e, smoothstep(0., 1., x - 3.)) : mix(e, a, smoothstep(0., 1., x - 4.));
}
/* 星点坐在一张斜六十度的晶格上，只略微错开 */
float stars(vec2 p, float cell, float keep, float size, float t) {
  vec2 g = vec2(p.x + p.y * .577, p.y * 1.155) / cell, id = floor(g), h = hash(id), k = hash(id + 71.7);
  if (k.x > keep) return 0.;
  vec2 c = id + .34 + h * .32, d = p - vec2(c.x - c.y * .5, c.y * .866) * cell;
  float px = uPx / uM.z / 1000., r = max(size * (.55 + .9 * k.y * k.y), px * .75), q = dot(d, d) / (r * r);
  return (exp(-q * 1.3) + .10 * exp(-q * .10)) * (.55 + .45 * sin(t * (.6 + k.y) + k.x * 40.)) * (.35 + .65 * h.x);
}
vec4 river(vec2 p, float lay) {
  vec2 w = along(p); float t = uTm * (.086 + .030 * lay);
  vec2 m = vec2(w.x - t, w.y);
  float a = texture(uN, m * vec2(.17, .30) + lay * .37).r, b = texture(uN, m * vec2(.55, .95) + vec2(-t * .4, a * .22 + lay * .21)).g, c = texture(uN, m * vec2(1.7, 2.9) + b * .25).r;
  float bank = exp(-pow(abs(w.y + (a - .5) * .34) / .30, 2.));
  float silk = smoothstep(.30, .92, b * .62 + c * .38), thread = pow(1. - abs(b * 2. - 1.), 7.);
  float g = bank * (.03 + 1.15 * silk * silk * silk + .95 * thread * c * (.3 + silk)) + .05 * silk * silk;
  return vec4(hue(w.x * .19 - t * .22 + a * .30 + .02), g);
}
/* 灯：一盏跟着人走的长条柔光灯，两盏窄灯，头顶一圈微光。c 是分光的偏移 */
float lamp(vec3 d, float c) {
  float s = uTilt.x * .55 + .16 * sin(uTm * .11) + c;
  float a = d.x * .80 + d.y * .60 + s, b = d.x * -.62 + d.y * .78 + uTilt.y * .45 + .13 * cos(uTm * .09) + c * .8;
  float key = smoothstep(.17, .05, abs(a + .34)) * smoothstep(-.95, -.2, -abs(b)), two = smoothstep(.075, .015, abs(a - .30)), tre = smoothstep(.10, .02, abs(b - .46)), four = smoothstep(.05, .01, abs(b + .52));
  return key * 1.55 + two * .95 + tre * .80 + four * .70;
}
void main() {
  vec2 p = v * uR; vec3 cv = texture(uC, v).rgb; float cov = cv.r, wire = cv.g * (1. - cov), U = uM.z * 1000.;
  vec4 back = vec4(0.);
  if (cov + wire < .998) {                                 // 背后的影和光晕：石头盖住的地方不用算
  float sh = 0.; for (int i = 0; i < 3; i++) { float f = float(i); sh += textureLod(uC, (p - vec2(.010, .016) * U * (.6 + f)) / uR, 2.5 + f).r; }
  /* 石头把光聚到身后：字的下沿有一层很淡的彩晕 */
  float spill = textureLod(uC, (p - vec2(0., .02) * U) / uR, 5.2).r;
  vec4 rv = uCalm > 0. ? vec4(hue(along(p).x * .19), .25) : river(p, 0.);   // 只补画字的时候，四周的光晕不动，免得新旧接不上
  back = vec4(rv.rgb * spill * (.05 + .16 * rv.a), min(.42, sh * .16));
  }
  if (cov + wire < .004) { o = back; return; }
  vec3 col = vec3(0.);
  if (cov > 0.) {
    vec4 a = texture(u0, v), b = texture(u1, v), c = texture(u2, v), q = texture(u3, v);
    vec3 dg = dec(a.zw), dr = dec(b.xy), db = dec(b.zw), n = vec3(c.xy, sqrt(max(1. - dot(c.xy, c.xy), 0.)));
    float id = hash(floor(c.xy * 97.) + 5.).x, up = step(0., dg.z), rim = 1. - smoothstep(.55, 1., textureLod(uC, v, 1.6).r);

    /* ① 底下的星空：顺着出去的方向看下去；反射回来的切面里也留一份直透的 */
    float far = .11 * U; vec2 e = p + a.xy;
    vec2 sg = e + dg.xy / max(-dg.z, .42) * far, sr = e + dr.xy / max(-dr.z, .42) * far, sb = e + db.xy / max(-db.z, .42) * far;
    vec3 sky = vec3(K(sr, .6).r, K(sg, .6).g, K(sb, .6).b), thru = K(p - n.xy * .10 * U, .3);
    sky = mix(sky, thru, up * .8);
    col = sky * 1.5 + sky * sky * 2.4 + textureLod(uK, sg * uKr.xy + uKr.zw, 5.).rgb * .35;

    /* ② 星河：近的一层在亭部底面，远的一层多弹了一次 */
    vec2 p1 = p + q.xy, p2 = p + mix(q.zw, a.xy, .5) - n.xy * .05 * U;
    vec4 r1 = river(p1, 0.), r2 = river(p2, 1.);
    float gain = .28 + 1.9 * id * id + .45 * up;
    vec3 flow = r1.rgb * r1.a * gain + r2.rgb * r2.a * .55 * (1.6 - id);
    vec2 w1 = along(p1), w2 = along(p2); float t = uTm * .086;
    float s1 = stars(vec2(w1.x - t, w1.y), .026, .66, .0023, uTm) + 1.9 * stars(vec2(w1.x - t * 1.15, w1.y) + 3.7, .074, .55, .0050, uTm * .7);
    float s2 = stars(vec2(w2.x - t * 1.36, w2.y) + 9.1, .036, .60, .0027, uTm * 1.2);
    float b1 = exp(-w1.y * w1.y / .085), b2 = exp(-w2.y * w2.y / .085);
    col += flow * 1.25 + mix(r1.rgb, vec3(1.), .66) * s1 * (.30 + 2.6 * b1) * (.7 + .8 * gain) + mix(r2.rgb, vec3(1.), .6) * s2 * (.25 + 2. * b2);

    /* ③ 火彩：三路光各从自己的方向出去，照到灯就亮；星河亮的地方，切面也跟着亮 */
    float sp = .045 + .10 * uFire, lit = .35 + 1.5 * r1.a + 1.7 * step(.74, id);
    /* 眼睛和灯都离得不远：同一个切面上，光也是渐变的，不会一整块同时亮 */
    vec3 per = vec3((p - uR * .5) / U * vec2(.16, .22) + (q.xy + a.xy) / U * 1.6, 0.);
    vec3 fire = vec3(lamp(dr + per, -sp), lamp(dg + per, 0.), lamp(db + per, sp)) * mix(.16, 1., up);
    fire = mix(vec3(dot(fire, vec3(.33))), fire, .80 - .22 * uFire);
    float sweep = exp(-pow((p.x / uR.x + (p.y / uR.y - .5) * .22 - uBand) / .13, 2.));
    col += fire * fire * lit * (.62 + 1.5 * sweep * uFire + .5 * uFlash);

    /* ④ 表面：台面与小面各映各的灯；棱是一根极细的亮线 */
    vec3 r = reflect(vec3(0., 0., -1.), n); float fr = .075 + .925 * pow(1. - n.z, 5.);
    vec2 w9 = fract((p - uM.xy) / U * vec2(3.1, 3.7)) - .5;
    float gl = lamp(r + vec3(w9 * .34, 0.), 0.) * (.35 + .65 * smoothstep(-.5, .5, w9.y + w9.x * .4));
    col = col * (1. - fr * .6) + vec3(.90, .95, 1.) * (gl * gl * (fr * 1.5 + .03) + fr * (.03 + .30 * smoothstep(.1, -.8, r.y)));
    col += mix(r1.rgb, vec3(1.), .65) * c.z * (.07 + .30 * gl + .22 * r1.a + .5 * sweep * uFire);
    col += mix(r1.rgb, vec3(.92, .96, 1.), .72) * rim * (.46 + .40 * smoothstep(.6, -.8, n.y + n.x * .6));
    float bow = (p.x / uR.x + (p.y / uR.y - .5) * .22 - uBand) / .13;
    col += mix(vec3(1.), .5 + .5 * cos(6.283 * (bow * .42 + id * .16 + vec3(0., .33, .67))), .62) * sweep * uFire * (.08 + .50 * id * id) * (.45 + .55 * up);
    col = 1. - exp(-col * 1.55); col = mix(col, col * col * (3. - 2. * col), .55);
  }
  /* 坐标轴：石头上嵌的一根白金丝，偶尔有一点光沿轴走出去 */
  if (wire > 0.) {
    vec2 g = (p - uM.xy) / uM.z - vec2(${ORG}., ${770 + LEAD}.); float s = max(g.x, -g.y), run = mod(uTm * 190., 2600.) - 200.;
    vec3 m = mix(vec3(.74, .84, 1.), vec3(1., .95, .88), smoothstep(-300., 700., s)) * (.84 + .7 * exp(-pow((s - run) / 60., 2.)) + .5 * uFlash);
    col = (col * cov + min(m, 1.) * wire) / (cov + wire);
  }
  float A = cov + wire; o = vec4(col, 1.) * A + back * (1. - A);
}`;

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

  /** 矢量版：开画之前、以及没有 WebGL2 的机器看到的就是它 */
  function vector() {
    function d(p) { return 'M' + p.map(function (q) { return q[0].toFixed(0) + ' ' + q[1].toFixed(0); }).join('L') + 'Z'; }
    var a = strokes().map(function (s) { return d(s.map(function (q) { return [q[0], q[1]]; }).concat(s.slice().reverse().map(function (q) { return [q[2], q[3]]; }))); });
    return '<svg class="gem-flat" viewBox="0 0 ' + WIDE + ' ' + HIGH + '" aria-hidden="true"><linearGradient id="gem-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe0ff"/><stop offset=".5" stop-color="#c3b6ff"/><stop offset="1" stop-color="#ffd9c4"/></linearGradient><g fill="url(#gem-g)">' +
      a.map(function (p) { return '<path d="' + p + '"/>'; }).join('') + '</g><path fill="#e9eeff" d="' + axes().map(d).join('') + '"/></svg>';
  }

  /** 着色器一加载脚本就交给显卡在后台编（不问结果，不等它）；开场动画放完时已经编好 */
  function warm() {
    var cv, gl, P = {}, slow = false;
    /* 没有显卡加速、由 CPU 顶替的机器：留住上一帧，每次只补画几个字母（见 step） */
    for (var i = 0; i < 2; i++) {
      cv = doc.createElement('canvas'); cv.className = 'glass'; cv.setAttribute('aria-hidden', 'true');
      gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: slow }); if (!gl) return null;
      if (slow) break;
      var info = gl.getExtension('WEBGL_debug_renderer_info'), name = mount.gpu = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
      slow = /swiftshader|llvmpipe|software|basic render/i.test(name); if (!slow) break;
    }
    gl.getExtension('KHR_parallel_shader_compile');
    [['mesh', MESH_V, MESH_F], ['trace', FULL, TRACE], ['look', FULL, LOOK]].forEach(function (x) {
      var p = P[x[0]] = gl.createProgram();
      [gl.VERTEX_SHADER, gl.FRAGMENT_SHADER].forEach(function (t, i) { var s = gl.createShader(t); gl.shaderSource(s, x[i + 1]); gl.compileShader(s); gl.attachShader(p, s); });
      gl.linkProgram(p);
    });
    return { cv: cv, gl: gl, P: P, slow: slow };
  }
  var early = win.WebGL2RenderingContext ? warm() : null;

  function mount(o) {
    var ttl = o.ttl, root = doc.documentElement;
    if (!ttl.querySelector('.gem-flat')) { ttl.insertAdjacentHTML('beforeend', vector()); root.classList.add('gem'); }
    if (!win.WebGL2RenderingContext) return null;
    var gl = null, cv = null, P = {}, tex = {}, fbo = {}, vao = {}, box, S = 1, slow = false, cost = 0, lost = false, dead = false, made = '';
    var tilt = [0, 0], aim = [0, 0], flash = 0, fire = 0, heat = 0, band = -.3, goal = .5, raf = 0, T = 7, last = 0, parts = [], next = 0, share = 16, every = 0, base = 0, calm = 0, lag = 0, on = false, seenY = -1, top = 0, left = 0, crop = null, k = 1;

    function prog(name, list) {
      var p = P[name]; if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { if (!gl.isContextLost()) mount.error = name + ': ' + gl.getAttachedShaders(p).map(function (s) { return gl.getShaderInfoLog(s); }).join(''); return false; }
      var L = { p: p }; list.split(' ').forEach(function (u) { L[u] = gl.getUniformLocation(p, u); }); P[name] = L; return true;
    }
    function mesh(name, data) {
      var a = vao[name] = gl.createVertexArray(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); a.n = data.length / 5;
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
    }
    function setup() {
      var w = early || warm(); early = null; if (!w) return false;
      cv = w.cv; gl = w.gl; P = w.P;
      if ( !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return false;
      slow = w.slow;
      if (!prog('mesh', 'uM uR') || !prog('trace', 'uF uB uR uPix uK uFlip') || !prog('look', 'u0 u1 u2 u3 uC uK uN uR uTilt uKr uM uCalm uPx uTm uFlash uFire uBand uFlip')) return false;
      var f = [], b = []; strokes().forEach(function (s) { var g = cut(s); f = f.concat(g.front); b = b.concat(g.back); });
      mesh('front', f); mesh('back', b);
      vao.full = gl.createVertexArray(); gl.bindVertexArray(vao.full); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      bind(6, 'uN', gl.REPEAT, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 128, 128, 0, gl.RGBA, gl.UNSIGNED_BYTE, noiseTile());
      cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; cancelAnimationFrame(raf); raf = 0; });
      cv.addEventListener('webglcontextrestored', function () { lost = false; if (!dead) { drop(); if (!resize()) fail(); } });
      made = ''; return true;
    }
    function bind(unit, name, wrap, mag, mip) {
      var t = tex[name] || (tex[name] = gl.createTexture());
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, mag); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : mag);
      return t;
    }
    function table(unit, name, w, h) { var t = bind(unit, name, gl.CLAMP_TO_EDGE, gl.NEAREST); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); return t; }

    /** 排版：量出标题的位置；尺寸变了才重新切、重新算光路 */
    function shape() {
      var r = ttl.getBoundingClientRect(), pad = Math.ceil(r.width * .03), R = win.devicePixelRatio || 1, snap = function (a, b) { return Math.floor((a + b) * R) / R - b; };
      top = r.top + scrollY; left = r.left; k = r.width / WIDE;
      box = { x: snap(-pad, left), y: snap(-pad, top) }; box.w = Math.ceil((r.width + pad - box.x) * R) / R; box.h = Math.ceil((HIGH * k + pad - box.y) * R) / R;
      S = Math.min(R < 1.5 ? (slow ? 1.5 : 2) : Math.min(R, 3), Math.sqrt((slow ? 1.1e6 : o.touch ? 1.7e6 : 3.6e6) / box.w / box.h));
      var W = Math.round(box.w * S), H = Math.round(box.h * S), key = [W, H, box.x, box.y, k].join();
      if (key === made) return; made = key;
      cv.width = W; cv.height = H;
      var c = doc.createElement('canvas'), g; c.width = W; c.height = H; g = c.getContext('2d');
      g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.setTransform(W / box.w * k, 0, 0, H / box.h * k, -box.x * W / box.w, -box.y * H / box.h);
      g.globalCompositeOperation = 'lighter';
      function fill(list, color) { g.fillStyle = color; g.beginPath(); list.forEach(function (p) { var A = 0; p.forEach(function (q, i) { var n = p[(i + 1) % p.length]; A += q[0] * n[1] - n[0] * q[1]; }); (A < 0 ? p.slice().reverse() : p).forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); }); g.fill('nonzero'); }
      fill(strokes().map(function (s) { return s.map(function (q) { return [q[0], q[1]]; }).concat(s.slice().reverse().map(function (q) { return [q[2], q[3]]; })); }), '#f00');
      fill(axes(), '#0f0');
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      bind(4, 'uC', gl.CLAMP_TO_EDGE, gl.LINEAR, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
      if (slow) tiles(c);
      /* 正反两面 */
      gl.viewport(0, 0, W, H); gl.disable(gl.BLEND);
      var z = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, z); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, W, H);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.useProgram(P.mesh.p); gl.uniform4f(P.mesh.uM, -box.x, -box.y, k, 0); gl.uniform2f(P.mesh.uR, box.w, box.h);
      ['front', 'back'].forEach(function (n, i) {
        var t = table(i, n, W, H), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, z);
        if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) mount.error = 'fbo';
        gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.bindVertexArray(vao[n]);
        /* 先沿四周挪一个像素各画一遍（压在最底）：轮廓抗锯齿的那一圈也查得到切面 */
        for (var j = 0; j < 8; j++) { var a = j * Math.PI / 4; gl.depthRange(.5, 1); gl.uniform4f(P.mesh.uM, -box.x + Math.cos(a) * 1.2 / S, -box.y + Math.sin(a) * 1.2 / S, k, 0); gl.drawArrays(gl.TRIANGLES, 0, vao[n].n); }
        gl.depthRange(0, .5); gl.uniform4f(P.mesh.uM, -box.x, -box.y, k, 0); gl.drawArrays(gl.TRIANGLES, 0, vao[n].n); gl.depthRange(0, 1);
        gl.deleteFramebuffer(f);
      });
      gl.disable(gl.DEPTH_TEST); gl.deleteRenderbuffer(z);
      /* 光路 */
      var f = gl.createFramebuffer(), at = []; gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      for (var i = 0; i < 4; i++) { var t = table(7, 'u' + i, W, H); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0); at.push(gl.COLOR_ATTACHMENT0 + i); }
      gl.drawBuffers(at); gl.useProgram(P.trace.p); bind(0, 'front', gl.CLAMP_TO_EDGE, gl.NEAREST); bind(1, 'back', gl.CLAMP_TO_EDGE, gl.NEAREST);
      gl.uniform1i(P.trace.uF, 0); gl.uniform1i(P.trace.uB, 1); gl.uniform2f(P.trace.uR, box.w, box.h); gl.uniform2f(P.trace.uPix, 1 / S, 1 / S); gl.uniform1f(P.trace.uK, k); gl.uniform1f(P.trace.uFlip, 1);
      gl.bindVertexArray(vao.full); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f);
      ['front', 'back'].forEach(function (n) { gl.deleteTexture(tex[n]); delete tex[n]; });
    }
    /** CPU 顶替时用：把字盖住的地方切成小格，按字母分组。每次只画轮到的那几个字母，空白处一概不算 */
    function tiles(mask) {
      var cell = 6, nx = Math.ceil(box.w / cell), ny = Math.ceil(box.h / cell), q = 2, s = doc.createElement('canvas'), g, d, set = WORD.map(function () { return []; });
      s.width = nx * q; s.height = ny * q; g = s.getContext('2d', { willReadFrequently: true });
      g.drawImage(mask, 0, 0, box.w * S, box.h * S, 0, 0, box.w / cell * q, box.h / cell * q); d = g.getImageData(0, 0, s.width, s.height).data;
      function hit(x, y) { for (var j = -1; j <= q; j++) for (var i = -1; i <= q; i++) { var X = x * q + i, Y = y * q + j; if (X >= 0 && Y >= 0 && X < s.width && Y < s.height && d[(Y * s.width + X) * 4] + d[(Y * s.width + X) * 4 + 1] > 2) return true; } return false; }
      for (var y = 0; y < ny; y++) for (var x = 0; x < nx; x++) if (hit(x, y)) {
        var ux = ((x + .5) * cell + box.x) / k, uy = ((y + .5) * cell + box.y) / k, row = uy > 790 ? 1 : 0, at = 0;
        WORD.forEach(function (w, i) { if (w[2] === row && ux >= w[1] - 12) at = i; });
        var x0 = x * cell / box.w * 2 - 1, x1 = Math.min(1, (x + 1) * cell / box.w * 2 - 1), y0 = 1 - y * cell / box.h * 2, y1 = Math.max(-1, 1 - (y + 1) * cell / box.h * 2);
        set[at].push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1);
      }
      parts = []; var all = [], n = 0; set.forEach(function (p) { all = all.concat(p); parts.push([n / 2, p.length / 2]); n += p.length; });
      if (!vao.tiles) { vao.tiles = gl.createVertexArray(); vao.tiles.b = gl.createBuffer(); }
      gl.bindVertexArray(vao.tiles); gl.bindBuffer(gl.ARRAY_BUFFER, vao.tiles.b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(all), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); parts.n = n / 2;
    }
    /** 字后面那片真的星空：往上多裁一截，滚动时字往上走、天不动，透过去的星就会在字里滑过 */
    function backdrop() {
      var s = o.sky.width / (parseFloat(o.sky.style.width) || innerWidth), m = box.h * .22, up = Math.min(top + box.y, innerHeight * .75);
      var w = Math.ceil(box.w + m * 2), h = Math.ceil(box.h + m * 2 + up), x = left + box.x - m, y = top + box.y - m - up, q = Math.min(s, 2400 / Math.max(w, h)), c = doc.createElement('canvas'), g;
      c.width = Math.round(w * q); c.height = Math.round(h * q); g = c.getContext('2d');
      g.fillStyle = '#090c14'; g.fillRect(0, 0, c.width, c.height); g.drawImage(o.sky, x * s, y * s, w * s, h * s, 0, 0, c.width, c.height);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      bind(5, 'uK', gl.CLAMP_TO_EDGE, gl.LINEAR, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
      crop = { x: x, y: y, w: w, h: h }; seenY = -1;
    }
    function drop() { tex = {}; vao = {}; P = {}; made = ''; if (cv) cv.remove(); cv = gl = null; }
    function fail() { drop(); root.classList.remove('glass-on'); }

    /** part：只补画第几个字母（−1 = 全部字母，不含四周的光晕）；不给就整张画 */
    function paint(part) {
      var L = P.look;
      if (scrollY !== seenY) {                               // 标题随页面走，天空钉在屏幕上：两者的差就是字里星空的位移
        seenY = scrollY;
        var v = o.view(), X = (left + box.x - v.x) / v.f, Y = (top - scrollY + box.y - v.y) / v.f;
        gl.uniform4f(L.uKr, 1 / v.f / crop.w, 1 / v.f / crop.h, (X - crop.x) / crop.w, (Y - crop.y) / crop.h);
      }
      gl.uniform2f(L.uTilt, tilt[0], tilt[1]); gl.uniform1f(L.uTm, T); gl.uniform1f(L.uFlash, flash); gl.uniform1f(L.uFire, fire); gl.uniform1f(L.uBand, band);
      if (part == null) { gl.bindVertexArray(vao.full); gl.drawArrays(gl.TRIANGLES, 0, 3); return; }
      gl.bindVertexArray(vao.tiles); if (part < 0) gl.drawArrays(gl.TRIANGLES, 0, parts.n); else gl.drawArrays(gl.TRIANGLES, parts[part][0], parts[part][1]);
    }
    function timed(part) { var one = new Uint8Array(4), t0 = performance.now(); paint(part); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one); return performance.now() - t0; }

    function resize() {
      if (dead) return false;
      if (!gl && !setup()) return false;
      if (lost) return true;
      shape(); backdrop();
      var L = P.look; gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(L.p); gl.bindVertexArray(vao.full);
      for (var i = 0; i < 4; i++) bind(i, 'u' + i, gl.CLAMP_TO_EDGE, gl.NEAREST);
      ['u0', 'u1', 'u2', 'u3', 'uC', 'uK', 'uN'].forEach(function (n, i) { gl.uniform1i(L[n], i); });
      gl.uniform2f(L.uR, box.w, box.h); gl.uniform4f(L.uM, -box.x, -box.y, k, 0); gl.uniform1f(L.uPx, box.w / cv.width); gl.uniform1f(L.uFlip, -1); gl.uniform1f(L.uCalm, slow ? 1 : 0);
      cost = timed(); cost = slow ? Math.min(timed(-1), timed(-1)) : Math.min(timed(), timed());
      var err = gl.getError(); if (gl.isContextLost() || err) { mount.error = mount.error || 'gl ' + err; return false; }
      /* 画不动就少画几帧；没有显卡加速时只补画字的部分，几个字母轮流来 */
      base = every = slow ? 32 : cost > 24 ? 66 : cost > 12 || o.touch ? 32 : 0; calm = performance.now() + 4000;
      cv.style.left = box.x + 'px'; cv.style.top = box.y + 'px'; cv.style.width = box.w + 'px'; cv.style.height = box.h + 'px';
      if (!cv.parentNode) ttl.appendChild(cv);
      root.classList.add('glass-on'); kick();
      return true;
    }
    function step(now) {
      raf = 0;
      if (!cv || lost || dead) return;
      if (!on || doc.hidden) { last = 0; return; }
      var dt = last ? now - last : 1e3;                      // 刚起步：立刻画第一帧
      if (every < 1e9 && dt < every - 5) { raf = requestAnimationFrame(step); return; }
      if (last && every < 1e9 && dt < 400 && now > calm) {     // 画不动就让一让，缓过来再加回去；刚开页那几秒不算数
        lag = lag * 0.95 + (dt - Math.max(16.7, every)) * 0.05;
        if (lag > 12) { lag = 0; every = Math.min(66, every + 17); calm = now + 1500; } else if (lag < 5 && every > base) { every = Math.max(base, every - 17); calm = now + 4000; }
      }
      last = now; dt = Math.min(dt, 100);
      if (!o.still) T += dt / 1000;
      var e = 1 - Math.pow(.93, dt / 16.7);                  // 按时间收敛：少画几帧时手感不变
      tilt[0] += (aim[0] - tilt[0]) * e; tilt[1] += (aim[1] - tilt[1]) * e; band += (goal - band) * e;
      heat *= Math.pow(.965, dt / 16.7); fire += (Math.min(1, heat) - fire) * e; flash = Math.max(0, flash - dt / 1700);
      if (slow && !o.still) {                                // 每次画够一小份时间就收手，下一次接着画后面的字母
        /* 触屏软件渲染保留原分辨率的上一帧。开屏初段全被裁掉，仍推进光照时钟。 */
        var covered = o.touch && flash > .81 && ttl.classList.contains('crystallizing');
        if (!covered) for (var used = 0, n = 0; n < parts.length && (!n || used + cost * parts[next][1] / parts.n < share); n++) { used += cost * parts[next][1] / parts.n; paint(next); next = (next + 1) % parts.length; }
      } else paint();
      if (every < 1e9 && !o.still) raf = requestAnimationFrame(step);
    }
    function kick() { if (!raf && cv && !lost && !dead && on) { last = 0; raf = requestAnimationFrame(step); } }
    /* 彩光跟着人走：鼠标划过、手指滑动时才有，停下来就慢慢收掉 */
    if (!o.still) {
      var px = null, sy = scrollY;
      win.addEventListener('pointermove', function (e) {
        if (px) heat = Math.min(1.25, heat + Math.hypot(e.clientX - px[0], e.clientY - px[1]) / 420); px = [e.clientX, e.clientY];
        if (box) goal = (e.clientX - left - box.x) / box.w;
        aim[0] = (e.clientX / innerWidth - .5) * 2; aim[1] = (e.clientY / innerHeight - .5) * 2;
      }, { passive: true });
      win.addEventListener('scroll', function () {
        var d = scrollY - sy; sy = scrollY; if (!o.touch) return;
        heat = Math.min(1.25, heat + Math.abs(d) / 160); goal = .1 + scrollY / innerHeight * 1.6; aim[0] = Math.max(-1, Math.min(1, scrollY / innerHeight * 3 - 1));
      }, { passive: true });
    } else win.addEventListener('scroll', kick, { passive: true });
    doc.addEventListener('visibilitychange', kick);

    if (!resize()) { fail(); return null; }
    return {
      get info() { return { slow: slow, cost: Math.round(cost * 10) / 10, box: box, S: S, every: every, run: !!raf, error: mount.error, gpu: mount.gpu }; },
      resize: function () { if (!resize()) fail(); },
      /** 看得见才跑 */
      wake: function (v) { on = !!v; kick(); },
      /** 开屏那道光扫过来：从左到右亮一遍 */
      sweep: function () { if (o.still) return; flash = 1; heat = 1.25; band = -.3; goal = 1.2; kick(); },
      /** 看图用：停在某一刻（t 秒；f 彩光强弱；b 彩光走到哪） */
      at: function (t, f, b) { if (t != null) T = t; if (f != null) { fire = f; band = b; tilt[0] = b * 2 - 1; } if (cv && !lost) paint(); return T; },
      stop: function () { dead = true; cancelAnimationFrame(raf); fail(); }
    };
  }
  /* 一次开屏的晶核与星丝。裁剪的是原来的字标，折射、光源和矢量回退照旧。
     坐标与 strokes 一致。晶核放在笔画的交点、弯折与长棱上，错时向两端生长。 */
  function gather(ttl, lite, finish) {
    var motion = win.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || !win.CSS || !CSS.supports('clip-path', 'path("M0 0L1 0L1 1Z")')) return;
    var rect = ttl.getBoundingClientRect(), scale = rect.width / WIDE;
    if (!scale) return;
    var mobile = lite && win.matchMedia('(hover: none)').matches;
    var seeds = [ // x, y, 起始毫秒, 斜度
      [154, 88, 411, .27], [383, 730, 505, -.32], [695, 292, 469, .12],
      [875, 497, 521, -.16], [1246, 410, 560, .29], [1518, 295, 601, .08], [1823, 396, 625, -.21],
      [102, 1350, 550, -.29], [605, 1390, 652, .19], [811, 1447, 646, -.28],
      [1449, 1410, 590, .14], [2033, 1530, 707, -.18], [2382, 1448, 751, .2], [2878, 1570, 804, -.16]
    ];
    var duration = 1580, speed = 1.06;
    /* 斜六边形的各边按恒速外移。同向绕行，交叠处取并集。到达时间也用这六条边算。 */
    function arrival(x, y) {
      var t = duration;
      for (var i = 0; i < seeds.length; i++) {
        var s = seeds[i], v = y - s[1], u = x - s[0] - v * s[3];
        t = Math.min(t, s[2] + Math.max(Math.abs(u) + .46 * Math.abs(v), .8 * Math.abs(v)) / speed);
      }
      return t;
    }
    var hex = [[1, 0], [.425, 1.25], [-.425, 1.25], [-1, 0], [-.425, -1.25], [.425, -1.25]];
    var keys = [0].concat(seeds.map(function (s) { return s[2]; }), duration).sort(function (a, b) { return a - b; }).map(function (t) {
      var d = seeds.map(function (s) {
        var r = speed * Math.max(0, t - s[2]);
        return 'M' + hex.map(function (p) {
          return ((s[0] + (p[0] + s[3] * p[1]) * r) * scale).toFixed(2) + ' ' + ((s[1] + p[1] * r) * scale).toFixed(2);
        }).join('L') + 'Z';
      }).join('');
      return { offset: t / duration, clipPath: 'path("' + d + '")' };
    });

    /* 只在开场准备一次。沿实际轮廓取落点，晶面从边缘连到笔画中脊。 */
    var seed = 812, rays = [], faces = [], groups = [], colors = ['#9ccaff', '#dcc3ff', '#b7f6ff', '#ffdbb6'];
    function rand() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
    function ray(x, y, t, core) {
      var a = rand() * 6.283, len = (core ? 595 : 285) + rand() * 475, bend = (rand() - .5) * 1.72;
      rays.push({ x: x, y: y, dx: Math.cos(a) * len, dy: Math.sin(a) * len, bend: bend, t: t, span: 360 + rand() * 205, core: core,
        tint: rand() < .12 ? 3 : Math.floor(rand() * 3), size: core ? 1 : .27 + rand() * .42 });
    }
    seeds.forEach(function (s) { ray(s[0], s[1], s[2], true); });
    strokes().forEach(function (line) {
      for (var i = 1; i < line.length; i++) {
        var a = line[i - 1], b = line[i];
        for (var side = 0; side <= 2; side += 2) {
          var dx = b[side] - a[side], dy = b[side + 1] - a[side + 1], len = Math.hypot(dx, dy);
          var n = Math.ceil(len / 90);
          for (var j = 0; j < n; j++) {
            var x = a[side] + dx * j / n, y = a[side + 1] + dy * j / n, f = (j + .18 + rand() * .64) / n;
            var u = x + dx * (f - j / n), v = y + dy * (f - j / n), t = arrival(u, v);
            var bucket = Math.round((t + rand() * 65 - 31) / 24), tint = Math.floor(rand() * 3), key = bucket * 3 + tint;
            if (!groups[key]) {
              groups[key] = new Path2D();
              faces.push({ path: groups[key], t: bucket * 24, color: colors[tint] });
            }
            var facet = groups[key];
            facet.moveTo(x, y); facet.lineTo(x + dx / n, y + dy / n);
            facet.lineTo((u + a[2 - side] + (b[2 - side] - a[2 - side]) * f) * .5,
              (v + a[3 - side] + (b[3 - side] - a[3 - side]) * f) * .5);
            facet.closePath();
            if (rand() < len / n / (lite ? 525 : 264)) ray(u, v, t - 45 + rand() * 155, false);
          }
        }
      }
    });
    var cv = doc.createElement('canvas'), g = cv.getContext('2d'), dpr = Math.min(win.devicePixelRatio || 1, lite ? 1.4 : 2, 1320 / (1.36 * WIDE * scale));
    if (!g) return;
    cv.className = 'crystal-light'; cv.setAttribute('aria-hidden', 'true');
    /* 手机只分配能看见的装饰层。保留玻璃画布、标题坐标、星芒尺寸和采样密度。 */
    var width = 1.36 * rect.width, inset = .18 * rect.width;
    if (mobile && rect.left >= 0 && rect.right <= win.innerWidth) {
      inset = Math.min(inset, rect.left);
      width = inset + Math.min(1.18 * rect.width, win.innerWidth - rect.left);
      cv.style.left = -inset + 'px'; cv.style.width = width + 'px';
    }
    cv.width = Math.ceil(width * dpr); cv.height = Math.ceil(1.6 * HIGH * scale * dpr);
    var stars = colors.map(function (color) {
      var c = doc.createElement('canvas'); c.width = c.height = 64;
      var h = c.getContext('2d'), glow = h.createRadialGradient(32, 32, 0, 32, 32, 32);
      glow.addColorStop(0, '#fff'); glow.addColorStop(.076, '#fff'); glow.addColorStop(.15, color);
      glow.addColorStop(.34, color + '55'); glow.addColorStop(1, color + '00');
      h.fillStyle = glow; h.fillRect(0, 0, 64, 64);
      h.fillStyle = '#f2faff'; h.fill(new Path2D('M32 0L33 31L57 32L33 33L32 64L31 33L7 32L31 31Z'));
      return c;
    });
    /* 星核先泛出彩晕，再抽出银白长芒。一次画好，多个落点共用。 */
    var flares = colors.map(function (color, i) {
      var c = doc.createElement('canvas'); c.width = c.height = 160;
      var h = c.getContext('2d'); h.translate(80, 80);
      var bloom = h.createRadialGradient(0, 0, 0, 0, 0, 78);
      bloom.addColorStop(0, '#ffffff'); bloom.addColorStop(.06, '#ffffffee');
      bloom.addColorStop(.15, color + 'ad'); bloom.addColorStop(.36, ['#447aff', '#a057ff', '#23caff', '#ff914b'][i] + '54');
      bloom.addColorStop(1, color + '00');
      h.fillStyle = bloom; h.fillRect(-80, -80, 160, 160);
      h.rotate([-.16, .26, -.33, .08][i]);
      var beam = h.createLinearGradient(0, 0, 80, 0);
      beam.addColorStop(0, '#fff'); beam.addColorStop(.28, '#f5fcff'); beam.addColorStop(.66, color + 'bc'); beam.addColorStop(1, color + '00');
      var blade = new Path2D('M0 -9Q4 -2 23 -1.6L80 0L23 1.6Q4 2 0 9Z');
      h.fillStyle = beam;
      for (var j = 0; j < 8; j++) {
        h.save();
        if (j % 2) h.scale(.41, .54);
        else if (j % 4) h.scale(.76, .84);
        h.fill(blade); h.restore(); h.rotate(Math.PI / 4);
      }
      return c;
    });
    var sparse = lite, interval = lite ? 32 : 15;
    var tails = colors.map(function (color) {
      var c = doc.createElement('canvas'); c.width = 128; c.height = 8;
      var h = c.getContext('2d'), r = h.createLinearGradient(0, 0, 128, 0);
      r.addColorStop(0, '#ffffffed'); r.addColorStop(.22, color + 'ab'); r.addColorStop(1, color + '00');
      h.fillStyle = r; h.fill(new Path2D('M0 1L128 4L0 7Z'));
      return c;
    });
    var sx = cv.width * scale / width, sy = cv.height / (1.6 * HIGH), ox = cv.width * inset / width, oy = cv.height * .3 / 1.6;
    g.globalCompositeOperation = 'lighter';
    /* 快亮慢收，亮度和星芒长度分开变化。 */
    function sparkle(x, y, age, tint, diameter) {
      if (age < -68 || age > 189) return;
      var u = 1 - Math.abs(age) / (age < 0 ? 68 : 189), light = u * u;
      var w = diameter * (.26 + .74 * u) / scale;
      g.globalAlpha = light;
      g.drawImage(flares[tint], x - w / 2, y - w / 2, w, w);
    }
    function draw(t) {
      g.setTransform(sx, 0, 0, sy, ox, oy);
      g.clearRect(-WIDE * .19, -HIGH * .31, WIDE * 1.38, HIGH * 1.62);
      for (var i = 0; i < faces.length; i++) {
        var b = faces[i], f = t - b.t;
        if (f < -105 || f >= 195) continue;
        g.globalAlpha = Math.min(1 + f / 105, 1 - f / 195) * .54;
        g.fillStyle = g.strokeStyle = b.color; g.lineWidth = .65 / scale;
        g.fill(b.path); g.stroke(b.path);
      }
      for (var j = 0; j < rays.length; j++) {
        var r = rays[j], dt = r.t - t;
        if (dt >= r.span) continue;
        if (dt <= -245) {
          /* 结晶后沿已落定的棱角错开回闪，最后一簇靠近坐标轴。 */
          if (r.core || (!sparse && j % 5 === 0)) {
            var echo = Math.min(1380, r.t + 328 + (j * 173 % 251));
            sparkle(r.x, r.y, t - echo, (r.tint + 1) % 4, r.core ? 56 : 26);
          }
          continue;
        }
        var p = Math.max(0, dt / r.span), q = p * p * (1.55 - .55 * p), k = q * (1 - q) * r.bend;
        var x = r.x + q * r.dx - k * r.dy, y = r.y + q * r.dy + k * r.dx;
        var alpha = Math.min(1, 1 + dt / 245, (r.span - dt) / 108, (duration - t) / 160);
        /* 光丝沿曲线切线收短，四芒星不跟着旋转。 */
        if (dt > -93 && (!sparse || r.core || j % 2)) {
          var slope = (1 - 2 * q) * r.bend, dx = r.dx - slope * r.dy, dy = r.dy + slope * r.dx;
          var length = Math.sqrt(dx * dx + dy * dy), w = (r.core ? 2.45 : 1.85) / (scale * length);
          g.setTransform(sx * dx, sy * dy, -sx * dy, sy * dx, ox + x * sx, oy + y * sy);
          g.globalAlpha = alpha * .82 * Math.min(1, 1 + dt / 93);
          g.drawImage(tails[r.tint], 0, -w * .5, (r.core ? .39 : .27) * (.42 + p), w);
        }
        g.setTransform(sx, 0, 0, sy, ox, oy);
        var twinkle = Math.max(0, 1 - Math.abs(dt - 145 - (j * 47 % 160)) / 98);
        var size = (16 + 19 * twinkle + 21 * Math.max(0, 1 - Math.abs(dt) / 112)) * r.size / scale;
        g.globalAlpha = alpha * (.55 + .45 * Math.max(twinkle, 1 - p));
        g.drawImage(stars[r.tint], x - size / 2, y - size / 2, size, size);
        if (r.core || j % 3 === 0) sparkle(x, y, 8 - dt, r.tint, r.core ? (lite ? 69 : 94) : 37);
        if (r.core) sparkle(x, y, 237 - dt, (r.tint + 2) % 4, lite ? 31 : 46);
      }
    }
    var anim, raf, last = -100, events = ['resize', 'pagehide', 'scroll'];
    function stop() {
      cancelAnimationFrame(raf);
      if (anim) anim.cancel();
      cv.remove(); ttl.classList.remove('crystallizing');
      events.forEach(function (e) { win.removeEventListener(e, finish); });
      doc.removeEventListener('visibilitychange', finish);
      if (motion.removeEventListener) motion.removeEventListener('change', finish);
    }
    function step() {
      var t = anim.currentTime || 0;
      if (t >= duration || anim.playState === 'finished' || anim.playState === 'idle') { finish(); return; }
      try {
        if (t - last >= interval) {
          var before = performance.now();
          if (!mobile || t > 135) draw(t);
          last = t;
          var ms = performance.now() - before;
          if (ms > 32) { finish(); return; }
          if (ms > 4) { sparse = true; interval = 32; }
        }
        raf = requestAnimationFrame(step);
      } catch (e) { finish(); }
    }
    try {
      anim = ttl.animate(keys, { duration: duration, fill: 'both' });
      ttl.classList.add('crystallizing'); ttl.parentNode.appendChild(cv);
      events.forEach(function (e) { win.addEventListener(e, finish, { passive: true }); });
      doc.addEventListener('visibilitychange', finish);
      if (motion.addEventListener) motion.addEventListener('change', finish);
      raf = requestAnimationFrame(step);
      return stop;
    } catch (e) { stop(); }
  }
  win.MGGlass = { mount: mount, vector: vector, size: [WIDE, HIGH], gather: gather };
})(window);
