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
    /* 选中的黑边：还是黑的骨架，只是里头装着夜空 —— 色差压到最低，不会一段蓝一段白 */
    ink: { base: ['#090c1f', '#151d4d', '#0c1236', '#1d1542'], facet: ['120,146,255', '96,170,255', '170,150,255', '210,222,255'],
      facetA: [0.03, 0.12], star: ['255,255,255', '196,214,255', '255,226,170'], starA: 1 },
    /* 深底上：冰白水晶，棱面里透蓝金 */
    dark: { base: ['#dfe8ff', '#a9bdff', '#eef3ff', '#c3b4ff'], facet: ['86,118,232', '120,224,255', '255,255,255', '246,206,128'],
      facetA: [0.12, 0.42], star: ['255,255,255', '255,255,255', '255,236,190'], starA: 1 }
  };
  var cache = Object.create(null);

  function tile(o) {
    o = o || {};
    var scale = o.scale || 2, key = (o.dark ? 'd' : o.ink ? 'i' : 'l') + scale + (o.starsOnly ? 's' : '');
    if (cache[key]) return cache[key];
    var S = SKIN[o.dark ? 'dark' : o.ink ? 'ink' : 'light'], r = rng(20261225);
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
  /* ------------------------------------------------------------ \u6D41\u52A8\u7684\u6750\u8D28
     \u9009\u4E2D\u7684\u9AA8\u67B6\u81EA\u5DF1\u5C31\u662F\u4E00\u6BB5\u88C5\u7740\u591C\u7A7A\u7684\u6C34\u6676\uFF1A\u7EB9\u7406\u3001\u661F\u70B9\u548C\u4E00\u9053\u67D4\u5149\u6CBF\u63A8\u5BFC\u65B9\u5411\u6162\u6162\u6D41 \u2014\u2014
     \u4ECE\u524D\u63D0\u51FA\u6765\uFF0C\u5728\u6C47\u5408\u5904\u5E76\u6210\u4E00\u80A1\uFF0C\u843D\u8FDB\u7ED3\u8BBA\u3002\u7EBF\u7684\u4F4D\u7F6E\u3001\u7C97\u7EC6\u3001\u989C\u8272\u90FD\u4E0D\u53D8\uFF0C\u52A8\u7684\u53EA\u6709\u91CC\u9762\u3002
     \u51E0\u4F55\u76F4\u63A5\u7528 renderer.focusFlow\uFF08\u548C\u9759\u6001\u90A3\u6761\u9010\u70B9\u76F8\u540C\uFF09\uFF0C\u4E00\u6B21\u753B\u5B8C\uFF1B\u76F8\u673A\u4E00\u52A8\u5C31\u5148\u4EA4\u8FD8\u7ED9\u9759\u6001\u586B\u5145\u3002 */
  var VS = 'attribute vec2 p;attribute vec4 q;attribute float o;uniform vec2 V;varying vec4 k;varying float e;varying vec2 c;void main(){k=q;e=o;c=p;gl_Position=vec4(p.x/V.x*2.-1.,1.-p.y/V.y*2.,0.,1.);}';
  var FS = ['precision highp float;varying vec4 k;varying float e;varying vec2 c;uniform float T,D,X;',
    'float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}',
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
    /* \u4E00\u5C42\u661F\uFF1A\u6CBF\u7EBF\u6BCF s \u50CF\u7D20\u4E00\u683C\uFF0C\u683C\u91CC\u6700\u591A\u4E00\u9897\uFF1Ba = \u7A00\u758F\u7A0B\u5EA6 */
    'float st(vec2 u,float s,float a,float r){float i=floor(u.x/s),z=h(vec2(i,s*7.));if(z<a)return 0.;vec2 g=vec2(u.x-(i+.25+.5*h(vec2(i,3.)))*s,u.y-(h(vec2(i,9.))-.5)*k.y*1.1);float b=.55+.45*sin(T*(1.1+z*1.7)+z*40.);return exp(-dot(g,g)/(r*r))*b;}',
    'const float L=300.,W=44.;',
    'void main(){',
    /* \u6C47\u5165\uFF1Ae<0 = \u7ED3\u8BBA\u90A3\u9897\u661F\u5916\u9762\u7684\u4E00\u5708\u5149\uFF0C\u6BCF\u9053\u5149\u5230\u4E86\u5C31\u4EAE\u4E00\u4E0B */
    ' if(e<0.){float r=length(k.xy),a=smoothstep(k.z-1.,k.z+.5,r)*exp(-max(0.,r-k.z)/(k.w*.30))*smoothstep(k.w+k.z,k.w*.5+k.z,r);float f=fract(T*W/L),u=.30+.70*exp(-f*4.5)*smoothstep(0.,.03,f)+.25*smoothstep(.86,1.,f);vec3 g=D>.5?vec3(.80,.87,1.):e<-1.5?vec3(.93,.36,.55):vec3(.30,.40,.95);a*=u*(D>.5?.62:.44)*X;gl_FragColor=vec4(g*a,a);return;}',
    ' float s=k.x+T*W,v=k.z*k.y;',
    ' float f=n(vec2(s*.021,v*.10))*.65+n(vec2(s*.067+9.,v*.25+4.))*.35;',
    ' vec3 A,B,C,S;if(D>.5){A=vec3(.90,.93,1.);B=vec3(.60,.69,1.);C=vec3(.80,.72,1.);S=vec3(1.);}else{A=vec3(.030,.040,.105);B=vec3(.100,.135,.390);C=vec3(.175,.090,.320);S=vec3(.90,.94,1.);}',
    ' if(e>.5){A=D>.5?vec3(1.,.62,.72):vec3(.80,.18,.36);B=D>.5?vec3(1.,.44,.60):vec3(.60,.08,.28);C=vec3(.95,.45,.62);S=vec3(1.,.95,.96);}',
    ' vec3 m=mix(A,B,smoothstep(.38,.78,f));m=mix(m,C,smoothstep(.62,.9,n(vec2(s*.013+30.,1.)))*.6);',
    /* \u5706\u6DA6\u7684\u4F53\u79EF\uFF1A\u4E0A\u7F18\u53D7\u5149\u3001\u4E0B\u7F18\u6536\u6697 */
    ' m*=1.-.22*k.z*k.z;m+=S*(D>.5?.0:.07)*smoothstep(.1,-.75,k.z)*smoothstep(-1.,-.6,k.z);',
    /* \u4E00\u9053\u67D4\u5149\uFF1A\u524D\u6CBF\u6E05\u695A\u3001\u540E\u9762\u62D6\u5F97\u5F88\u957F\uFF0C\u9760\u8FD1\u7ED3\u8BBA\u518D\u805A\u4E00\u70B9 */
    ' float w=fract(s/L),l=smoothstep(0.,.035,w)*exp(-w*5.2),near=1.+.7*exp(-k.x/60.);',
    ' m=mix(m,S,clamp(l*(.40+.45*f)*near*mix(.35,1.,smoothstep(6.,34.,k.x)),0.,.82)*(D>.5?.95:.42));',
    ' if(D>.5)m*=1.-.24*(1.-l)*smoothstep(.45,.75,f);',
    ' float t=st(vec2(s,v),11.,.42,1.05)*.85+st(vec2(s+5.,v),27.,.35,1.75);',
    ' m+=(D>.5?vec3(-.42,-.30,.0):S)*t*(D>.5?.8:.95)*(1.+l);',
    ' gl_FragColor=vec4(clamp(m,0.,1.),1.)*X;}'].join('\n');

  function meshOf(geo) {
    var a = [];
    function v(x, y, d, hw, s, z, o) { a.push(x, y, d, hw, s, z, o); }
    geo.hubs.forEach(function (h) {
      var R = 34 + h.r * 0.9, S = h.r + R, o = h.tone ? -2 : -1;
      [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(function (c) { v(h.x + c[0] * S, h.y + c[1] * S, c[0] * S, c[1] * S, h.r + 1, R, o); });
    });
    geo.bones.forEach(function (b) {
      var p = b.pts, w = b.hw, n = p.length, i, d = b.rest + b.len, run = 0, prev = null;
      if (b.both && n === 2) {                                  // \u7B49\u4EF7\uFF1A\u4E24\u5934\u90FD\u662F\u7ED3\u8BBA\uFF0C\u5149\u4ECE\u4E2D\u95F4\u5F80\u4E24\u8FB9\u8D70
        var P = [], H = []; for (i = 0; i <= 24; i++) { P.push({ x: p[0].x + (p[1].x - p[0].x) * i / 24, y: p[0].y + (p[1].y - p[0].y) * i / 24 }); H.push(w[0]); } p = P; w = H; n = 25;
      }
      for (i = 0; i < n; i++) {
        var a0 = p[Math.max(0, i - 1)], a1 = p[i], a2 = p[Math.min(n - 1, i + 1)];
        if (i) run += Math.hypot(a1.x - a0.x, a1.y - a0.y);
        var ux = a1.x - a0.x, uy = a1.y - a0.y, vx = a2.x - a1.x, vy = a2.y - a1.y, lu = Math.hypot(ux, uy), lv = Math.hypot(vx, vy);
        if (!lu) { ux = vx; uy = vy; lu = lv; } if (!lv) { vx = ux; vy = uy; lv = lu; }
        if (!lu) continue;
        ux /= lu; uy /= lu; vx /= lv; vy /= lv;
        var mx = -(uy + vy), my = ux + vx, ml = Math.hypot(mx, my) || 1; mx /= ml; my /= ml;
        var h = w[i] / Math.max(0.5, mx * -vy + my * vx), dd = b.both ? Math.min(run, d - run) : d - run;
        var c = [a1.x + mx * h, a1.y + my * h, a1.x - mx * h, a1.y - my * h, dd, w[i]];
        if (prev) {
          v(prev[0], prev[1], prev[4], prev[5], 1, 0, b.tone); v(prev[2], prev[3], prev[4], prev[5], -1, 0, b.tone); v(c[0], c[1], dd, w[i], 1, 0, b.tone);
          v(c[0], c[1], dd, w[i], 1, 0, b.tone); v(prev[2], prev[3], prev[4], prev[5], -1, 0, b.tone); v(c[2], c[3], dd, w[i], -1, 0, b.tone);
        }
        prev = c;
      }
    });
    geo.heads.forEach(function (q) {
      var cs = Math.cos(q.angle), sn = Math.sin(q.angle), z = q.size;
      function pt(x, y) { v(q.x + x * cs - y * sn, q.y + x * sn + y * cs, q.d - x, z * 0.42, y / (z * 0.42), 0, q.tone); }
      pt(0, 0); pt(-z, z * 0.42); pt(-z * 0.72, 0); pt(0, 0); pt(-z * 0.72, 0); pt(-z, -z * 0.42);
    });
    return new Float32Array(a);
  }
  function createFlow(o) {
    var el = o.el, gl = null, dead = false, u = null, count = 0, raf = 0, key = '', cam = '', rest = 0, last = 0, on = false, t0 = performance.now(), born = 0;
    function setup() {
      if (gl || dead) return !!gl;
      try { gl = el.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: 'low-power' }); } catch (e) { gl = null; }
      if (!gl) { dead = true; return false; }
      function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }
      try {
        var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
        ['p', 'q', 'o'].forEach(function (n, i) { gl.bindAttribLocation(pr, i, n); }); gl.linkProgram(pr); gl.useProgram(pr);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        [[0, 2, 0], [1, 4, 8], [2, 1, 24]].forEach(function (a) { gl.enableVertexAttribArray(a[0]); gl.vertexAttribPointer(a[0], a[1], gl.FLOAT, false, 28, a[2]); });
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        u = {}; ['V', 'T', 'D', 'X'].forEach(function (n) { u[n] = gl.getUniformLocation(pr, n); });
      } catch (e) { console.warn('[\u6570\u5B66\u661F\u56FE] \u6D41\u52A8\u6750\u8D28\u4E0D\u53EF\u7528\uFF0C\u4FDD\u7559\u9759\u6001\u586B\u5145\uFF1A', e.message); gl = null; dead = true; return false; }
      return true;
    }
    el.addEventListener('webglcontextlost', function (e) { e.preventDefault(); gl = null; count = 0; show(false); });
    function show(v) { if (on !== v) { on = v; el.style.opacity = v ? '1' : '0'; } }
    function loop(now) {
      raf = 0;
      var f = o.view.focus;
      if (!f || o.held() || o.reduce || dead) { stop(); return; }
      raf = requestAnimationFrame(loop);
      if (now - rest < 140 || now - last < (o.coarse ? 30 : 15)) return;
      if (!count) {
        if (!setup()) { cancelAnimationFrame(raf); raf = 0; return; }
        var m = meshOf(o.geo(f)); count = m.length / 7;
        if (!count) { cancelAnimationFrame(raf); raf = 0; return; }
        gl.bufferData(gl.ARRAY_BUFFER, m, gl.DYNAMIC_DRAW); born = now; show(true);
      }
      last = now;
      gl.viewport(0, 0, el.width, el.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(u.V, o.cam.viewW, o.cam.viewH); gl.uniform1f(u.T, ((now - t0) / 1000) % 3000); gl.uniform1f(u.D, o.dark() ? 1 : 0); gl.uniform1f(u.X, 1);
      gl.drawArrays(gl.TRIANGLES, 0, count);
    }
    function stop() { cancelAnimationFrame(raf); raf = 0; count = 0; show(false); key = cam = ''; }
    return {
      /** app \u6BCF\u753B\u4E00\u5E27\u8C03\u4E00\u6B21\uFF1A\u9009\u4E2D\u53D8\u4E86\u5C31\u91CD\u65B0\u8D77\u6B65\uFF0C\u76F8\u673A\u52A8\u4E86\u5C31\u7B49\u5B83\u505C\u7A33\uFF08\u8FD9\u671F\u95F4\u7531\u9759\u6001\u586B\u5145\u9876\u7740\uFF0C\u540C\u4E00\u6761\u7EBF\u3001\u540C\u4E00\u79CD\u6750\u8D28\uFF09 */
      frame: function () {
        var f = o.view.focus, c = o.cam;
        if (!f || o.reduce || dead) { if (key) stop(); return; }
        var k = f.type + ':' + (f.id || (f.members ? Array.from(f.members).join() : '')) + '|' + (o.epoch ? o.epoch() : ''), m = c.k + '|' + c.tx + '|' + c.ty + '|' + c.viewW + '|' + c.viewH;
        if (k !== key) { stop(); key = k; cam = m; rest = performance.now() + 420; }          // \u5148\u8BA9\u9009\u4E2D\u90A3\u4E00\u4E0B\u7684\u5149\u6536\u5B8C
        else if (m !== cam) { cam = m; rest = Math.max(rest, performance.now()); if (count) { count = 0; el.style.transition = 'none'; show(false); void el.offsetWidth; el.style.transition = ''; } }
        if (!raf) raf = requestAnimationFrame(loop);
      },
      resize: function (w, h) { if (el.width !== w || el.height !== h) { el.width = w; el.height = h; } count = 0; },
      stop: stop,
      state: function () { return { run: !!raf, on: on, tris: count / 3, gl: !!gl, dead: dead }; }
    };
  }

  /* ------------------------------------------------------------ \u661F\u8292\uFF1A\u7B5B\u9009\u8BA9\u661F\u70B9\u51FA\u73B0 / \u6D88\u5931\u7684\u90A3\u4E00\u4E0B
     \u51FA\u73B0\uFF1A\u5148\u4E00\u70B9\u6838\u4EAE\u8D77\u6765\uFF0C\u661F\u8292\u5F20\u5F00\uFF0C\u518D\u6536\u6210\u4E00\u9897\u661F\uFF1B\u6D88\u5931\uFF1A\u661F\u8292\u6536\u62E2\u3001\u95EA\u4E00\u4E0B\u3001\u6DE1\u53BB\u3002
     \u53EA\u5728\u53EF\u89C1\u96C6\u5408\u771F\u7684\u53D8\u4E86\u7684\u65F6\u5019\u6492\uFF08app \u6BD4\u5BF9\u524D\u540E\u4E24\u4EFD\u540D\u5355\uFF09\uFF0C\u5E73\u79FB\u7F29\u653E\u4E0D\u4F1A\u89E6\u53D1\uFF1B\u540C\u65F6\u5728\u573A\u7684\u6709\u4E0A\u9650\uFF0C\u6ED1\u6746\u62D6\u5F97\u518D\u5FEB\u4E5F\u4E0D\u5806\u79EF\u3002 */
  var MAX = 150;
  function twinkle(o) {
    var el = null, g = null, list = [], raf = 0, boxes = [];
    function size() {
      var b = o.base(), d = o.dpr();
      if (!el) { el = document.createElement('canvas'); el.id = 'layer-spark'; el.setAttribute('aria-hidden', 'true'); b.parentNode.insertBefore(el, b.nextSibling); g = el.getContext('2d'); }
      if (el.width !== b.width || el.height !== b.height) { el.width = b.width; el.height = b.height; }
      return d;
    }
    function wipe() { g.setTransform(1, 0, 0, 1, 0, 0); boxes.forEach(function (b) { g.clearRect(b[0], b[1], b[2], b[2]); }); boxes = []; }
    function loop(now) {
      raf = 0; if (!g) return;
      wipe();
      if (o.held()) { list = []; return; }
      var d = o.dpr(), dark = o.dark(), sp = spark({ dark: dark }), c = o.cam;
      g.setTransform(d, 0, 0, d, 0, 0);
      list = list.filter(function (s) { return now - s.t < s.ms; });
      list.forEach(function (s) {
        var t = (now - s.t) / s.ms; if (t < 0) return;
        var p = c.toScreen(s.x, s.y), r, a;
        if (s.on) { r = (s.r + 9) * (t < 0.4 ? 0.25 + 0.75 * Math.sin(t / 0.4 * 1.5708) : 1 - 0.55 * (t - 0.4) / 0.6); a = t < 0.25 ? t / 0.25 : 1 - Math.pow((t - 0.25) / 0.75, 1.6); }
        else { r = (s.r + 8) * (t < 0.35 ? 0.9 - 0.55 * t / 0.35 : 0.35 + 0.65 * Math.sin((t - 0.35) / 0.65 * 3.1416)); a = t < 0.35 ? 0.35 + 0.65 * t / 0.35 : 1 - (t - 0.35) / 0.65; }
        if (r < 0.5 || a <= 0.01) return;
        g.globalAlpha = a; g.drawImage(sp, p.x - r, p.y - r, r * 2, r * 2);
        if (s.color) { g.globalAlpha = a * 0.9; g.fillStyle = s.color; g.beginPath(); g.arc(p.x, p.y, s.r * (s.on ? Math.min(1, t * 2.2) : Math.max(0, 1 - t * 1.5)), 0, 6.2832); g.fill(); }
        boxes.push([Math.floor((p.x - r) * d) - 2, Math.floor((p.y - r) * d) - 2, Math.ceil(r * 2 * d) + 5]);
      });
      g.globalAlpha = 1;
      if (list.length) raf = requestAnimationFrame(loop);
    }
    return {
      /** stars = [{x, y\uFF08\u4E16\u754C\u5750\u6807\uFF09, r, color, on}] */
      burst: function (stars) {
        if (o.reduce || o.held() || !stars.length) return;
        size();
        var room = MAX - list.length, now = performance.now(), n = Math.min(room, stars.length), step = stars.length / Math.max(1, n);
        for (var i = 0; i < n; i++) { var s = stars[Math.floor(i * step)]; list.push({ x: s.x, y: s.y, r: s.r, color: s.color, on: s.on, t: now + (i * 37 % 90), ms: s.on ? 460 : 400 }); }
        if (!raf) raf = requestAnimationFrame(loop);
      },
      state: function () { return { n: list.length, run: !!raf }; }
    };
  }

  MG.starlight = { SIDE: SIDE, tile: tile, spark: spark, dot: dot, createFx: createFx, streams: streams, comets: comets, createFlow: createFlow, twinkle: twinkle };
})(typeof window !== 'undefined' ? window : globalThis);
