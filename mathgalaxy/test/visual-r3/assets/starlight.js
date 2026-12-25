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

  MG.starlight = { SIDE: SIDE, tile: tile, spark: spark, createFx: createFx };
})(typeof window !== 'undefined' ? window : globalThis);
