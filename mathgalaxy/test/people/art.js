/* 肖像的共用部分：构图、画框、飞行、星光。星图、独立页、画廊三处用同一份，
   所以离开星图的最后一帧与进入画廊的第一帧是同一个算式算出来的。经典脚本，零依赖。
   第一套动画（离图 / 归图）= 肖像 ⇄ 视口正中的画框 + 星光与夜色；
   第二套动画（展开 / 收起）= 画框 ⇄ 人物面板右上方，在 people.js 里，用的也是这里的 flyer。 */
(function (g) {
  'use strict';
  var FOCUS = {"person.tullio-levi-civita":[0.461,0.303,0.535],"person.euclid":[0.5,0.38,0.3],"person.archimedes":[0.74,0.3,0.25],"person.isaac-newton":[0.54,0.24,0.3],"person.gottfried-wilhelm-leibniz":[0.53,0.26,0.28],"person.guillaume-de-l-hopital":[0.5,0.32,0.2],"person.brook-taylor":[0.5,0.3,0.26],"person.leonhard-euler":[0.42,0.38,0.3],"person.joseph-louis-lagrange":[0.55,0.28,0.28],"person.pierre-simon-laplace":[0.5,0.28,0.3],"person.paolo-ruffini":[0.47,0.34,0.11],"person.joseph-fourier":[0.48,0.24,0.3],"person.carl-friedrich-gauss":[0.48,0.28,0.3],"person.bernard-bolzano":[0.52,0.2,0.2],"person.simeon-denis-poisson":[0.5,0.2,0.25],"person.augustin-louis-cauchy":[0.52,0.32,0.36],"person.niels-henrik-abel":[0.47,0.28,0.34],"person.peter-gustav-lejeune-dirichlet":[0.45,0.22,0.24],"person.ernst-eduard-kummer":[0.48,0.34,0.42],"person.evariste-galois":[0.5,0.37,0.45],"person.karl-weierstrass":[0.48,0.25,0.16],"person.eduard-heine":[0.5,0.32,0.26],"person.pafnuty-chebyshev":[0.51,0.33,0.36],"person.gotthold-eisenstein":[0.5,0.2,0.26],"person.bernhard-riemann":[0.49,0.24,0.34],"person.richard-dedekind":[0.5,0.17,0.12],"person.ludwig-sylow":[0.5,0.24,0.32],"person.rudolf-lipschitz":[0.51,0.28,0.26],"person.camille-jordan":[0.5,0.28,0.3],"person.ernst-schroder":[0.5,0.3,0.1],"person.sophus-lie":[0.48,0.17,0.13],"person.otto-stolz":[0.47,0.22,0.28],"person.georg-cantor":[0.48,0.28,0.2],"person.georg-frobenius":[0.5,0.27,0.24],"person.heinrich-maschke":[0.73,0.45,0.07],"person.arthur-schonflies":[0.52,0.32,0.3],"person.henri-poincare":[0.47,0.26,0.32],"person.andrey-markov-senior":[0.5,0.3,0.25],"person.giuseppe-peano":[0.25,0.36,0.28],"person.johan-ludwig-jensen":[0.5,0.34,0.3],"person.adolf-hurwitz":[0.48,0.34,0.4],"person.david-hilbert":[0.46,0.4,0.36],"person.hermann-minkowski":[0.49,0.32,0.26],"person.dmitri-egorov":[0.5,0.32,0.42],"person.elie-cartan":[0.21,0.28,0.17],"person.emile-borel":[0.5,0.28,0.34],"person.constantin-caratheodory":[0.5,0.3,0.28],"person.rene-baire":[0.4,0.42,0.46],"person.issai-schur":[0.52,0.37,0.5],"person.ernst-fischer":[0.5,0.26,0.26],"person.erhard-schmidt":[0.52,0.24,0.28],"person.guido-fubini":[0.48,0.38,0.5],"person.frigyes-riesz":[0.17,0.3,0.09],"person.sergei-bernstein":[0.47,0.28,0.36],"person.luitzen-egbertus-jan-brouwer":[0.71,0.14,0.24],"person.emmy-noether":[0.52,0.16,0.17],"person.waclaw-sierpinski":[0.46,0.33,0.42],"person.leonida-tonelli":[0.5,0.28,0.34],"person.michel-plancherel":[0.46,0.3,0.36],"person.johann-radon":[0.5,0.28,0.24],"person.leopold-vietoris":[0.5,0.34,0.38],"person.stefan-banach":[0.5,0.38,0.52],"person.eduard-cech":[0.44,0.33,0.36],"person.rado-tibor":[0.54,0.17,0.17],"person.pavel-urysohn":[0.42,0.32,0.36],"person.emil-artin":[0.53,0.37,0.2],"person.wolfgang-krull":[0.56,0.1,0.11],"person.werner-heisenberg":[0.5,0.3,0.34],"person.marshall-harvey-stone":[0.5,0.42,0.62],"person.andrei-kolmogorov":[0.4,0.22,0.24],"person.henri-cartan":[0.52,0.29,0.17],"person.andrei-tikhonov":[0.5,0.37,0.38],"person.jean-leray":[0.5,0.12,0.12],"person.egbert-van-kampen":[0.46,0.36,0.5],"person.lev-pontryagin":[0.3,0.27,0.2],"person.nathan-jacobson":[0.52,0.26,0.3],"person.shiing-shen-chern":[0.5,0.36,0.5],"person.herman-goldstine":[0.58,0.35,0.45],"person.laurent-schwartz":[0.62,0.38,0.55],"person.andrew-mattei-gleason":[0.5,0.2,0.22],"person.peter-d-lax":[0.44,0.28,0.32],"person.alexander-grothendieck":[0.6,0.24,0.26],"person.barry-mitchell":[0.48,0.42,0.48],"person.peter-freyd":[0.44,0.22,0.18],"person.pierre-deligne":[0.84,0.3,0.22],"person.peter-scholze":[0.5,0.45,0.55],"person.dustin-clausen":[0.63,0.33,0.24],"person.max-august-zorn":[0.5,0.365,0.488],"person.felix-bernstein":[0.6,0.288,0.167],"person.william-burnside":[0.53,0.285,0.224],"person.william-henry-young":[0.48,0.35,0.29]};
  /* 每张肖像里这个人的头部安全框 [左,上,右,下]：从头顶（含发、帽）到下巴（含胡须），逐张对着原图量的 */
  var FACES = {"person.tullio-levi-civita":[0.178,0.035,0.744,0.57],"person.euclid":[0.239,0.19,0.701,0.571],"person.archimedes":[0.623,0.141,0.899,0.457],"person.isaac-newton":[0.348,0.048,0.71,0.422],"person.gottfried-wilhelm-leibniz":[0.362,0.071,0.696,0.424],"person.guillaume-de-l-hopital":[0.348,0.153,0.667,0.448],"person.brook-taylor":[0.333,0.072,0.681,0.455],"person.leonhard-euler":[0.246,0.045,0.667,0.573],"person.joseph-louis-lagrange":[0.333,0.079,0.739,0.449],"person.pierre-simon-laplace":[0.333,0.056,0.667,0.469],"person.paolo-ruffini":[0.368,0.255,0.581,0.429],"person.joseph-fourier":[0.304,0.052,0.681,0.437],"person.carl-friedrich-gauss":[0.254,0.023,0.688,0.489],"person.bernard-bolzano":[0.304,0.052,0.652,0.347],"person.simeon-denis-poisson":[0.333,0.029,0.667,0.391],"person.augustin-louis-cauchy":[0.29,0.057,0.71,0.561],"person.niels-henrik-abel":[0.203,0.018,0.667,0.512],"person.peter-gustav-lejeune-dirichlet":[0.275,0.033,0.623,0.431],"person.ernst-eduard-kummer":[0.174,0.054,0.812,0.667],"person.evariste-galois":[0.217,0.017,0.783,0.629],"person.karl-weierstrass":[0.353,0.147,0.603,0.375],"person.eduard-heine":[0.324,0.158,0.676,0.576],"person.pafnuty-chebyshev":[0.258,0.092,0.742,0.641],"person.gotthold-eisenstein":[0.304,0.017,0.71,0.354],"person.bernhard-riemann":[0.29,0.007,0.696,0.543],"person.richard-dedekind":[0.375,0.071,0.625,0.293],"person.ludwig-sylow":[0.269,0.038,0.739,0.533],"person.rudolf-lipschitz":[0.227,0.092,0.712,0.489],"person.camille-jordan":[0.286,0.092,0.698,0.533],"person.ernst-schroder":[0.406,0.223,0.632,0.435],"person.sophus-lie":[0.357,0.071,0.607,0.25],"person.otto-stolz":[0.256,0.038,0.684,0.478],"person.georg-cantor":[0.313,0.147,0.643,0.467],"person.georg-frobenius":[0.298,0.136,0.702,0.533],"person.heinrich-maschke":[0.667,0.397,0.815,0.527],"person.arthur-schonflies":[0.303,0.125,0.721,0.533],"person.henri-poincare":[0.275,0.073,0.681,0.52],"person.andrey-markov-senior":[0.31,0.136,0.698,0.554],"person.giuseppe-peano":[0.109,0.081,0.377,0.568],"person.johan-ludwig-jensen":[0.246,0.087,0.783,0.532],"person.adolf-hurwitz":[0.163,0.038,0.797,0.641],"person.david-hilbert":[0.103,0.011,0.868,0.663],"person.hermann-minkowski":[0.304,0.065,0.667,0.504],"person.dmitri-egorov":[0.217,0.06,0.768,0.565],"person.elie-cartan":[0.13,0.143,0.304,0.41],"person.emile-borel":[0.263,0.06,0.686,0.489],"person.constantin-caratheodory":[0.29,0.114,0.71,0.5],"person.rene-baire":[0.104,0.136,0.687,0.717],"person.issai-schur":[0.142,0.005,0.85,0.739],"person.ernst-fischer":[0.295,0.06,0.729,0.467],"person.erhard-schmidt":[0.305,0.016,0.763,0.413],"person.guido-fubini":[0.131,0.038,0.832,0.761],"person.frigyes-riesz":[0.109,0.21,0.225,0.378],"person.sergei-bernstein":[0.197,0.016,0.833,0.554],"person.luitzen-egbertus-jan-brouwer":[0.565,0.006,0.841,0.294],"person.emmy-noether":[0.348,0.027,0.652,0.293],"person.waclaw-sierpinski":[0.211,0.027,0.737,0.641],"person.leonida-tonelli":[0.275,0.049,0.733,0.5],"person.michel-plancherel":[0.173,0.061,0.716,0.609],"person.johann-radon":[0.29,0.114,0.855,0.533],"person.leopold-vietoris":[0.319,0.053,0.71,0.926],"person.stefan-banach":[0.135,0.016,0.962,0.848],"person.eduard-cech":[0.203,0.114,0.766,0.609],"person.rado-tibor":[0.406,0.038,0.667,0.319],"person.pavel-urysohn":[0.182,0.071,0.712,0.609],"person.emil-artin":[0.385,0.234,0.692,0.533],"person.wolfgang-krull":[0.464,0.005,0.656,0.174],"person.werner-heisenberg":[0.29,0.016,0.725,0.533],"person.marshall-harvey-stone":[0.1,0.016,0.95,0.885],"person.andrei-kolmogorov":[0.252,0.114,0.614,0.424],"person.henri-cartan":[0.374,0.147,0.65,0.413],"person.andrei-tikhonov":[0.26,0.136,0.748,0.63],"person.jean-leray":[0.453,0.082,0.656,0.25],"person.egbert-van-kampen":[0.145,0.079,0.696,0.8],"person.lev-pontryagin":[0.168,0.136,0.458,0.413],"person.nathan-jacobson":[0.333,0.095,0.768,0.544],"person.shiing-shen-chern":[0.232,0.03,0.841,0.663],"person.herman-goldstine":[0.275,0.017,0.855,0.636],"person.laurent-schwartz":[0.261,0.042,0.986,0.731],"person.andrew-mattei-gleason":[0.391,0.028,0.623,0.396],"person.peter-d-lax":[0.213,0.082,0.754,0.5],"person.alexander-grothendieck":[0.362,0.054,0.739,0.452],"person.barry-mitchell":[0.217,0.064,0.87,0.751],"person.peter-freyd":[0.304,0.114,0.565,0.348],"person.pierre-deligne":[0.594,0.105,0.942,0.59],"person.peter-scholze":[0.188,0.076,0.797,0.792],"person.dustin-clausen":[0.507,0.12,0.783,0.62],"person.max-august-zorn":[0.1,0.02,0.9,0.67],"person.felix-bernstein":[0.445,0.17,0.755,0.392],"person.william-burnside":[0.35,0.12,0.705,0.43],"person.william-henry-young":[0.285,0.15,0.675,0.54]};
  /* 可用画面 [左,上,右,下]：卡纸白边不进画；合照只取本人这一侧，免得名字落在旁人身上 */
  var PLATES = {"person.paolo-ruffini":[0.178,0.2,0.795,0.72],"person.georg-cantor":[0.085,0.045,0.893,0.83],"person.richard-dedekind":[0.03,0.02,0.97,0.97],"person.sophus-lie":[0.05,0.03,0.95,0.9],"person.ernst-schroder":[0.26,0.205,0.74,0.7],"person.karl-weierstrass":[0.04,0.045,0.95,0.82],"person.heinrich-maschke":[0.61,0.29,0.88,0.83],"person.elie-cartan":[0.025,0.05,0.6,0.95],"person.giuseppe-peano":[0,0,0.46,1],"person.frigyes-riesz":[0.03,0.12,0.245,0.44],"person.lev-pontryagin":[0,0,0.5,1],"person.leopold-vietoris":[0.27,0,0.75,1],"person.luitzen-egbertus-jan-brouwer":[0.53,0,1,1],"person.henri-lebesgue":[0.04,0.04,0.96,1],"person.cesare-arzela":[0.14,0.055,0.85,0.85],"person.kurt-hensel":[0,0,1,0.875],"person.felix-hausdorff":[0.13,0.045,0.88,0.88],"person.ernst-steinitz":[0.01,0.01,0.99,0.825],"person.felix-bernstein":[0,0,1,0.74],"person.william-henry-young":[0,0.03,1,1]};
  var EASE = 'cubic-bezier(.22,.8,.2,1)', KEY = 'mg.people.flight', LAST = 'mg.people.last';
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var still = function () { return !!(g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches); };

  /** 给一块 W×H 的区域取景：头部约占高度的 head、落在高度的 up 处；原图不够大就取得宽一些，不硬放大。返回原图上的比例 */
  function crop(id, w, h, W, H, head, up) {
    var f = FOCUS[id] || [0.5, 0.35, 0.3], a = W / H;
    var ch = f[2] / (head || 0.4), cw = ch * h * a / w;
    var z = Math.max(1, W / 2.6 / (cw * w)); ch *= z; cw *= z;
    var k = Math.min(1, 1 / cw, 1 / ch); ch *= k; cw *= k;
    return { x: clamp(f[0] - cw / 2, 0, 1 - cw), y: clamp(f[1] - ch * (up || 0.42), 0, 1 - ch), w: cw, h: ch };
  }
  /** 取景写成图片的样式：容器只露出这一块 */
  function fill(img, c) {
    var s = img.style; s.position = 'absolute'; s.maxWidth = 'none';
    s.width = 100 / c.w + '%'; s.height = 100 / c.h + '%'; s.left = -c.x / c.w * 100 + '%'; s.top = -c.y / c.h * 100 + '%';
  }
  /** 区域（视口坐标）+ 取景 → 整张原图此刻所在的矩形与四边裁掉的比例 */
  function pose(r, c) {
    if (!c) return { x: r.left, y: r.top, w: r.width, h: r.height, clip: [0, 0, 0, 0] };
    var w = r.width / c.w, h = r.height / c.h;
    return { x: r.left - c.x * w, y: r.top - c.y * h, w: w, h: h, clip: [c.y, 1 - c.x - c.w, 1 - c.y - c.h, c.x].map(function (v) { return Math.max(0, v); }),
      quad: c.quad && c.quad.map(function (q) { return [c.x + q[0] * c.w, c.y + q[1] * c.h]; }) };
  }
  /* ------------------------------------------------ 射线分开的几格
     分界线像极坐标的射线：从左下同一个极点散开，第一条陡、第二条平。第一位在左上，其余依次在射线之间靠右。
     坐标以栏的左上为原点；画面再往左多铺 BLEED。rows：{h 单人时的高, id,w,h0 原图, capW,capH 名字占的大小}。 */
  var BLEED = 0.36, RAYS = { 2: [0.52], 3: [0.7, 0.13] };
  /** 人像多大：头只占一小半，露出颈肩与背景；原图本来就是大头照的，给到整张原图为止 */
  function size(r, W, head, most) {
    var f = FACES[r.id], p = PLATES[r.id] || [0, 0, 1, 1], fw = (f[2] - f[0]) * r.w, fh = (f[3] - f[1]) * r.h0;
    var s = Math.min(Math.max(head / fh, Math.min(0.85 * W / ((p[2] - p[0]) * r.w), most / fh)), 0.6 * W / fw);
    return { f: f, p: p, s: s, w: fw * s, h: fh * s, above: (f[1] - p[1]) * r.h0 * s, below: (p[3] - f[3]) * r.h0 * s, right: (p[2] - (f[0] + f[2]) / 2) * r.w * s };
  }
  /** 头放在画面坐标 (l, t)：换算成取景，并记下原图铺到哪里为止（edge：左、上、下、右） */
  function put(r, z, IW, H, l, t) {
    var w = r.w * z.s, h = r.h0 * z.s, x0 = l - z.f[0] * w, y0 = t - z.f[1] * h;
    var L = Math.max(0, x0 + z.p[0] * w);
    return { x: -x0 / w, y: -y0 / h, w: IW / w, h: H / h, full: Math.max(Math.min(l, IW * 0.46), L + Math.min(28, (l - L) * 0.9)), head: [l, t, l + z.w, t + z.h],
      edge: [L, Math.max(0, y0 + z.p[1] * h), Math.min(H, y0 + z.p[3] * h), Math.min(IW, x0 + z.p[2] * w)] };
  }
  function slabs(W, rows) {
    var n = rows.length, bl = W * BLEED, IW = W + bl, T = RAYS[n] && RAYS[n].map(function (t) { return Math.min(t, 150 / W); }), ray = [], out = [], z, c;
    if (n === 1) {
      var r0 = rows[0], H0 = r0.h; if (!r0.id) H0 = Math.max(H0, r0.capH + 20); if (!r0.id) return { rows: [{ H: H0, up: 0, capB: 14, capTop: H0 - 14 - r0.capH }] };
      z = size(r0, W, H0 * 0.31, H0 * 0.46);
      c = clamp(IW - z.right, IW * 0.58, IW * 0.7);                                                 // 右边尽量铺满
      H0 = clamp(z.above, 3, r0.h * 0.13) + z.h + r0.capH + clamp(z.below - 3, 8, Math.max(8, r0.h - clamp(z.above, 3, r0.h * 0.13) - z.h - r0.capH));                // 原图到不了底：名字跟上去，不留空洞
      return { rows: [{ H: H0, up: 0, capB: 5, capTop: H0 - 5 - r0.capH, crop: put(r0, z, IW, H0, clamp(c - z.w / 2, IW * 0.3, IW - z.w - 3), clamp(z.above, 3, r0.h * 0.13)) }] };
    }
    var head = clamp(W * 0.42, 54, 96) * (n > 2 ? 0.9 : 1);
    var at = function (i, x) { return ray[i][0] - ray[i][1] * x; };                                   // 第 i 条射线在 x 处的高低
    var put1 = rows.map(function (r, i) {
      var first = !i, last = i === n - 1, o = { r: r, l: 0 }, under = function (x) { return first ? 0 : at(i - 1, x) + 1.5; };
      o.capL = first ? 4 : W - 15 - r.capW; o.capTop = first ? 12 : under(o.capL) + 7;
      if (r.id) {
        z = o.z = size(r, W, head, head * 1.25);
        o.l = clamp(W * (first ? 0.4 : last && n > 2 ? 0.6 : 0.7) - z.w / 2, 3, W - z.w - 5);
        o.t = first ? clamp(z.above, 4, head * 0.3) : under(o.l) + 7;
        o.capTop = Math.max(o.capTop, o.t + z.h + Math.min(head * 0.4, Math.max(4, z.below - 8)));                                        // 下巴到名字之间留出颈肩
      }
      if (last) o.end = o.capTop + r.capH + 8;
      else ray.push([Math.max(o.capTop + r.capH + 4 + T[i] * (o.capL + r.capW + 2), first ? T[0] * W + 14 : ray[i - 1][0] + (T[i - 1] - T[i]) * bl + 10), T[i]]);
      return o;
    });
    put1.forEach(function (o, i) {
      var last = i === n - 1, top = i ? at(i - 1, W) : 0, H = (last ? o.end : at(i, -bl)) - top, q = { H: H, capTop: o.capTop - top, capL: i ? null : o.capL };
      q.up = i ? out[i - 1].top + out[i - 1].H - top : 0; q.top = top; q.capB = H - q.capTop - o.r.capH;
      q.poly = [[-bl, i ? at(i - 1, -bl) + 1.5 - top : 0], [W, i ? 1.5 : 0], [W, last ? H : at(i, W) - top], [-bl, H]];
      if (i) { q.angle = -Math.atan(T[i - 1]); q.y = at(i - 1, 0) - top; }                            // 上沿那条射线
      q.tilt = last ? 0 : -Math.atan(T[i]);
      if (o.z) { q.crop = put(o.r, o.z, IW, H, o.l + bl, o.t - top); q.crop.quad = q.poly.map(function (v) { return [(v[0] + bl) / IW, v[1] / H]; }); }
      out.push(q);
    });
    return { rows: out };
  }
  /** 视口正中的画：两页共用。小图不放得过大 */
  function seat(w, h, vw, vh) {
    var k = Math.min(Math.min(vh * 0.5, 460) / h, Math.min(vw * 0.62, 430) / w, Math.max(2.4, 130 / w));
    return { x: vw / 2 - w * k / 2, y: vh * 0.46 - h * k / 2, w: w * k, h: h * k, clip: [0, 0, 0, 0] };
  }
  var edge = function (w, h) { return clamp(h * 0.045, 7, 17); };
  var mount = function (h) { return h * 0.03; };                    // 画心与框之间的衬边，与画廊的挂法同一个比例
  /* 露出的轮廓一律写成四个点：斜切的一格飞到整幅画，中途就是平顺地变正 */
  var shape = function (p) {
    var c = p.clip, q = p.quad || [[c[3], c[0]], [1 - c[1], c[0]], [1 - c[1], 1 - c[2]], [c[3], 1 - c[2]]];
    return 'polygon(' + q.map(function (v) { return (v[0] * 100).toFixed(3) + '% ' + (v[1] * 100).toFixed(3) + '%'; }).join(',') + ')';
  };
  var move = function (p, b) { return 'translate(' + (p.x - b.x).toFixed(2) + 'px,' + (p.y - b.y).toFixed(2) + 'px) scale(' + (p.w / b.w).toFixed(5) + ')'; };

  /** 飞着的那幅画。place 摆好；fly 从现在的位置飞去别处，返回动画表（由调用者统一管时间） */
  function flyer(doc, src) {
    var el = doc.createElement('div'), img = doc.createElement('img');
    el.className = 'pf-fly'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="pf-frame"></div><div class="pf-pic"></div>';
    img.decoding = 'sync'; img.alt = ''; img.src = src; el.lastChild.appendChild(img);
    doc.body.appendChild(el);
    var at = null, me = { el: el, frame: el.firstChild, pic: el.lastChild,
      place: function (p, framed) {
        var s = el.style; s.left = p.x + 'px'; s.top = p.y + 'px'; s.width = p.w + 'px'; s.height = p.h + 'px';
        el.style.setProperty('--t', edge(p.w, p.h).toFixed(1) + 'px'); el.style.setProperty('--m', mount(p.h).toFixed(1) + 'px');
        me.pic.style.clipPath = shape(p); me.frame.style.opacity = framed ? 1 : 0; at = p; return me;
      },
      /* 以较大的一头为底，放大时不糊 */
      fly: function (run, from, to, o) {
        var b = to.w > from.w ? to : from; me.place(b, o.frame[1]);
        run(el, [{ transform: move(from, b) }, { transform: move(to, b) }], { duration: o.ms, delay: o.delay || 0, easing: o.easing || EASE });
        run(me.pic, [{ clipPath: shape(from) }, { clipPath: shape(to) }], { duration: o.ms, delay: o.delay || 0, easing: o.easing || EASE });
        if (o.frame[0] !== o.frame[1]) run(me.frame, [{ opacity: o.frame[0] }, { opacity: o.frame[1] }], { duration: o.ms * 0.55, delay: (o.delay || 0) + o.ms * (o.frame[1] ? 0.4 : 0.12), easing: 'ease' });
        at = to;
      },
      get at() { return at; }, remove: function () { el.remove(); } };
    return me;
  }

  /** 夜色：从画框向外漫开，边缘是软的。只动 transform 与 opacity */
  function night(doc, x, y, vw, vh) {
    var r = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)) / 0.66, el = doc.createElement('div');
    el.className = 'pf-night'; el.setAttribute('aria-hidden', 'true');
    el.style.cssText = 'left:' + (x - r) + 'px;top:' + (y - r) + 'px;width:' + 2 * r + 'px;height:' + 2 * r + 'px';
    doc.body.appendChild(el); return el;
  }
  function halo(doc, p) {
    var el = doc.createElement('div'); el.className = 'pf-halo'; el.setAttribute('aria-hidden', 'true');
    var w = p.w * 2.9, h = p.h * 2.5; el.style.cssText = 'left:' + (p.x + p.w / 2 - w / 2) + 'px;top:' + (p.y + p.h / 2 - h / 2) + 'px;width:' + w + 'px;height:' + h + 'px';
    doc.body.appendChild(el); return el;
  }
  /** 沿画框四边放出的星光。一次性：放完自己停、自己走 */
  function burst(doc, p, ms) {
    var vw = g.innerWidth, vh = g.innerHeight, cv = doc.createElement('canvas'), c = cv.getContext('2d');
    if (!c) return null;
    var d = Math.min(1.5, g.devicePixelRatio || 1), small = vw < 700, n = small ? 56 : 110, i, S = [], cx = p.x + p.w / 2, cy = p.y + p.h / 2;
    cv.className = 'pf-burst'; cv.setAttribute('aria-hidden', 'true'); cv.width = vw * d; cv.height = vh * d; doc.body.appendChild(cv); c.scale(d, d);
    var dot = doc.createElement('canvas'), q = dot.getContext('2d'); dot.width = dot.height = 48;
    var gr = q.createRadialGradient(24, 24, 0, 24, 24, 24); gr.addColorStop(0, '#fff'); gr.addColorStop(0.12, 'rgba(232,238,255,.95)'); gr.addColorStop(0.34, 'rgba(159,180,255,.28)'); gr.addColorStop(1, 'rgba(159,180,255,0)');
    q.fillStyle = gr; q.fillRect(0, 0, 48, 48);
    var spark = g.MG && g.MG.starlight && g.MG.starlight.spark ? g.MG.starlight.spark({ dark: true }) : null;
    for (i = 0; i < n; i++) {
      var u = (i + Math.random()) / n * 2 * (p.w + p.h), x, y;
      if (u < p.w) { x = u; y = 0; } else if (u < p.w + p.h) { x = p.w; y = u - p.w; } else if (u < 2 * p.w + p.h) { x = 2 * p.w + p.h - u; y = p.h; } else { x = 0; y = 2 * (p.w + p.h) - u; }
      x += p.x; y += p.y; var a = Math.atan2(y - cy, x - cx) + (Math.random() - 0.5) * 0.7, k = Math.random();
      S.push({ x: x, y: y, dx: Math.cos(a), dy: Math.sin(a), far: (0.1 + 0.5 * k * k) * Math.max(vw, vh), t: Math.random() * 0.34, r: 2.4 + 7 * Math.pow(Math.random(), 3), s: spark && Math.random() < 0.13 });
    }
    var t0 = 0, dead = false; c.globalCompositeOperation = 'lighter';
    function tick(now) {
      if (dead) return; if (!t0) t0 = now; var t = (now - t0) / ms;
      c.clearRect(0, 0, vw, vh);
      if (t >= 1) { cv.remove(); return; }
      S.forEach(function (z) {
        var v = (t - z.t) / (1 - z.t); if (v <= 0) return;
        var e = 1 - Math.pow(1 - v, 2.6), al = Math.min(1, v * 7) * Math.pow(1 - v, 1.35), r = z.s ? z.r * 2.4 : z.r;
        c.globalAlpha = al; c.drawImage(z.s ? spark : dot, z.x + z.dx * z.far * e - r, z.y + z.dy * z.far * e - r, 2 * r, 2 * r);
      });
      g.requestAnimationFrame(tick);
    }
    g.requestAnimationFrame(tick);
    return { remove: function () { dead = true; cv.remove(); } };
  }

  var store = { put: function (k, v) { try { g.sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 隐私模式 */ } },
    get: function (k) { try { return JSON.parse(g.sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } },
    drop: function (k) { try { g.sessionStorage.removeItem(k); } catch (e) { /* 同上 */ } } };

  g.MGArt = { crop: crop, fill: fill, pose: pose, seat: seat, edge: edge, flyer: flyer, night: night, halo: halo, burst: burst, still: still, clamp: clamp, store: store, EASE: EASE, KEY: KEY, LAST: LAST, focus: FOCUS, faces: FACES, plates: PLATES, slabs: slabs, BLEED: BLEED };
})(typeof window !== 'undefined' ? window : globalThis);
