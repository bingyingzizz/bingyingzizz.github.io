/* ==========================================================================
   数学星图 · 星光（水晶填充 + 选中时的一瞬星光）
   --------------------------------------------------------------------------
   一份贴图、两处用：
     · 站点首页大标题 Math / Galaxy 的字身（CSS 背景）；
     · 星图里**被选中**的证明骨架（CanvasPattern）。
   这里只有「长什么样」，不认识节点和边；画骨架的几何在 renderer.drawFocusFx。

   MG.starlight.tile({dark, scale})    → <canvas>，256×256 CSS px，四边无缝
   MG.starlight.spark({dark})          → <canvas>，四芒星小图
   MG.starlight.createFx(opts)         → 选中层的调度（自己的 rAF，画完就停）
   ========================================================================== */
(function (global) {
  'use strict';
  var MG = (global.MG = global.MG || {});
  var SIDE = 256;

  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  /* 晶面：一组穿过整张贴图的斜向半透明棱面。平移 SIDE 的整数倍各画一遍 ⇒ 四边无缝。 */
  var SKIN = {
    /* 浅底上的字身 / 线身：深靛夜空，星点发亮 */
    light: { base: ['#0b0f2c', '#1c2c78', '#111848', '#2a1858'], facet: ['140,170,255', '96,214,255', '214,170,255', '255,255,255'],
      facetA: [0.08, 0.28], star: ['255,255,255', '190,214,255', '255,221,150'], starA: 1 },
    /* 深底上：冰白水晶，棱面里透蓝金 */
    dark: { base: ['#dfe8ff', '#a9bdff', '#eef3ff', '#c3b4ff'], facet: ['86,118,232', '120,224,255', '255,255,255', '246,206,128'],
      facetA: [0.12, 0.42], star: ['255,255,255', '255,255,255', '255,236,190'], starA: 1 }
  };
  var cache = Object.create(null);

  function tile(o) {
    o = o || {};
    var scale = o.scale || 2, key = (o.dark ? 'd' : 'l') + scale + (o.starsOnly ? 's' : '');
    if (cache[key]) return cache[key];
    var S = SKIN[o.dark ? 'dark' : 'light'], r = rng(20261225);
    var cv = document.createElement('canvas');
    cv.width = cv.height = SIDE * scale;
    var g = cv.getContext('2d');
    g.scale(scale, scale);
    function wrapped(fn, pad) {
      for (var dx = -1; dx <= 1; dx++) for (var dy = -1; dy <= 1; dy++) {
        g.save(); g.translate(dx * SIDE, dy * SIDE); fn(); g.restore();
      }
    }
    if (!o.starsOnly) {
      g.fillStyle = S.base[0];
      g.fillRect(0, 0, SIDE, SIDE);
      /* 大块色团打底，再叠棱面 */
      for (var i = 0; i < 9; i++) (function () {
        var x = r() * SIDE, y = r() * SIDE, rad = 50 + r() * 70, col = S.base[1 + (i % 3)];
        wrapped(function () {
          var gr = g.createRadialGradient(x, y, 0, x, y, rad);
          gr.addColorStop(0, col); gr.addColorStop(1, col + '00');
          g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
        });
      })();
      for (var f = 0; f < 34; f++) (function () {
        var x = r() * SIDE, y = r() * SIDE, a = r() * Math.PI, len = 26 + r() * 74, wid = 5 + r() * 26;
        var col = S.facet[f % S.facet.length], al = S.facetA[0] + r() * (S.facetA[1] - S.facetA[0]);
        var skew = (r() - 0.5) * wid * 1.6;
        wrapped(function () {
          g.translate(x, y); g.rotate(a);
          var gr = g.createLinearGradient(0, -wid / 2, 0, wid / 2);
          gr.addColorStop(0, 'rgba(' + col + ',' + al.toFixed(3) + ')');
          gr.addColorStop(1, 'rgba(' + col + ',0)');
          g.fillStyle = gr;
          g.beginPath(); g.moveTo(-len / 2, -wid / 2); g.lineTo(len / 2 + skew, -wid / 2);
          g.lineTo(len / 2, wid / 2); g.lineTo(-len / 2 - skew, wid / 2); g.closePath(); g.fill();
          g.strokeStyle = 'rgba(' + col + ',' + Math.min(0.85, al * 1.9).toFixed(3) + ')';
          g.lineWidth = 0.6;
          g.beginPath(); g.moveTo(-len / 2, -wid / 2); g.lineTo(len / 2 + skew, -wid / 2); g.stroke();
        });
      })();
    }
    /* 星点：线身只有几个像素宽，所以要密，亮的带一圈柔光 */
    for (var n = 0; n < 420; n++) (function () {
      var x = r() * SIDE, y = r() * SIDE, big = r() > 0.86, rad = big ? 0.9 + r() * 0.9 : 0.35 + r() * 0.5;
      var col = S.star[(r() * S.star.length) | 0], al = big ? 1 : 0.35 + r() * 0.5;
      wrapped(function () {
        if (x + 6 < 0 || y + 6 < 0) return;
        if (big) {
          var gr = g.createRadialGradient(x, y, 0, x, y, rad * 3.4);
          gr.addColorStop(0, 'rgba(' + col + ',.75)'); gr.addColorStop(1, 'rgba(' + col + ',0)');
          g.fillStyle = gr; g.fillRect(x - rad * 3.4, y - rad * 3.4, rad * 6.8, rad * 6.8);
        }
        g.fillStyle = 'rgba(' + col + ',' + al.toFixed(3) + ')';
        g.beginPath(); g.arc(x, y, rad, 0, 6.2832); g.fill();
      });
    })();
    return (cache[key] = cv);
  }

  /* 四芒星：64px 小图，画的时候缩放 */
  function spark(o) {
    var key = 'sp' + (o && o.dark ? 'd' : 'l');
    if (cache[key]) return cache[key];
    var cv = document.createElement('canvas'), g;
    cv.width = cv.height = 64; g = cv.getContext('2d'); g.translate(32, 32);
    var core = o && o.dark ? '255,255,255' : '92,124,255', hot = o && o.dark ? '255,244,214' : '255,255,255';
    var gl = g.createRadialGradient(0, 0, 0, 0, 0, 20);
    gl.addColorStop(0, 'rgba(' + core + ',.7)'); gl.addColorStop(1, 'rgba(' + core + ',0)');
    g.fillStyle = gl; g.fillRect(-20, -20, 40, 40);
    [[30, 2.1], [17, 1.5]].forEach(function (d, i) {
      g.save(); if (i) g.rotate(Math.PI / 4);
      g.fillStyle = i ? 'rgba(' + core + ',.55)' : 'rgba(' + core + ',.95)';
      for (var q = 0; q < 4; q++) {
        g.rotate(Math.PI / 2);
        g.beginPath(); g.moveTo(0, -d[1]); g.quadraticCurveTo(d[0] * 0.2, -0.5, d[0], 0);
        g.quadraticCurveTo(d[0] * 0.2, 0.5, 0, d[1]); g.closePath(); g.fill();
      }
      g.restore();
    });
    g.fillStyle = 'rgba(' + hot + ',1)'; g.beginPath(); g.arc(0, 0, 2.6, 0, 6.2832); g.fill();
    return (cache[key] = cv);
  }

  /* ------------------------------------------------------------ 选中层
     <canvas id="layer-fx">：夹在静态位图与名字层之间，只画「选中的那一小撮」。
       · 点下去的当帧就画出骨架与两端的点 ⇒ 不等整张底图重烘；
       · 底图（worldbitmap）换代时，这里只留骨架，其余淡掉；
       · 平时一次都不画（没有常驻动画），平移 / 缩放时跟着相机重画这几条。
     opts = { el, renderer, cam, view, dpr(), reduce, dark(), fresh() }
       fresh()：底图是否已经是「当前选中状态」那一版（0..1，1 = 完全是） */
  var SPARK_MS = 820;
  function createFx(opts) {
    var el = opts.el, ctx = el.getContext('2d'), renderer = opts.renderer;
    var focus = null, key = '', born = -1e9, raf = 0, shown = false, box = null, drawn = '';
    var out = 0, frameAt = -1, frameSig = '';

    function sig(f) {
      if (!f) return '';
      return f.type + ':' + (f.type === 'fan' && f.members ? Array.from(f.members).join(',') : f.id);
    }
    function wipe() {
      if (!box) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(box.x, box.y, box.w, box.h);
      box = null; drawn = '';
    }
    function fade(on) {
      if (shown === on) return;
      shown = on;
      clearTimeout(out);
      el.style.opacity = on ? '1' : '0';
      if (!on) out = setTimeout(function () { if (!shown) { focus = null; key = ''; wipe(); } }, 220);
    }
    function paint(now) {
      if (opts.held && opts.held()) return false;             // 手势中这一层只被搬动；落地后 frame() 再接着画
      if (!focus) { wipe(); return false; }
      var c = opts.cam, d = opts.dpr(), t = now - born;
      var live = !opts.reduce && t < SPARK_MS;
      var stale = 1 - opts.fresh();
      var s = [key, c.k, c.tx, c.ty, c.viewW, c.viewH, d, stale.toFixed(2), opts.dark() ? 1 : 0].join('|');
      if (!live && s === drawn) return false;
      /* app 的一帧和这里自己的一帧会落在同一次刷新里：同一帧、同一状态只画一遍 */
      var at = document.timeline ? document.timeline.currentTime : now;
      if (live && box && at === frameAt && s === frameSig) return true;
      frameAt = at; frameSig = s;
      wipe();
      box = renderer.drawFocusFx(ctx, focus, {
        extras: stale, t: live ? t / SPARK_MS : 1, dark: opts.dark(), live: live
      });
      drawn = live ? '' : s;
      return live || (stale > 0 && stale < 1);
    }
    function loop(now) {
      raf = 0;
      if (paint(now)) raf = requestAnimationFrame(loop);
    }
    return {
      /** app 每画一帧调一次：选中项变了就换，相机动了就跟 */
      frame: function () {
        var f = opts.view.focus, k = sig(f);
        if (k !== key && f) {
          focus = f; key = k; born = performance.now();
          if (!shown) { el.style.transition = 'none'; el.style.opacity = '0'; void el.offsetWidth; el.style.transition = ''; }
          fade(true);
        } else if (!f && shown) {
          fade(false);
        } else if (f && k === key) { focus = f; if (!shown) fade(true); }
        if (paint(performance.now()) && !raf) raf = requestAnimationFrame(loop);
      },
      kick: function () { if (!raf) raf = requestAnimationFrame(loop); },
      resize: function (w, h) { if (el.width !== w || el.height !== h) { el.width = w; el.height = h; } box = null; drawn = ''; },
      reset: function () { drawn = ''; },
      state: function () { return { key: key, shown: shown, running: !!raf, box: box }; }
    };
  }

  /* ------------------------------------------------------------ 流光
     光从每个前提出发，在汇合点并成一束，落到结论上 —— 看一眼就知道推导从哪来、到哪去。
     星图（选中之后）与首页（指到一颗星时）用同一份。 */
  function dot(kind) {
    var key = 'dot' + kind; if (cache[key]) return cache[key];
    var cv = document.createElement('canvas'), g, halo = { n: '168,190,255', d: '58,88,240', p: '236,72,120', q: '255,150,180' }[kind];
    cv.width = cv.height = 64; g = cv.getContext('2d');
    var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.13, 'rgba(255,255,255,.98)'); gr.addColorStop(0.24, 'rgba(' + halo + ',.62)');
    gr.addColorStop(0.5, 'rgba(' + halo + ',.17)'); gr.addColorStop(1, 'rgba(' + halo + ',0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return (cache[key] = cv);
  }
  /** 折线 → 带累计长度的一条路 */
  function lane(l) {
    var cum = [0], p = l.pts;
    for (var i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y));
    return { pts: p, cum: cum, len: cum[cum.length - 1], both: !!l.both, src: l.src };
  }
  function along(l, d) {
    var a = 0, b = l.cum.length - 1, m; d = d < 0 ? 0 : d > l.len ? l.len : d;
    while (b - a > 1) { m = (a + b) >> 1; if (l.cum[m] <= d) a = m; else b = m; }
    var t = (d - l.cum[a]) / Math.max(1e-6, l.cum[b] - l.cum[a]), p = l.pts[a], q = l.pts[b];
    return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t };
  }
  /** geos（focusGeo 的结果）→ 一组组等着放光的路。没有证明进来的（公理、定义）才让光往它推出去的结论走，淡一些 */
  function streams(geos, id) {
    var into = geos.filter(function (g) { return !g.soft && g.lanes.length; }), quiet = !into.length;
    if (quiet) into = geos.filter(function (g) { return g.soft && g.kind === 'implication' && g.lanes.length; }).slice(0, 8);
    return into.slice(0, 14).map(function (g, i) {
      var ls = g.lanes.map(lane).filter(function (l) { return l.len > 14 && (!quiet || !id || l.src === id); }), max = 0;
      ls.forEach(function (l) { max = Math.max(max, l.len); });
      var run = Math.min(max, 1500), v = Math.max(70, Math.min(430, run / 1.75));
      return { lanes: ls, run: run, v: v, pink: g.pink, quiet: quiet, wait: (i * 0.41) % 2.2, idle: 1.15 + (i % 3) * 0.3 };
    }).filter(function (s) { return s.lanes.length; });
  }
  /** 画此刻的光。o = { t 秒, dark, size, alpha }；返回画过的小方块（下次只擦这些） */
  function comets(g, list, o) {
    var boxes = [], sp = spark({ dark: o.dark }), base = o.alpha == null ? 1 : o.alpha, size = o.size || 1;
    function put(img, x, y, r, a) { if (a <= 0.01 || r < 0.4) return; g.globalAlpha = Math.min(1, a); g.drawImage(img, x - r, y - r, r * 2, r * 2); boxes.push([x - r, y - r, r * 2, r * 2]); }
    list.forEach(function (s) {
      var t = o.t - s.wait; if (t < 0) return;
      var trip = s.run / s.v, u = t % (trip + s.idle), left = s.run - u * s.v, img = dot(s.pink ? (o.dark ? 'q' : 'p') : o.dark ? 'n' : 'd'), dim = base * (s.quiet ? 0.5 : 1), seen = Object.create(null);
      function head(l, back) {
        /* left = 离结论还有多远：汇合之后几条路的 left 相同、位置也相同，只画一次、亮一档 */
        var d = l.len - left; if (d < 0) {                    // 还没轮到它出发：前提那颗星先亮起来
          var w = 1 + d / (s.v * 0.45); if (w > 0) { var a0 = along(l, back ? l.len : 0); put(sp, a0.x, a0.y, (3 + 6 * w) * size, w * 0.75 * dim); }
          return;
        }
        if (left < 0) return;
        for (var j = 9; j >= 0; j--) {
          var q = d - j * 4.6 * size; if (q < 0) continue;
          var p = along(l, back ? l.len - q : q), k = (p.x * 2 | 0) + ',' + (p.y * 2 | 0), more = seen[k + '|' + j] = (seen[k + '|' + j] || 0) + 1;
          if (more > 1) { if (more === 2) put(img, p.x, p.y, (6.4 - j * 0.5) * size, (1 - j / 10) * 0.6 * dim); continue; }
          put(img, p.x, p.y, (j ? 5.6 - j * 0.42 : 8.2) * size, (j ? 0.62 * (1 - j / 10) : 1) * dim);
        }
      }
      s.lanes.forEach(function (l) { head(l, false); if (l.both) head(l, true); });
      if (left < 0) {                                          // 到了：结论这一端轻轻亮一下
        var f = -left / s.v / 0.55, l0 = s.lanes[0], e = along(l0, l0.len);
        if (f < 1) { put(sp, e.x, e.y, (7 + 15 * Math.sin(Math.PI * Math.min(1, f * 1.25 + 0.1))) * size, (1 - f) * 0.95 * dim); if (l0.both) { e = along(l0, 0); put(sp, e.x, e.y, (6 + 11 * (1 - f)) * size, (1 - f) * 0.8 * dim); } }
      }
    });
    g.globalAlpha = 1;
    return boxes;
  }
  /** 星图里的流光层：自己的小画布，选中且相机停稳才跑；相机一动、手一放上去就收起 */
  function createFlow(o) {
    var el = o.el, ctx = el.getContext('2d'), raf = 0, list = null, key = '', cam = '', rest = 0, t0 = 0, boxes = [], last = 0, on = false;
    function wipe() { ctx.setTransform(1, 0, 0, 1, 0, 0); boxes.forEach(function (b) { ctx.clearRect(b[0], b[1], b[2], b[3]); }); boxes = []; }
    function show(v) { if (on !== v) { on = v; el.style.opacity = v ? '1' : '0'; } }
    function loop(now) {
      raf = 0;
      var f = o.view.focus;
      if (!f || o.held() || o.reduce) { stop(); return; }
      raf = requestAnimationFrame(loop);
      if (now - rest < 150) return;
      if (!list) { list = streams(o.geo(f), f.type === 'node' ? f.id : null); if (!list.length) { cancelAnimationFrame(raf); raf = 0; return; } show(true); }
      if (now - last < (o.coarse ? 30 : 12)) return;
      last = now; wipe();
      var d = o.dpr(); ctx.setTransform(d, 0, 0, d, 0, 0);
      boxes = comets(ctx, list, { t: (now - t0) / 1000, dark: o.dark(), size: o.coarse ? 0.92 : 1 }).map(function (b) { return [Math.floor(b[0] * d) - 1, Math.floor(b[1] * d) - 1, Math.ceil(b[2] * d) + 3, Math.ceil(b[3] * d) + 3]; });
    }
    function stop() { cancelAnimationFrame(raf); raf = 0; if (boxes.length) wipe(); list = null; show(false); key = cam = ''; }
    return {
      /** app 每画一帧调一次：选中变了就重新起步，相机动了就等它停稳 */
      frame: function () {
        var f = o.view.focus, c = o.cam;
        if (!f || o.reduce) { if (key) stop(); return; }
        var k = f.type + ':' + (f.id || (f.members ? Array.from(f.members).join() : '')), m = c.k + '|' + c.tx + '|' + c.ty + '|' + c.viewW + '|' + c.viewH;
        if (k !== key) { stop(); key = k; cam = m; rest = performance.now(); t0 = rest + 620; }          // 先让选中那一下的光收完
        else if (m !== cam) { cam = m; rest = performance.now(); if (list) { wipe(); list = null; show(false); t0 = Math.max(t0, rest + 150); } }
        if (!raf) raf = requestAnimationFrame(loop);
      },
      resize: function (w, h) { if (el.width !== w || el.height !== h) { el.width = w; el.height = h; } boxes = []; list = null; },
      stop: stop,
      state: function () { return { run: !!raf, on: on, streams: list ? list.length : 0 }; }
    };
  }

  MG.starlight = { SIDE: SIDE, tile: tile, spark: spark, dot: dot, createFx: createFx, streams: streams, comets: comets, createFlow: createFlow };
})(typeof window !== 'undefined' ? window : globalThis);
