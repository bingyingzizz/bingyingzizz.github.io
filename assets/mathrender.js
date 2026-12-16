/* ==========================================================================
   生成页的公式排版（2026-12 界面重设计 · AI 检索）
   --------------------------------------------------------------------------
   概念页 / 证明页 / 目录页里，公式以 LaTeX 原文写在页面上：
       <span class="mx">$…$</span>        行内
       <div class="mx mx-d">$$…$$</div>    块级
   这样不跑脚本的读者（抓取工具、AI agent、关了 JS 的人）读到的是干净的 LaTeX；
   跑脚本的浏览器在这里用 KaTeX 排版（输出 HTML + MathML，读屏照样能读）。
   构建期已经用同一个 KaTeX 校验过每一条公式（失败即构建失败），所以这里不会遇到坏公式；
   万一失败（throwOnError:false），保留原文，不留空白。

   ⚠️ 分批排版：all.html 这类大页有上千条公式，一口气排会卡住主线程几百毫秒。
      每批 ~12 ms 预算，用 requestAnimationFrame 接力；先排视口里的，再排其余的。
   ========================================================================== */
(function () {
  'use strict';
  var doc = document;
  if (!doc.querySelectorAll) return;

  function strip(t, display) {
    t = String(t || '').trim();
    if (display) return t.replace(/^\$\$/, '').replace(/\$\$$/, '');
    return t.replace(/^\$/, '').replace(/\$$/, '');
  }
  function one(el) {
    if (el.getAttribute('data-r')) return;
    var display = el.classList.contains('mx-d');
    var tex = strip(el.textContent, display);
    try {
      window.katex.render(tex, el, { displayMode: display, throwOnError: false, strict: false, output: 'htmlAndMathml' });
      el.setAttribute('data-tex', tex);           // 原文留在属性里：复制 / 查看源码时还在
      el.setAttribute('data-r', '1');
    } catch (e) { el.setAttribute('data-r', 'x'); }
  }
  function run() {
    if (!window.katex || !window.katex.render) return;   // 没加载到 KaTeX：保持原文
    var all = Array.prototype.slice.call(doc.querySelectorAll('.mx:not([data-r])'));
    if (!all.length) return;
    var vh = window.innerHeight || 800;
    var first = [], rest = [];
    for (var i = 0; i < all.length; i++) {
      var r = all[i].getBoundingClientRect();
      (r.bottom > -200 && r.top < vh + 400 ? first : rest).push(all[i]);
    }
    var queue = first.concat(rest), k = 0;
    var now = (window.performance && performance.now) ? function () { return performance.now(); } : Date.now;
    (function batch() {
      var t0 = now();
      while (k < queue.length && now() - t0 < 12) one(queue[k++]);
      if (k < queue.length) (window.requestAnimationFrame || setTimeout)(batch);
      else doc.documentElement.classList.add('mx-done');
    })();
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', run);
  else run();
})();
