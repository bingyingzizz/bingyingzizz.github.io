/* ==========================================================================
   研究页的两件小事（没有它，所有链接照常打开）：
     ① 星座与条目互相点亮：指着一篇，亮起它和它引用 / 被引用的几篇；
     ② PDF 就地阅读：在页面上展开阅读层，关掉就回到刚才的位置。
        浏览器不能内嵌 PDF（多数手机）时不拦，照常打开原链接。
   ========================================================================== */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var T = function (zh, en) { return root.getAttribute('data-lang') === 'en' ? en : zh; };

  [].forEach.call(doc.querySelectorAll('.programme'), function (prog) {
    var box = prog.querySelector('.cons');
    if (!box) return;
    function on(k) {
      box.classList.toggle('lit', !!k);
      var near = {}; near[k] = 1;
      box.querySelectorAll('path').forEach(function (p) { var a = p.dataset.a, b = p.dataset.b, h = a === k || b === k; p.classList.toggle('on', h); if (h) near[a] = near[b] = 1; });
      box.querySelectorAll('a').forEach(function (a) { a.classList.toggle('on', !!near[a.dataset.p]); });
      prog.querySelectorAll('.paper').forEach(function (p) { p.classList.toggle('near', !!k && p.dataset.p === k); });
    }
    ['mouseover', 'focusin'].forEach(function (n) { box.addEventListener(n, function (e) { var a = e.target.closest('a'); on(a ? a.dataset.p : ''); }); });
    ['mouseleave', 'focusout'].forEach(function (n) { box.addEventListener(n, function () { on(''); }); });
  });

  if (!navigator.pdfViewerEnabled || typeof HTMLDialogElement !== 'function' || innerWidth < 700) return;
  var dlg = null, from = null;
  function shut() { if (dlg && dlg.open) dlg.close(); }
  function read(a) {
    if (!dlg) {
      dlg = doc.createElement('dialog'); dlg.className = 'pdf-dlg';
      dlg.innerHTML = '<div class="pdf-top"><b></b><a class="btn" target="_blank" rel="noopener"></a><button type="button" class="btn"></button></div><iframe></iframe>';
      doc.body.appendChild(dlg);
      dlg.querySelector('button').addEventListener('click', shut);
      dlg.addEventListener('click', function (e) { if (e.target === dlg) shut(); });
      dlg.addEventListener('close', function () {
        root.classList.remove('reading-pdf');
        var f = dlg.querySelector('iframe'); setTimeout(function () { if (!dlg.open) f.removeAttribute('src'); }, 260);
        if (history.state && history.state.pdf) history.back();
        if (from) from.focus({ preventScroll: true });
      });
    }
    from = a;
    var t = T(a.getAttribute('data-pdf') || a.textContent, a.getAttribute('data-pdf-en') || a.textContent);
    dlg.querySelector('b').textContent = t; dlg.setAttribute('aria-label', t);
    var out = dlg.querySelector('a'); out.href = a.href; out.textContent = T('在新标签页打开', 'Open in a new tab');
    dlg.querySelector('button').textContent = T('关闭', 'Close');
    var f = dlg.querySelector('iframe'); f.title = t; f.src = a.href;
    root.classList.add('reading-pdf');
    dlg.showModal();
    history.pushState({ pdf: 1 }, '');                 // 浏览器后退 = 关掉阅读层
  }
  addEventListener('popstate', shut);
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href$=".pdf"]');
    if (!a || a.target || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); read(a);
  });
})();
