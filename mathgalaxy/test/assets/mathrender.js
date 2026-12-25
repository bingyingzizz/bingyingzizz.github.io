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
      var linkedTex=el.getAttribute('data-mg-linked-tex'), links=el.getAttribute('data-mg-part-links');
      var done=false;
      if(linkedTex && links){
        try{
          var records=JSON.parse(links), allowed=Object.create(null);
          if(Array.isArray(records)&&records.length&&records.every(function(l){
            return l && /^[A-Za-z0-9._-]+$/.test(l.target) &&
              /^(?:(?:\.\.?\/)*nodes\/|(?:\.\.?\/)+|)[A-Za-z0-9._-]+(?:\.en)?\.html$/.test(l.href);
          })){
            records.forEach(function(l){allowed[l.href]=l.target;});
            window.katex.render(linkedTex,el,{displayMode:display,throwOnError:true,strict:false,output:'htmlAndMathml',
              trust:function(c){return c.command==='\\href'&&Object.prototype.hasOwnProperty.call(allowed,c.url);}});
            var anchors=el.querySelectorAll('a[href]');
            if(anchors.length===records.length && Array.prototype.every.call(anchors,function(a){
              return Object.prototype.hasOwnProperty.call(allowed,a.getAttribute('href'));
            })){
              anchors.forEach(function(a){a.setAttribute('data-xlink',allowed[a.getAttribute('href')]);a.classList.add('mg-formula-part');});
              var annotation=el.querySelector('annotation');if(annotation)annotation.textContent=tex;
              done=true;
            }
          }
        }catch(e){done=false;}
      }
      if(!done) window.katex.render(tex, el, { displayMode: display, throwOnError: false, strict: false, output: 'htmlAndMathml' });
      el.setAttribute('data-tex', tex);           // 原文留在属性里：复制 / 查看源码时还在
      el.setAttribute('data-r', '1');
    } catch (e) { el.setAttribute('data-r', 'x'); }
  }
  function run() {
    if (!window.katex || !window.katex.render) return;   // 没加载到 KaTeX：保持原文
    /* 只排当前显示的那种语言（隐藏的没有尺寸）；切语言时 mg:lang 再跑一次 */
    var all = Array.prototype.filter.call(doc.querySelectorAll('.mx:not([data-r])'), function (el) {
      return el.getClientRects().length > 0 || el.closest('details:not([open])');
    });
    if (!all.length) return done();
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
      else done();
    })();
  }
  function done() {
    doc.documentElement.classList.add('mx-done');
    try { doc.dispatchEvent(new CustomEvent('mg:math')); } catch (e) { /* 老浏览器：只是少一次位置校正 */ }
  }
  /** 立刻排完一小块（术语预览卡用） */
  window.MGMath = { now: function (box) {
    if (window.katex) Array.prototype.forEach.call(box.querySelectorAll('.mx:not([data-r])'), one);
  } };
  doc.addEventListener('mg:lang', run);
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', run);
  else run();
})();
