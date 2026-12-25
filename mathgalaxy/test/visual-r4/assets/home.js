/* ==========================================================================
   首页：开屏 · 真实星空 · 进出星图的光环。经典脚本，零依赖，只在首页加载。
   --------------------------------------------------------------------------
   ① 星空：assets/stars.json 是这次构建的真实布局（世界坐标 + 推出 / 等价边），顺序与
      mathgalaxy/find.json 相同。底图画一次；闪烁是另外两张画布的透明度动画（合成器）。
      指到（手机：第一下点到）一颗星：光粒聚到它身上、迸出星芒，它真实的邻边从星上长开，
      光沿证明的方向流，再牵出一张小卡。电脑点一下、手机再点一下（或点卡上的按钮）才进去。
      标题往下滚会散成星点，星点落到介绍那一段连成 Logo（drift）；再往下是同一片天的白天（day）。
   ② 星图在后台预热：同源 iframe 里跑的就是 /mathgalaxy/ 那一页本身，镜头先摆成首页这片
      天空的样子。点星星时光环从那颗星长开，圈里露出的是真的星图。
      两边共用**同一个**世界 → 屏幕变换（seen()）：点下去的一刻、圈里、铺满的第一帧、铺满之后，
      那颗星的屏幕位置和整张图的缩放都不变；镜头只在用户下一次操作时才动。
   ③ 地址：进去时 pushState 成 /mathgalaxy/#…，刷新、收藏、分享、前进后退都是真的。
      「回首页」是新的一步（光环收到正中，接开屏那段）；浏览器后退只是倒着放一遍，滚动不动。
   ④ 省流量 / 内存小 / file:// / 任何一步失败：退回普通链接，什么都不缺。
   ========================================================================== */
(function () {
  'use strict';
  var win = window, doc = document, root = doc.documentElement, body = doc.body;
  var hero = doc.querySelector('.hero');
  if (!hero || !hero.animate) { root.classList.remove('opening'); return; }
  var http = /^https?:$/.test(location.protocol);
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = matchMedia('(hover: none)').matches;
  var HOME = location.href.split('#')[0], MAP = new URL('mathgalaxy/', HOME).href, MAP_PATH = new URL(MAP).pathname;
  var EASE = 'cubic-bezier(.45,.05,.25,1)', OUT = 'cubic-bezier(.2,.7,.2,1)', RING = 440;
  var isEn = function () { return root.getAttribute('data-lang') === 'en'; };
  var T = function (zh, en) { return isEn() ? en : zh; };
  function el(tag, cls, par) { var x = doc.createElement(tag); if (cls) x.className = cls; if (par) par.appendChild(x); return x; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function reach(x, y) { var w = innerWidth, h = innerHeight; return Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y))) + 4; }

  /* ================================================= ① 真实星空 */
  var sky = el('div'); sky.id = 'sky'; sky.setAttribute('aria-hidden', 'true');
  var layers = [el('canvas', 's0', sky), el('canvas', 's1', sky), el('canvas', 's2', sky), el('canvas', 'hot', sky), el('canvas', 'fxs', sky)];
  var halos = [el('i', 'halo', sky), el('i', 'halo', sky)], halo = 0;
  /* 两个零尺寸的记号，本来在 (0,0) 和 (1000,1000)：量它们就知道天空此刻被滚动挪了多少、放大了多少 */
  var pins = [el('i', 'pin', sky), el('i', 'pin far', sky)];
  body.insertBefore(sky, body.firstChild);
  root.classList.add('first');
  var P = null, E = null, box = null, find = null, near = null, cam = { k: 1, tx: 0, ty: 0 }, W = 0, H = 0, D = 1, stale = false;
  var tone = [], grid = null, CELL = 44;

  /** 首页构图：星空铺满整屏，标题压在上面。w 是视口宽，h 是地址栏收起时的视口高（地址栏伸缩不改构图）。
      缩放不低于星图「看得见单颗星」的那一档（1.72 倍全景基准，见 renderer.lodK0）：
      进去以后圈里的星就是手指下面的这些星，不会换成没有星点的全景。 */
  function pose(w, h) {
    var bw = box[2] - box[0], bh = box[3] - box[1], mx = (box[0] + box[2]) / 2, my = (box[1] + box[3]) / 2;
    var wide = w > 820, dots = 1.72 * Math.min(1018 / bw, 557 / bh);
    var k = Math.max(dots, wide ? Math.max(h * 1.12 / bh, w * 0.84 / bw) : Math.max(w * 1.5 / bw, h * 1.02 / bh));
    var cx = wide ? w * 0.57 : w * 0.5, cy = h * 0.5;
    return { k: k, tx: cx - k * mx, ty: cy - k * my };
  }
  /** 滚动时整片天空会轻轻上移、放大；点击与镜头都按「此刻看到的样子」算 */
  function seen() {
    var a = pins[0].getBoundingClientRect(), b = pins[1].getBoundingClientRect(), f = (b.left - a.left) / 1000 || 1;
    return { f: f, x: a.left, y: a.top, k: cam.k * f, tx: cam.tx * f + a.left, ty: cam.ty * f + a.top };
  }
  function glow(color, size) {
    var c = doc.createElement('canvas'), g; c.width = c.height = size; g = c.getContext('2d');
    var m = size / 2, gr = g.createRadialGradient(m, m, 0, m, m, m);
    gr.addColorStop(0, '#fff'); gr.addColorStop(0.16, color); gr.addColorStop(0.3, color + '66'); gr.addColorStop(1, color + '00');
    g.fillStyle = gr; g.fillRect(0, 0, size, size); return c;
  }
  function lift(hex) {                                  // 星系色往亮里提：夜空里颜色要靠亮度才看得见
    var n = parseInt(hex.slice(1), 16), f = function (v) { return Math.round(v + (255 - v) * 0.34).toString(16).padStart(2, '0'); };
    return '#' + f(n >> 16) + f(n >> 8 & 255) + f(n & 255);
  }
  function draw() {
    if (!P) return;
    /* 画布的 CSS 尺寸写死成画的时候的像素数：地址栏一伸一缩、滚动条一来一去，画面都不会被拉伸，
       「看到的星」与「算出来的星」才一直是同一颗 */
    W = innerWidth; H = sky.offsetHeight || innerHeight; D = Math.min(2, win.devicePixelRatio || 1); stale = false;
    var vw = root.clientWidth; cam = pose(W, H);
    layers.forEach(function (c) { c.width = Math.round(W * D); c.height = Math.round(H * D); c.style.width = W + 'px'; c.style.height = H + 'px'; });
    grid = new Map(); quench();
    var g = layers[0].getContext('2d'), a = layers[1].getContext('2d'), b = layers[2].getContext('2d'), i, n = P.length / 2;
    g.scale(D, D); a.scale(D, D); b.scale(D, D);
    clouds(g, W, H, X, Y, false);
    g.strokeStyle = 'rgba(201,212,255,.085)'; g.lineWidth = 0.6; g.beginPath();
    for (i = 0; i < E.length; i += 2) { g.moveTo(X(E[i]), Y(E[i])); g.lineTo(X(E[i + 1]), Y(E[i + 1])); }
    g.stroke();
    var spark = win.MG && MG.starlight ? MG.starlight.spark({ dark: true }) : null;
    for (i = 0; i < n; i++) {
      var x = X(i), y = Y(i);
      if (x < -12 || y < -12 || x > W + 12 || y > H + 12) continue;
      var key = (x / CELL | 0) + ',' + (y / CELL | 0), cell = grid.get(key);
      if (cell) cell.push(i); else grid.set(key, [i]);
      var big = big_(i), s = (big ? 8.5 : 5.6) * (vw > 820 ? 1 : 0.92);
      g.globalAlpha = big ? 0.78 : 0.56;
      g.drawImage(tone[find ? find.n[i][4] : 0] || tone[0], x - s, y - s, s * 2, s * 2);
      var h = (i * 2654435761 >>> 0) % 23;              // 固定的伪随机：每次打开闪的是同一批
      if (spark && (h === 3 || h === 11)) { var q = big ? 9 : 6, t = h === 3 ? a : b; t.drawImage(spark, x - q, y - q, q * 2, q * 2); }
    }
    g.globalAlpha = 1;
  }
  /** 星云：每颗星给自己所在的地方染一点星系色，叠起来就是图里那几团云的位置与颜色 */
  function clouds(g, w, h, px, py, day) {
    if (!find) return;
    var q = 0.125, c = doc.createElement('canvas'), u = c.getContext('2d'), n = P.length / 2, r = (w > 820 ? 92 : 62) * q, tint = find.r.map(function (v) { return puff(v[3]); });
    c.width = Math.ceil(w * q); c.height = Math.ceil(h * q);
    u.globalAlpha = day ? 0.05 : 0.04;
    for (var i = 0; i < n; i++) { var x = px(i) * q, y = py(i) * q; if (x > -r && y > -r && x < c.width + r && y < c.height + r) u.drawImage(tint[find.n[i][4]], x - r, y - r, r * 2, r * 2); }
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.globalAlpha = day ? 0.5 : 0.44; g.drawImage(c, 0, 0, w, h); g.globalAlpha = 1;
  }
  function puff(hex) {
    var c = doc.createElement('canvas'), g; c.width = c.height = 32; g = c.getContext('2d');
    var gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, hex); gr.addColorStop(0.5, hex + '55'); gr.addColorStop(1, hex + '00'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); return c;
  }
  /** 地平线底下的白天：同一份布局、同一个机位，换成星图白天的颜色。滚到附近才画 */
  var dayEl = doc.querySelector('.page .day'), dayFor = '';
  function drawDay() {
    if (!dayEl || !P || !find) return;
    var dark = root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches), key = W + ',' + H + ',' + dark, q = Math.min(1.5, D), g, i;
    if (key === dayFor) return; dayFor = key;
    dayEl.width = Math.round(W * q); dayEl.height = Math.round(H * q); dayEl.style.width = W + 'px'; dayEl.style.height = H + 'px';
    g = dayEl.getContext('2d'); g.scale(q, q); g.fillStyle = getComputedStyle(body).getPropertyValue('--day') || '#f3f5fd'; g.fillRect(0, 0, W, H);
    clouds(g, W, H, X, Y, !dark);
    g.strokeStyle = dark ? 'rgba(201,212,255,.1)' : 'rgba(40,56,120,.10)'; g.lineWidth = 0.6; g.beginPath();
    for (i = 0; i < E.length; i += 2) { g.moveTo(X(E[i]), Y(E[i])); g.lineTo(X(E[i + 1]), Y(E[i + 1])); } g.stroke();
    g.globalAlpha = dark ? 0.5 : 0.62;
    for (i = 0; i < P.length / 2; i++) { g.fillStyle = find.r[find.n[i][4]][3]; g.beginPath(); g.arc(X(i), Y(i), big_(i) ? 2.3 : 1.5, 0, 6.3); g.fill(); }
    g.globalAlpha = 1;
  }
  function X(i) { return P[i * 2] * cam.k + cam.tx; }
  function Y(i) { return P[i * 2 + 1] * cam.k + cam.ty; }
  function big_(i) { var t = find && find.n[i][3]; return t === 'theorem' || t === 'axiom'; }

  function pick(cx, cy, reachPx) {
    if (!grid) return -1;
    var s = seen(), x = (cx - s.x) / s.f, y = (cy - s.y) / s.f, best = -1, bd = reachPx, gx = x / CELL | 0, gy = y / CELL | 0;
    for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) {
      var c = grid.get((gx + a) + ',' + (gy + b)); if (!c) continue;
      for (var j = 0; j < c.length; j++) { var d = Math.hypot(X(c[j]) - x, Y(c[j]) - y); if (d < bd) { bd = d; best = c[j]; } }
    }
    return best;
  }
  function neighbours(i) {
    if (!near) { near = new Map(); for (var e = 0; e < E.length; e += 2) { (near.get(E[e]) || near.set(E[e], []).get(E[e])).push(E[e + 1]); (near.get(E[e + 1]) || near.set(E[e + 1], []).get(E[e + 1])).push(E[e]); } }
    return near.get(i) || [];
  }
  function wipe(c) { var g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(D, 0, 0, D, 0, 0); return g; }

  /* ------------------------------------------------------------ 点亮一颗星
     光粒先聚过来 → 星芒 → 邻边从星上长开 → 光沿证明的方向流；同时一缕光牵出小卡。
     线的走法直接问后台那张星图要（hostGeo，与进去以后画的逐点相同）；它还没跑起来时先用直线。 */
  var lit = -1, litAt = 0, litY = 0, card = null, thread = null, cardT = 0, cardFor = -1, prepT = 0;
  var show = null, showRaf = 0;
  var INK = { implication: '226,234,255', equivalence: '226,234,255', pink: '255,146,176', definition: '126,164,255', analogy: '190,166,255' };
  function quench() { show = null; cancelAnimationFrame(showRaf); showRaf = 0; if (layers[3].width) { wipe(layers[3]); wipe(layers[4]); } }
  function geoOf(i) {
    var M = mapReady && app(), geo = null, k = cam.k, sx = function (p) { return { x: p.x * k + cam.tx, y: p.y * k + cam.ty }; };
    try { geo = M && M.app && M.app.hostGeo && M.app.hostGeo(find.n[i][0]); } catch (e) { geo = null; }
    if (geo && geo.length) return geo.slice(0, 140).map(function (g) {
      return { id: g.id, kind: g.kind, pink: g.pink, soft: g.soft, polys: g.polys.map(function (p) { return p.map(sx); }), trunk: g.trunk && g.trunk.map(sx),
        lanes: g.lanes.map(function (l) { return { src: l.src, both: l.both, pts: l.pts.map(sx) }; }) };
    });
    var me = { x: X(i), y: Y(i) };
    return neighbours(i).slice(0, 90).map(function (j) { return { kind: 'implication', soft: true, polys: [[{ x: X(j), y: Y(j) }, me]], lanes: [] }; });
  }
  function light(i) {
    if (i === lit) return;
    halos[halo].classList.remove('on');
    lit = i; clearTimeout(cardT); clearTimeout(prepT);
    sky.classList.toggle('hovering', i >= 0);
    if (i < 0) { layers[3].classList.remove('on'); hideCard(); var was = show; setTimeout(function () { if (lit < 0 && show === was) quench(); }, 240); return; }
    halo ^= 1; litAt = performance.now(); litY = scrollY;
    var h = halos[halo], x = X(i), y = Y(i);
    h.style.setProperty('--c', lift(find.r[find.n[i][4]][3])); h.style.left = x + 'px'; h.style.top = y + 'px';
    void h.offsetWidth; h.classList.add('on');
    quench();
    show = { i: i, x: x, y: y, t0: litAt, geo: null, far: 0, drawn: false, streams: null, boxes: [], last: 0 };
    layers[3].classList.add('on');
    showRaf = requestAnimationFrame(showFrame);
    cardT = setTimeout(function () { showCard(i); }, card && card.classList.contains('on') ? 60 : still ? 0 : 170);
    /* 圈外先把星图摆到同一个机位、选中同一颗星：点下去时圈里就是现成的 */
    prepT = setTimeout(function () { prepare(i); }, 300);
  }
  function prepare(i) {
    var M = mapReady && app();
    if (stage !== 'home' || lit !== i || !M || !M.app || !M.app.hostPrepare) return;
    try { M.app.hostPrepare({ cam: api.camera(), star: find.n[i][0], rect: cardRect(i) }); } catch (e) { /* 点进去时再摆 */ }
  }
  function showFrame(now) {
    showRaf = 0;
    var s = show; if (!s || stage === 'map') return;
    var t = now - s.t0, SL = win.MG && MG.starlight, g, i;
    if (!s.geo) {
      s.geo = geoOf(s.i);
      s.geo.forEach(function (e) { e.polys.forEach(function (p) { p.forEach(function (q) { s.far = Math.max(s.far, Math.hypot(q.x - s.x, q.y - s.y)); }); }); });
      s.far = Math.min(s.far, Math.hypot(W, H)) + 8;
    }
    /* 邻边：从这颗星往外长 */
    if (!s.drawn) {
      var grow = still ? 1 : clamp((t - 120) / 520, 0, 1), r = s.far * (1 - Math.pow(1 - grow, 3));
      g = wipe(layers[3]);
      if (grow > 0) {
        g.save(); g.beginPath(); g.arc(s.x, s.y, r, 0, 6.3); g.clip(); g.lineCap = 'round'; g.lineJoin = 'round';
        s.geo.forEach(function (e) {
          g.strokeStyle = 'rgba(' + (e.pink ? INK.pink : INK[e.kind] || INK.implication) + ',' + (e.kind === 'definition' ? 0.42 : e.soft ? 0.5 : 0.92) + ')';
          g.lineWidth = e.kind === 'definition' ? 0.9 : e.soft ? 1 : 1.7; g.setLineDash(e.kind === 'analogy' ? [5, 5] : []);
          g.beginPath();
          e.polys.forEach(function (p) { p.forEach(function (q, k) { if (k) g.lineTo(q.x, q.y); else g.moveTo(q.x, q.y); }); });
          if (e.trunk) { g.moveTo(e.trunk[0].x, e.trunk[0].y); g.lineTo(e.trunk[1].x, e.trunk[1].y); }
          g.stroke();
        });
        g.setLineDash([]);
        neighbours(s.i).slice(0, 90).forEach(function (j) { g.drawImage(tone[find.n[j][4]] || tone[0], X(j) - 8, Y(j) - 8, 16, 16); });
        g.restore();
        if (grow < 1) { g.globalAlpha = 0.5 * (1 - grow); g.strokeStyle = '#cfdaff'; g.lineWidth = 1; g.beginPath(); g.arc(s.x, s.y, r, 0, 6.3); g.stroke(); g.globalAlpha = 1; }
      }
      if (grow >= 1) s.drawn = true;
    }
    if (still || !SL) return;
    showRaf = requestAnimationFrame(showFrame);
    if (now - s.last < (touch ? 30 : 14) && t > 900) return;
    s.last = now;
    g = layers[4].getContext('2d'); g.setTransform(D, 0, 0, D, 0, 0);
    s.boxes.forEach(function (b) { g.clearRect(b[0] - 1, b[1] - 1, b[2] + 2, b[3] + 2); }); s.boxes = [];
    if (t < 900) {
      var sp = SL.spark({ dark: true }), put = function (x, y, z, a) { if (a <= 0.01) return; g.globalAlpha = Math.min(1, a); g.drawImage(sp, x - z, y - z, z * 2, z * 2); s.boxes.push([x - z, y - z, z * 2, z * 2]); };
      for (i = 0; i < 16; i++) {                                   // 聚过来，再迸出去
        var a0 = i * 2.39996, R0 = 40 + (i * 37 % 34), p1 = clamp((t - i * 7) / 250, 0, 1), p2 = clamp((t - 250) / 560, 0, 1), an, d;
        if (p2 <= 0) { d = R0 * (1 - p1 * p1); an = a0 + p1 * 0.9; put(s.x + Math.cos(an) * d, s.y + Math.sin(an) * d, 2.4 + 2 * p1, p1 * 0.95); }
        else { d = 14 + (R0 + 18) * (1 - Math.pow(1 - p2, 3)); an = a0 + 0.9 + p2 * 0.16; put(s.x + Math.cos(an) * d, s.y + Math.sin(an) * d, (i % 4 ? 3.4 : 6) * (1 - p2 * 0.7), 1 - p2); }
      }
      var f = clamp((t - 190) / 420, 0, 1); put(s.x, s.y, 12 + 34 * Math.sin(Math.PI * Math.min(1, f * 0.9 + 0.08)), f > 0 ? 1 - f * 0.75 : 0);
      g.globalAlpha = 1;
    } else if (s.streams !== false) {
      if (!s.streams) { s.streams = SL.streams(s.geo, find.n[s.i][0]); s.t1 = now; if (!s.streams.length) s.streams = false; }
      if (s.streams) s.boxes = SL.comets(g, s.streams, { t: (now - s.t1) / 1000, dark: true, size: 1 });
    }
    if (s.streams === false && s.drawn && !s.boxes.length) { cancelAnimationFrame(showRaf); showRaf = 0; }
  }

  function hideCard() { cardFor = -1; if (card) card.classList.remove('on'); if (thread) thread.classList.remove('on'); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  var docked = function () { return innerWidth <= 820; };
  function showCard(i) {
    if (!card) {
      card = el('div', 'star-card', body); thread = el('i', 'thread', body);
      card.addEventListener('click', function (e) { if (e.target.closest('.night-btn') && lit >= 0) enterStar(lit); });
    }
    var n = find.n[i], r = find.r[n[4]], t = find.t[n[3]], en = isEn() && n[2], M = mapReady && app(), brief = null, tap = touch;
    cardFor = i;
    card.setAttribute('role', tap ? 'dialog' : 'tooltip'); card.setAttribute('aria-label', en ? n[2] : n[1]);
    card.style.setProperty('--c', lift(r[3])); thread.style.setProperty('--c', lift(r[3]));
    /* 星图已经在后台：直接用它的那一份（含公式），进去以后就是同一张卡 */
    try { brief = win.katexReady !== false && M && M.app && M.app.hostBrief && doc.querySelector('link[href*="katex"]') ? M.app.hostBrief(n[0]) : null; } catch (e) { brief = null; }
    card.innerHTML = (brief || '<p class="pk-k"><i></i>' + esc(T(t[0], t[1])) + '　' + esc(T(r[1], r[2])) + '</p><h4>' + esc(en ? n[2] : n[1]) + '</h4>' +
      (n[2] && n[2] !== n[1] ? '<p class="pk-o">' + esc(en ? n[1] : n[2]) + '</p>' : '') + '<div class="pk-b"></div>') +
      (isEn() && !n[5] ? '<p class="sc-n">English statement under revision · shown in Chinese</p>' : '') +
      '<p class="sc-go">' + T('点一下，从这颗星进入星图', 'Click to enter the map from this star') + '</p>' +
      '<button type="button" class="night-btn"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 9 23 15 12 25"/><circle cx="8" cy="9" r="3.1"/><circle cx="23" cy="15" r="3.6"/><circle cx="12" cy="25" r="3.1"/></svg>' + T('进入星图', 'Enter the map') + '</button>';
    place(i); void card.offsetWidth; card.classList.add('on');
    if (brief || !win.MGSite) return;
    /* 含义取自这颗星自己的概念页（真内容） */
    MGSite.peek(new URL('mathgalaxy/nodes/' + encodeURIComponent(n[0]) + (isEn() && n[5] ? '.en' : '') + '.html', HOME).href).then(function (p) {
      if (!p || cardFor !== i) return;
      var b = card.querySelector('.pk-b'); b.innerHTML = p.body;
      if (win.MGMath) MGMath.now(b);
      requestAnimationFrame(function () { if (cardFor === i) place(i); });
    });
  }
  function place(i) {
    var s = seen(), x = P[i * 2] * s.k + s.tx, y = P[i * 2 + 1] * s.k + s.ty, w = card.offsetWidth, h = card.offsetHeight, left, top;
    if (docked()) { card.classList.toggle('top', y > innerHeight * 0.56); card.style.left = card.style.top = ''; left = card.offsetLeft; top = card.offsetTop; }
    else {
      /* 放到线少的那一侧，别盖住刚亮起来的邻边 */
      var rr = 0, ll = 0; if (show && show.i === i && show.geo) show.geo.forEach(function (e) { var v = e.kind === 'definition' ? 0.3 : 1; e.polys.forEach(function (p) { var m = p[p.length >> 1].x - X(i); if (m > 0) rr += v; else ll += v; }); });
      var R = x + 46 + w < innerWidth - 14, L = x - 46 - w > 14;
      left = R && (!L || rr <= ll) ? x + 46 : L ? x - 46 - w : Math.max(14, x - 46 - w); top = clamp(y - 44, 74, Math.max(74, innerHeight - Math.max(h, 220) - 20));
      card.style.left = Math.round(left) + 'px'; card.style.top = Math.round(top) + 'px'; left = Math.round(left); top = Math.round(top);
    }
    card.style.setProperty('--ox', (x - left).toFixed(1) + 'px'); card.style.setProperty('--oy', (y - top).toFixed(1) + 'px');
    /* 光从星上牵到卡片最近的一点 */
    var px = clamp(x, left + 20, left + w - 20), py = clamp(y, top + 20, top + h - 20), dx, dy, d;
    if (docked()) py = card.classList.contains('top') ? top + h : top; else px = x < left ? left : left + w;
    dx = px - x; dy = py - y; d = Math.max(0, Math.hypot(dx, dy) - 9);
    thread.style.transform = 'translate(' + (px - dx * d / (d + 9)).toFixed(1) + 'px,' + (py - dy * d / (d + 9)).toFixed(1) + 'px) rotate(' + Math.atan2(dy, dx).toFixed(4) + 'rad) scaleX(' + (d / 100).toFixed(4) + ')';
    thread.classList.remove('on'); void thread.offsetWidth; thread.classList.add('on');
  }
  /** 小卡相对那颗星的位置：星图里的落点卡照着放 */
  function cardRect(i) {
    if (!card || cardFor !== i || !card.classList.contains('on')) return null;
    if (docked()) return { top: card.classList.contains('top') };
    var s = seen(); return { dx: card.offsetLeft - (P[i * 2] * s.k + s.tx), dy: card.offsetTop - (P[i * 2 + 1] * s.k + s.ty), w: card.offsetWidth };
  }
  function enterStar(i) { enter({ star: i, url: MAP + '#n=' + encodeURIComponent(find.n[i][0]), sky: true }); }
  var hand = '';                                                    // 这一下是手指还是鼠标
  addEventListener('pointerdown', function (e) { hand = e.pointerType; }, { passive: true, capture: true });
  if (!touch) {
    var mv = null, mvRaf = 0;
    sky.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      mv = e; if (!mvRaf) mvRaf = requestAnimationFrame(function () { mvRaf = 0; if (mv && find && stage === 'home') light(pick(mv.clientX, mv.clientY, lit >= 0 ? 17 : 14)); });
    });
    sky.addEventListener('pointerleave', function (e) { mv = null; if (stage === 'home' && e.pointerType !== 'touch') light(-1); });
  }
  addEventListener('scroll', function () { if (lit >= 0 && stage === 'home' && Math.abs(scrollY - litY) > (touch ? 24 : 2)) light(-1); }, { passive: true });
  sky.addEventListener('click', function (e) {
    if (!find || stage !== 'home') return;
    var finger = hand ? hand !== 'mouse' : touch;
    if (!finger) {
      var m = pick(e.clientX, e.clientY, 17);
      if (m < 0) { cancelWait(); light(-1); return; }                 // 空白处什么也不发生
      light(m); enterStar(m); return;
    }
    /* 手指：第一下点亮，再点同一颗才进去；点别的星换成那一颗；点空白收起来 */
    if (lit >= 0) { var s = seen(), d = Math.hypot(X(lit) * s.f + s.x - e.clientX, Y(lit) * s.f + s.y - e.clientY); if (d < 25) { if (performance.now() - litAt > 180) enterStar(lit); return; } }
    var i = pick(e.clientX, e.clientY, 26);
    cancelWait(); light(i);
  });
  /* 后台放久了，手机会把画布的内容收走：还回来时重画 */
  layers.forEach(function (c) { c.addEventListener('contextrestored', function () { clearTimeout(rz); rz = setTimeout(fresh, 60); }); });
  var rz = 0;
  function fresh() { if (stage === 'home') { light(-1); draw(); setGlass(); drift.fit(); dayFor = ''; scrolled(); } else stale = true; }
  function resized() { return innerWidth !== W || Math.abs((sky.offsetHeight || H) - H) > 1; }
  addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (resized()) fresh(); }, 120); });
  /* 首屏上收着的站内导航（手机底栏、搜索），一往下滚就出来 */
  function firstScreen() { root.classList.toggle('first', scrollY < innerHeight * 0.12); }
  addEventListener('scroll', firstScreen, { passive: true }); firstScreen();

  /* ------------------------------------------------------------ 标题 → 星点 → 三颗星
     晶体从上到下散开，散出来的星点跟着滚动落到介绍那一段，连成 Logo 的三颗星与两条线。
     全程由滚动位置算出来（往回滚就是倒放），不滚就不画；停在那一段时，线上有几点光慢慢走。 */
  var drift = (function () {
    var tale = doc.querySelector('.tale'), ttl = doc.querySelector('.ttl'), cv = null, g = null, q = 1, w = 0, h = 0, spots = [], to = [], stars = [], top = 0, raf = 0, inTale = false, last = 0, box = null, puffs = null;
    var COL = ['#9fb4ff', '#ffd487', '#b9a6ff'];
    function rnd(i, k) { var v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }
    function fit() {
      if (!tale || still && !tale) return;
      if (!cv) { cv = el('canvas'); cv.id = 'drift'; body.insertBefore(cv, sky.nextSibling); g = cv.getContext('2d'); puffs = COL.map(function (c) { return glow(c, 40); }); }
      var r = tale.getBoundingClientRect(), t = ttl.getBoundingClientRect(), i, n = W > 820 ? 170 : 96;
      top = r.top + scrollY; w = root.clientWidth; h = Math.ceil(top + r.height); q = Math.min(1.5, D, Math.sqrt(5.5e6 / w / h));
      cv.width = Math.round(w * q); cv.height = Math.round(h * q); cv.style.width = w + 'px'; cv.style.height = h + 'px';
      stars = [].map.call(tale.querySelectorAll('.tl'), function (x) { return { x: r.left + x.offsetLeft + (W > 820 ? 14 : 12), y: top + x.offsetTop }; });
      spots = glass && glass.points ? glass.points(n) : [];
      spots = spots.map(function (p) { return { x: t.left + p[0], y: t.top + scrollY + p[1] }; });
      to = spots.map(function (p, k) {
        /* 一半落在两条线上，一半聚成三颗星；落在哪儿与起点的上下次序有关，路径不乱交叉 */
        var a = rnd(k, 1), seg = a < 0.27 ? 0 : a < 0.52 ? 1 : -1, z = k % 3, ang = rnd(k, 2) * 6.283, rad = Math.pow(rnd(k, 3), 1.6) * 40 + 2;
        if (seg >= 0) { var u = stars[seg], v = stars[seg + 1], f = 0.06 + rnd(k, 4) * 0.88; return { x: u.x + (v.x - u.x) * f, y: u.y + (v.y - u.y) * f + (rnd(k, 5) - 0.5) * 5, z: seg ? 2 : 0, line: true }; }
        return { x: stars[z].x + Math.cos(ang) * rad, y: stars[z].y + Math.sin(ang) * rad, z: z, line: false };
      });
      box = [0, 0, w, h]; paint(performance.now());
    }
    function ease(p) { return p * p * (3 - 2 * p); }
    function paint(now) {
      if (!cv || !stars.length) return;
      var sy = scrollY, H1 = innerHeight, i, k, t = now / 1000;
      g.setTransform(q, 0, 0, q, 0, 0);
      if (box) { g.clearRect(box[0], box[1], box[2], box[3]); box = null; }
      if (sy < 3 || sy > top + (h - top)) return;
      box = [0, sy - 140, w, H1 + 280];
      /* 两条线：下一颗星升到屏幕里时画过去 */
      var up = stars.map(function (s) { return still ? 1 : clamp((sy + H1 * 0.86 - s.y) / (H1 * 0.2), 0, 1); });
      for (k = 0; k < 2; k++) {
        var a = stars[k], b = stars[k + 1], p = still ? 1 : ease(clamp((sy + H1 * 0.92 - a.y) / Math.max(60, b.y - a.y + H1 * 0.1), 0, 1));
        if (p <= 0) continue;
        var ex = a.x + (b.x - a.x) * p, ey = a.y + (b.y - a.y) * p, gr = g.createLinearGradient(a.x, a.y, b.x, b.y);
        gr.addColorStop(0, COL[k]); gr.addColorStop(1, COL[k + 1]);
        g.strokeStyle = gr; g.lineCap = 'round';
        g.globalAlpha = 0.16; g.lineWidth = 7; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(ex, ey); g.stroke();
        g.globalAlpha = 0.8; g.lineWidth = 1.5; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(ex, ey); g.stroke();
        if (p > 0.98 && !still) for (i = 0; i < 2; i++) {            // 推导的方向：光从前一颗走到后一颗
          var f = (t * 0.17 + i * 0.5 + k * 0.23) % 1, z = 7 * Math.sin(Math.PI * f) + 2;
          g.globalAlpha = Math.sin(Math.PI * f); g.drawImage(puffs[k], a.x + (b.x - a.x) * f - z, a.y + (b.y - a.y) * f - z, z * 2, z * 2);
        }
      }
      /* 星点：从标题飞到各自的位置 */
      for (i = 0; i < spots.length && !still; i++) {
        var o = spots[i], d = to[i], s0 = H1 * (0.03 + 0.16 * rnd(i, 6)) + (o.y - spots[0].y) * 0.12, s1 = Math.max(s0 + H1 * 0.34, d.y - H1 * (0.66 + 0.12 * rnd(i, 7))), e = clamp((sy - s0) / (s1 - s0), 0, 1);
        if (e <= 0) continue;
        var m = ease(e), sway = Math.sin(m * Math.PI) * (rnd(i, 8) - 0.5) * w * 0.16, x = o.x + (d.x - o.x) * m + sway, y = o.y + (d.y - o.y) * m, r = (1.6 + 3.4 * rnd(i, 9)) * (1 + Math.sin(m * Math.PI) * 0.7);
        if (y < sy - 20 || y > sy + H1 + 20) continue;
        g.globalAlpha = Math.min(1, e * 9) * (e < 1 ? 0.95 : 0.5 + 0.35 * Math.sin(t * (0.6 + rnd(i, 10)) + i)) * (d.line ? 0.72 : 0.9);
        g.drawImage(puffs[d.z], x - r, y - r, r * 2, r * 2);
      }
      for (k = 0; k < 3; k++) {                                     // 三颗星本身
        if (up[k] <= 0) continue;
        var c = stars[k], br = still ? 1 : 1 + 0.07 * Math.sin(t * 1.1 + k * 2), R = (k === 1 ? 34 : 29) * up[k] * br;
        g.globalAlpha = up[k]; g.drawImage(puffs[k], c.x - R, c.y - R, R * 2, R * 2);
        if (win.MG && MG.starlight) { R *= 0.8; g.globalAlpha = up[k] * 0.8; g.drawImage(MG.starlight.spark({ dark: true }), c.x - R, c.y - R, R * 2, R * 2); }
      }
      g.globalAlpha = 1;
    }
    function idle(now) { raf = 0; if (!inTale || stage !== 'home' || doc.hidden) return; raf = requestAnimationFrame(idle); if (now - last > 33) { last = now; paint(now); } }
    function kick() { if (!raf && inTale && !still && cv) raf = requestAnimationFrame(idle); }
    if (tale && 'IntersectionObserver' in win) new IntersectionObserver(function (es) { inTale = es[0].isIntersecting; kick(); }, { rootMargin: '-12% 0px -12% 0px' }).observe(tale);
    return { fit: fit, paint: paint, kick: kick };
  })();
  var scRaf = 0;
  function scrolled() {
    scRaf = 0; if (!P || stage === 'map') return;
    var p = clamp((scrollY - innerHeight * 0.03) / (innerHeight * 0.5), 0, 1);
    if (glass) { if (!still) glass.melt(p); glass.wake(stage === 'home' && scrollY < innerHeight * 0.9); }
    drift.paint(performance.now());
    if (scrollY > innerHeight * 0.6) drawDay();
  }
  addEventListener('scroll', function () { if (!scRaf) scRaf = requestAnimationFrame(scrolled); }, { passive: true });
  if (win.MutationObserver) new MutationObserver(function () { if (dayFor) { dayFor = ''; drawDay(); } }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  /* 不支持滚动时间线的浏览器：用滚动位置推同一组数值（样式在 home.css） */
  if (!(win.CSS && CSS.supports('animation-timeline: scroll()'))) {
    root.classList.add('no-timeline');
    var push = function () { sky.style.setProperty('--p', clamp(scrollY / innerHeight, 0, 1).toFixed(4)); };
    addEventListener('scroll', push, { passive: true }); push();
  }
  /* 顶栏：夜色里透明，离开夜色之后换成纸 */
  var bar = doc.querySelector('.bar'), page = doc.querySelector('.page');
  if (bar && page && 'IntersectionObserver' in win) new IntersectionObserver(function (es) { bar.classList.toggle('day', es[0].isIntersecting); }, { rootMargin: '0px 0px -' + Math.max(0, Math.round(innerHeight - 24)) + 'px 0px' }).observe(page);

  /* ================================================= ② 标题里的水晶与星光 */
  if (win.MG && MG.starlight) MG.starlight.tile({ dark: true, scale: 2 }).toBlob(function (b) { if (b) { root.style.setProperty('--crystal', 'url(' + URL.createObjectURL(b) + ')'); root.classList.add('crystal'); } });
  /* 立体玻璃字（glass.js）：星空画好之后画一帧；画不出来就是上面那套晶体贴图字 */
  var glass = null;
  /* 晶体里的颜色：靛、青、紫、琥珀 —— 星图里星云的四个主色 */
  var HUES = [[0.30, 0.42, 1], [0.24, 0.74, 0.92], [0.66, 0.46, 1], [1, 0.74, 0.48]];
  function setGlass() {
    if (glass) { glass.resize(); return; }
    if (!win.MGGlass || !MG.starlight) return;
    try { glass = MGGlass.mount({ ttl: doc.querySelector('.ttl'), sky: layers[0], view: seen, hues: HUES, touch: touch, still: still }); } catch (e) { MGGlass.mount.error = String(e); root.classList.remove('glass-on'); }
    if (glass) glass.wake(true);
  }
  /* 标题不在眼前（进了星图、滚远了）就停；回来接着流 */
  function rouse() { if (glass) glass.wake(stage === 'home' && scrollY < innerHeight * 0.9); drift.kick(); }

  /* ================================================= ③ 预热星图 */
  var conn = navigator.connection || {}, lean = conn.saveData || /2g/.test(conn.effectiveType || '') || (navigator.deviceMemory && navigator.deviceMemory < 3);
  var wrap = null, frame = null, veil = null, blush = null, mapReady = false, mapStep = 0, waiting = null;
  var api = win.MGHome = {
    active: false,
    title: function () { return glass && glass.info; },
    glass: function () { return glass; },
    lang: function () { return isEn() ? 'en' : 'zh'; },
    hash: function () { return onMap() ? String(location.hash || '') : ''; },
    state: function () { return history.state; },
    base: function () { return MAP; },
    /** 首页此刻的机位：世界坐标 → 视口像素。星图预热、入场都用它 */
    camera: function () { if (!P) return null; var s = seen(); return { k: s.k, tx: s.tx, ty: s.ty }; },
    view: function () { return api.camera(); },
    step: function (n) { mapStep = Math.max(mapStep, n); lamp(); },
    ready: function () {
      mapReady = true; mapStep = 2; lamp();
      if (again) {
        again = false;
        if (!onMap() || stage !== 'map') return;
        api.active = true;
        var M = app(); M.app.hostEnter({})();
        veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: 'forwards' });
        setTimeout(M.gate.arrived, 160);
        return;
      }
      if (waiting) { var o = waiting; waiting = null; unwait(); enter(o); }
    },
    home: function () { leave(true); },
    /** 星图里换语言：拉上夜色，按新语言重新载入，再从同一个地址接上 */
    reload: function (lang) {
      if (lang && win.MGLang) MGLang.set(lang);
      if (!frame) return;
      mapReady = false; api.active = false;
      veil.className = 'veil';
      veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: 'forwards' }).onfinish = function () { frame.contentWindow.location.replace(MAP); };
      again = true;
    }
  };
  var again = false;
  function onMap() { return location.pathname === MAP_PATH || location.pathname === MAP_PATH + 'index.html'; }
  function boot() {
    if (frame || !http) return;
    wrap = el('div', '', null); wrap.id = 'map-in';
    frame = el('iframe', '', wrap); frame.title = '数学星图 MathGalaxy'; frame.tabIndex = -1;
    blush = el('div', 'veil dawn', wrap);
    veil = el('div', 'veil', wrap);
    frame.src = MAP;
    body.appendChild(wrap);
  }
  function app() { try { return frame.contentWindow.MG; } catch (e) { return null; } }

  /* ================================================= ④ 光环 */
  /* 圆、亮边、罩子的浓淡由同一个时钟逐帧推：主线程一忙，它们一起慢，不会错开；
     某一帧拖得久了只当作普通一帧，停顿之后接着长，不跳。 */
  var ring = null, run = 0, moving = false, radius = 0, at = { x: 0, y: 0 };
  function disc(r, x, y) {
    wrap.style.clipPath = 'circle(' + r.toFixed(2) + 'px at ' + x + 'px ' + y + 'px)';
    ring.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + (r / RING).toFixed(5) + ')';
  }
  /** 圆从现在的半径变到 r1；中途可以随时改去另一头。step(p) 每帧给进度 */
  function sweep(x, y, r1, ms, done, step) {
    var r0 = radius, open = r1 > r0, my = ++run, p = 0, last = 0, prev = 0, glow = 0;
    if (!ring) { ring = el('div', 'iris', body); glow = el('i', '', ring); }
    glow = ring.firstChild; at = { x: x, y: y }; moving = true;
    function end() { moving = false; ring.classList.remove('on'); if (done) done(); }
    if (still) {                                                  // 减弱动态：不长不缩，淡入淡出
      if (open) { wrap.style.clipPath = 'none'; wrap.style.opacity = 0; wrap.style.visibility = 'visible'; }
      radius = r1;
      wrap.animate([{ opacity: open ? 0 : 1 }, { opacity: open ? 1 : 0 }], { duration: 180 }).onfinish = function () { wrap.style.opacity = ''; if (my === run) end(); };
      return;
    }
    disc(r0, x, y); wrap.style.visibility = 'visible'; ring.classList.add('on');
    requestAnimationFrame(function tick(now) {
      if (my !== run) return;
      /* 偶发的一帧长任务不让光环跳一大步；机器一直慢时按真实时间走，不把整段拖长 */
      if (last) { p = Math.min(1, p + Math.min(now - last, Math.max(40, prev * 1.25)) / ms); prev = now - last; }
      last = now;
      var e = p * p * (3 - 2 * p);
      radius = r0 + (r1 - r0) * e;
      disc(radius, x, y);
      glow.style.opacity = open ? (p < 0.1 ? 0.3 + p * 7 : p < 0.6 ? 1 : (1 - p) / 0.4) : Math.min(1, p * 2.5);
      if (step) step(p);
      if (p < 1) requestAnimationFrame(tick); else end();
    });
  }

  /* 还没准备好就点了：星上套一个呼吸的光圈，准备好立刻接着走；按 Esc、滚动或点别处都能取消 */
  var wait = null, waitT = 0;
  function pulse(o) {
    waiting = o;
    if (!wait) { wait = el('div', 'iris-wait', body); wait.innerHTML = '<i></i><b></b>'; wait.setAttribute('role', 'status'); }
    wait.querySelector('b').textContent = T('正在点亮星图', 'Lighting the map');
    wait.style.left = o.x + 'px'; wait.style.top = o.y + 'px'; wait.classList.add('on');
    clearTimeout(waitT);
    waitT = setTimeout(function () { if (waiting) location.href = o.url; }, 20000);       // 预热失败：走普通跳转
  }
  function unwait() { clearTimeout(waitT); if (wait) wait.classList.remove('on'); }
  function cancelWait() { if (waiting) { waiting = null; unwait(); } }
  addEventListener('wheel', cancelWait, { passive: true });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') { cancelWait(); if (stage === 'home') light(-1); } });

  /* ================================================= ⑤ 进 / 出 */
  var stage = 'home', titleHome = doc.title, base = null;         // home | entering | map | leaving
  function setBase(on) {
    /* 地址变成 /mathgalaxy/… 之后，首页里的相对链接仍按首页算 */
    if (on && !base) { base = doc.createElement('base'); base.href = HOME; doc.head.insertBefore(base, doc.head.firstChild); }
    else if (!on && base) { base.remove(); base = null; }
  }
  var seatT = 0;
  /** 盖回首页之后把星图清干净：上一次的选中、面板、机位、还没跑完的定时器都作废（hostSeat → resetVisit），
      镜头摆回这片天空。圈一收完就清（wash），画面留到空闲时再重画（seat）。 */
  function wash() { var M = app(); try { if (mapReady && P && M && M.app && M.app.hostSeat) M.app.hostSeat(api.camera(), true); } catch (e) { /* 下一次进入时还会再清 */ } }
  function seat() { var M = app(); if (stage === 'home' && mapReady && P && M && M.app && M.app.hostSeat) M.app.hostSeat(api.camera()); }
  function enter(o) {
    if (stage === 'entering' || stage === 'map') return;
    if (!http) { location.href = o.url; return; }
    if (o.star != null) { var sv = seen(); o.x = P[o.star * 2] * sv.k + sv.tx; o.y = P[o.star * 2 + 1] * sv.k + sv.ty; }
    boot();
    if (!mapReady) { pulse(o); return; }
    var M = app(), A = M && M.app;
    if (!A || !A.hostEnter) { location.href = o.url; return; }
    var turned = stage === 'leaving' && moving;                     // 收到一半又进来：从原来的圆心接着长
    stage = 'entering';
    clearTimeout(seatT); clearTimeout(cardT); clearTimeout(prepT); waiting = null;
    if (o.star == null) light(-1);
    if (!o.popped) { titleHome = doc.title; history.pushState({ d: 0, s: 0, mg: 1 }, '', o.url); }
    setBase(true);
    api.active = true;
    /* 从看得见的星空进去（点星，或点顶栏的「星图」）：两边同一个镜头，从头到尾不动。
       带着目标的链接、搜索、前进后退：先在圈外把目标的画面摆好，再开圈。 */
    var same = !!o.sky && !o.popped && !!P && (o.star != null || o.url.indexOf('#') < 0);
    M.gate.arriving();
    /* 先在圈外选好这颗星：线、点、小卡都已经在图里，圈开到哪里就露到哪里 */
    if (same && o.star != null && A.hostPrepare) { api.active = false; A.hostPrepare({ cam: api.camera(), star: find.n[o.star][0], rect: cardRect(o.star) }); api.active = true; }
    var go = A.hostEnter({ cam: same ? api.camera() : null, star: o.star != null ? find.n[o.star][0] : null, rect: o.star != null ? cardRect(o.star) : null });
    if (turned) { o.x = at.x; o.y = at.y; }
    var x = o.x == null ? innerWidth / 2 : o.x, y = o.y == null ? innerHeight / 2 : o.y, ms = o.quick ? 460 : 820;
    root.classList.add('in-map');
    veil.className = 'veil' + (scrollY < innerHeight * 0.6 ? '' : ' paper');
    /* 圈里先是同一片夜色，再像天亮一样变成星图自己的颜色（深色主题的星图就一直是夜） */
    var bright = frame.contentDocument.documentElement.getAttribute('data-theme') !== 'dark', v0 = o.quick ? 0.3 : 0.8;
    veil.style.opacity = v0; blush.style.opacity = bright ? v0 : 0;
    var fade = function (p) { veil.style.opacity = v0 * Math.max(0, 1 - p / 0.55); blush.style.opacity = bright ? v0 * Math.max(0, 1 - p) : 0; };
    /* 同一个镜头时：圈铺满再选中那颗星、放出预览卡（重活也放在那时做，光环不会卡），镜头不动 */
    var move = function () { if (go && api.active) { var g = go; go = null; g(); } };
    if (!same) move();
    var start = function () { if (stage === 'entering') sweep(x, y, reach(x, y), ms, function () {
      move(); setTimeout(M.gate.arrived, 60);
      stage = 'map'; open.abort();
      wrap.style.clipPath = 'none'; radius = reach(x, y); veil.style.opacity = blush.style.opacity = 0;
      root.classList.add('map-only');
      doc.title = (frame.contentDocument && frame.contentDocument.title) || doc.title;
      try { frame.contentWindow.focus(); } catch (e) { /* 忽略 */ }
      light(-1); rouse();
    }, fade); };
    /* 刚画完目标的那一帧可能很长：等它过去再开圈 */
    if (same || still) start(); else requestAnimationFrame(function () { requestAnimationFrame(start); });
  }
  /** explicit = 点了「回首页」：收到正中，接开屏；否则是浏览器后退：倒着放，滚动不动 */
  function leave(explicit) {
    if (stage === 'home' || stage === 'leaving') return;
    var M = app();
    if (explicit && M && M.app && M.app.flushHash) M.app.flushHash();   // 地址还在星图上：把此刻的视口写进那条历史
    stage = 'leaving';
    if (explicit) history.pushState(null, '', HOME);
    api.active = false;
    setBase(false); doc.title = titleHome;
    root.classList.remove('map-only');
    light(-1); waiting = null; clearTimeout(waitT);
    if (P && (stale || resized())) { draw(); dayFor = ''; setTimeout(function () { setGlass(); drift.fit(); scrolled(); }, 700); }                       // 在星图里转过屏：趁圈还没收，先把天空按现在的尺寸画好
    frame.blur(); win.focus();
    if (M) M.gate.arriving();
    var cx = moving && !explicit ? at.x : innerWidth / 2, cy = moving && !explicit ? at.y : innerHeight / 2, done = function () {
      wrap.style.visibility = 'hidden'; radius = 0;
      root.classList.remove('in-map');
      stage = 'home';
      light(-1); firstScreen(); scrolled(); rouse();
      if (M) M.gate.arrived();
      wash(); clearTimeout(seatT); seatT = setTimeout(seat, explicit ? 1500 : 420);
    };
    if (!explicit) { open.abort(); sweep(cx, cy, 0, 480, done); return; }
    open.show();
    scrollTo({ top: 0, behavior: 'instant' });
    sweep(cx, cy, 5, 620, function () { done(); open.gather(); });
  }
  addEventListener('popstate', function () {
    cancelWait();
    if (onMap()) { if (!api.active) { enter({ popped: true, quick: true, url: location.href }); } }
    else if (api.active) leave(false);
  });
  doc.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('download') || a.origin !== location.origin || a.pathname !== MAP_PATH) return;
    if (!http || lean) return;                                    // 省流量时就是普通链接
    e.preventDefault();
    var r = a.getClientRects()[0] || a.getBoundingClientRect(), real = e.clientX || e.clientY;
    enter({ x: real ? e.clientX : r.left + r.width / 2, y: real ? e.clientY : r.top + r.height / 2, url: a.href, sky: !!a.closest('.hero,.bar') && scrollY < innerHeight * 0.6 });
  });
  doc.addEventListener('submit', function (e) {
    var q = e.target.matches('.find') && e.target.q.value.trim();
    if (!q || !http || lean) return;
    e.preventDefault(); e.stopPropagation();
    var r = e.target.getBoundingClientRect();
    enter({ x: r.right - 40, y: r.top + r.height / 2, url: MAP + '#q=' + encodeURIComponent(q) });
  }, true);
  doc.addEventListener('mg:lang', function () { light(-1); setTimeout(function () { drift.fit(); scrolled(); }, 60); if (frame && !api.active) { mapReady = false; frame.contentWindow.location.replace(MAP); } });

  /* ================================================= ⑥ 开屏 */
  var open = (function () {
    var cover = doc.getElementById('open'), parts = cover ? [].slice.call(cover.querySelectorAll('b,i')) : [];
    var opening = root.classList.contains('opening'), over = !opening, mark = doc.querySelector('.home .brand-mark'), t0 = performance.now();
    /* 三颗星与两条线：开屏正中的位置，和左上角 Logo 里各自的位置（viewBox 32 里的坐标） */
    var BIG = [[-31, -31, 1], [31, -11, 1], [-15, 31, 1]], SMALL = [[8, 9, 3.1], [23, 15, 3.6], [12, 25, 3.1]], R = [4.5, 5.5, 4.5];
    function pts(end) {
      if (!end) return BIG.map(function (p) { return [innerWidth / 2 + p[0], innerHeight / 2 + p[1], p[2]]; });
      var r = mark.getBoundingClientRect(), s = r.width / 32;
      return SMALL.map(function (p, i) { return [r.left + p[0] * s, r.top + p[1] * s, p[2] * s / R[i]]; });
    }
    function tf(set, k) {                                         // k: 0,1 = 线；2..4 = 星
      if (k > 1) { var p = set[k - 2]; return 'translate(' + p[0].toFixed(2) + 'px,' + p[1].toFixed(2) + 'px) scale(' + p[2].toFixed(3) + ')'; }
      var a = set[k], b = set[k + 1], dx = b[0] - a[0], dy = b[1] - a[1];
      return 'translate(' + a[0].toFixed(2) + 'px,' + a[1].toFixed(2) + 'px) rotate(' + Math.atan2(dy, dx).toFixed(4) + 'rad) scaleX(' + (Math.hypot(dx, dy) / 100).toFixed(4) + ')';
    }
    function rest() { var s = pts(false); parts.forEach(function (x, k) { x.getAnimations().forEach(function (a) { a.cancel(); }); x.style.transform = tf(s, k); }); }
    if (cover) rest();
    addEventListener('resize', function () { if (!over && cover) rest(); });

    /** 三颗一起亮 → 光从它们中间铺开 → Logo 移到左上角，星空与文字随后亮起 */
    function go() {
      if (over || !cover) return;
      over = true;
      if (still) { cover.classList.add('lit'); root.classList.remove('opening'); cover.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).onfinish = end; return; }
      cover.classList.add('lit');
      var a = pts(false), b = pts(true), L = cover.querySelector('.op-light'), hold = 210, fly = 920;
      L.animate([{ transform: 'scale(.12)', opacity: 0 }, { transform: 'scale(.4)', opacity: 1, offset: 0.24 }, { transform: 'scale(2.6)', opacity: 0 }], { duration: 1150, easing: 'cubic-bezier(.3,.1,.3,1)', fill: 'forwards' });
      cover.querySelector('.op-night').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 820, delay: hold, easing: 'ease-in-out', fill: 'forwards' });
      parts.forEach(function (x, k) {
        x.animate([{ transform: tf(a, k) }, { transform: tf(b, k) }], { duration: fly, delay: hold + (k > 1 ? (k - 2) * 26 : 0), easing: 'cubic-bezier(.62,.02,.16,1)', fill: 'forwards' });
      });
      parts[parts.length - 1].getAnimations().pop().onfinish = end;
      setTimeout(function () { root.classList.remove('opening'); root.classList.add('opened'); if (glass) glass.sweep(); }, hold);
    }
    function end() { root.classList.remove('opening', 'returning'); root.classList.add('brand-in'); cover.classList.remove('lit', 'show'); setTimeout(function () { root.classList.remove('opened'); }, 1600); }
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (n) { addEventListener(n, function () { if (!over && root.classList.contains('opening') && P) go(); }, { passive: true, capture: true }); });
    return {
      get busy() { return !over; },
      t0: t0,
      lamp: function (n) { if (!over && cover) parts.slice(2).forEach(function (x, i) { x.classList.toggle('done', i < n); }); },
      go: go,
      /* 从星图回来：先铺好夜色，光环收成一点，那一点就是三颗星 */
      show: function () { if (!cover) return; over = false; parts.forEach(function (x) { x.classList.add('done'); }); rest(); cover.querySelector('.op-night').getAnimations().forEach(function (a) { a.cancel(); }); cover.querySelector('.op-light').getAnimations().forEach(function (a) { a.cancel(); }); cover.getAnimations().forEach(function (a) { a.cancel(); }); root.classList.remove('brand-in'); root.classList.add('opening', 'returning'); cover.classList.add('show'); },
      /* 回首页的半路又进了星图：开屏直接收尾，别留在下面 */
      abort: function () { if (!over && root.classList.contains('returning')) { over = true; end(); } },
      gather: function () {
        root.classList.remove('returning');
        if (!cover) { root.classList.remove('opening'); return; }
        if (still) { go(); return; }
        var a = pts(false), c = [innerWidth / 2, innerHeight / 2, 0.4];
        parts.forEach(function (x, k) { x.animate([{ transform: tf([c, c, c], k), opacity: 1 }, { transform: tf(a, k), opacity: k > 1 ? 1 : 0.34 }], { duration: 300, easing: OUT }); });
        setTimeout(go, 250);
      }
    };
  })();
  var homeReady = false;
  function lamp() { open.lamp((homeReady ? 1 : 0) + Math.min(2, mapStep)); if (homeReady && (mapReady || !needMap)) open.go(); }
  var needMap = http && !lean;

  /* ================================================= 开始 */
  var get = function (u) { return fetch(new URL(u, HOME).href).then(function (r) { if (!r.ok) throw new Error(u); return r.json(); }); };
  if (!http) { root.classList.remove('opening'); root.classList.add('brand-in', 'no-sky'); return; }
  Promise.all([get('assets/stars.json'), win.MGSite ? MGSite.load() : get('mathgalaxy/find.json')]).then(function (a) {
    var s = a[0]; find = (win.MGSite && MGSite.db()) || a[1];
    P = s.p; E = s.e; box = s.box;
    tone = find.r.map(function (r) { return glow(lift(r[3]), 48); });
    draw(); setGlass(); drift.fit(); scrolled();
    root.classList.add('sky-on');
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { if (stage === 'home') { drift.fit(); scrolled(); } });
    homeReady = true; lamp();
    /* 开屏期间就把星图跑起来；直接看到首页的（站内跳转、后退）等首屏画完再说 */
    if (needMap) { if (open.busy) boot(); else (win.requestIdleCallback || setTimeout)(boot, { timeout: 1500 }); }
    /* 星图迟迟不到：先让人进首页，它在后面继续准备 */
    setTimeout(function () { open.go(); }, Math.max(0, 2600 - (performance.now() - open.t0)));
    (win.requestIdleCallback || setTimeout)(function () { if (win.MGSite && MGSite.math) MGSite.math(); }, { timeout: 4000 });
  }).catch(function () { root.classList.add('no-sky'); open.go(); });
  if (!open.busy) root.classList.add('brand-in');
  if (onMap()) enter({ popped: true, quick: true, url: location.href });
  /* 从往返缓存里整页恢复：地址与画面对不上就扶正 */
  addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    if (onMap()) { if (stage === 'home') enter({ popped: true, quick: true, url: location.href }); }
    else if (stage === 'map') leave(false);
  });
})();
