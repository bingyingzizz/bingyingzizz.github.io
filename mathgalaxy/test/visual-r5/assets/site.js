/* ==========================================================================
   全站共用行为（首页 / 目录 / 概念 / 证明 / 研究 / 读图）。经典脚本，零依赖。
   --------------------------------------------------------------------------
   每一项都是增强：没有这个文件，所有链接、表单、页内锚点照常能用。
     ① 搜索面板（/ 或 Ctrl+K）与首页即时候选 —— 数据是构建期的 mathgalaxy/find.json
     ② 术语预览：鼠标停在概念链接上，取那一页的陈述放进小卡片
     ③ 换页过渡可打断，后退时方向相反
     ④ 足迹：看过的概念，和星图共用同一份（localStorage mathgalaxy.trail）
     ⑤ 页内目录高亮、返回时恢复阅读位置
   ========================================================================== */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var bar = doc.querySelector('.bar');
  var ROOT = (bar && bar.getAttribute('data-root')) || '';
  var http = /^https?:$/.test(location.protocol);
  var isEn = function () { return root.getAttribute('data-lang') === 'en'; };
  var T = function (zh, en) { return isEn() ? en : zh; };
  var el = function (tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  /* ------------------------------------------------ 顶栏：滚动后才有分隔线 */
  if (bar && 'IntersectionObserver' in window) {
    var mark = el('i'); mark.style.cssText = 'position:absolute;top:0;height:8px;width:1px';
    doc.body.prepend(mark);
    new IntersectionObserver(function (es) { bar.classList.toggle('on', !es[0].isIntersecting); }).observe(mark);
  }

  /* ------------------------------------------------ ④ 足迹 */
  var TRAIL = 'mathgalaxy.trail';
  function trail() { try { var a = JSON.parse(localStorage.getItem(TRAIL) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  var here = root.getAttribute('data-node');
  if (here) {
    try {
      var t = trail().filter(function (x) { return x && x !== here; });
      t.unshift(here);
      localStorage.setItem(TRAIL, JSON.stringify(t.slice(0, 24)));
    } catch (e) { /* 隐私模式：没有足迹而已 */ }
  }

  /* ------------------------------------------------ ① 搜索 */
  var DB = null, loading = null;
  function load() {
    if (DB || loading || !http) return loading || Promise.resolve();
    loading = fetch(ROOT + 'mathgalaxy/find.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j) return;
      DB = j;
      DB.by = {};
      j.n.forEach(function (n) { n.k = (n[1] + '\n' + n[2] + '\n' + n[6]).toLowerCase(); DB.by[n[0]] = n; });
    }).catch(function () {}).then(function () { loading = null; });
    return loading;
  }
  function search(q, max) {
    q = q.trim().toLowerCase();
    if (!q || !DB) return [];
    var ws = q.split(/\s+/), out = [];
    DB.n.forEach(function (n) {
      for (var i = 0; i < ws.length; i++) if (n.k.indexOf(ws[i]) < 0 && n[0].indexOf(ws[i]) < 0) return;
      var a = n[1].toLowerCase(), b = n[2].toLowerCase(), s;
      if (a === q || b === q) s = 0;
      else if (('\n' + n.k + '\n').indexOf('\n' + q + '\n') >= 0) s = 1;
      else if (a.indexOf(q) === 0 || b.indexOf(q) === 0) s = 2;
      else if (a.indexOf(q) >= 0 || b.indexOf(q) >= 0) s = 3;
      else s = 4;
      out.push([s, a.length, n]);
    });
    out.sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; });
    return out.slice(0, max).map(function (x) { return x[2]; });
  }
  var pageOf = function (n) { return ROOT + 'mathgalaxy/nodes/' + encodeURIComponent(n[0]) + (isEn() && n[5] ? '.en' : '') + '.html'; };
  var mapOf = function (n) { return ROOT + 'mathgalaxy/#n=' + encodeURIComponent(n[0]); };
  /** 候选列表：主链接去哪由 toMap 决定，另一条作为次要入口 */
  function fillRows(ul, rows, toMap) {
    rows.forEach(function (n, i) {
      var li = el('li', 'fd-row'), r = DB.r[n[4]] || [], a = el('a', 'fd-main'), m = el('a', 'fd-map');
      li.id = ul.id + '-' + i; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false');
      li.style.setProperty('--rc', r[3] || '');
      var en = isEn() && n[2];
      a.href = toMap ? mapOf(n) : pageOf(n);
      a.append(el('b', '', en ? n[2] : n[1]), el('span', '', [en ? n[1] : n[2], T(DB.t[n[3]][0], DB.t[n[3]][1]), T(r[1], r[2])].filter(Boolean).join(' · ')));
      m.href = toMap ? pageOf(n) : mapOf(n);
      m.textContent = toMap ? T('概念页', 'Page') : T('星图', 'Map');
      m.tabIndex = -1;
      li.append(a, m); ul.append(li);
    });
  }
  /** 上下键 / 回车 / Esc。返回重画函数 */
  function combo(input, ul, o) {
    var at = -1;
    input.setAttribute('role', 'combobox'); input.setAttribute('aria-controls', ul.id); input.setAttribute('aria-autocomplete', 'list');
    ul.setAttribute('role', 'listbox');
    /* 选中条跟着鼠标走（与键盘同一个选中项）；只在鼠标真的动了时才算，列表滚到指针下面不算 */
    ul.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' || !(e.movementX || e.movementY)) return;
      var l = e.target.closest && e.target.closest('.fd-row'), i = l ? [].indexOf.call(ul.querySelectorAll('.fd-row'), l) : -1;
      if (i >= 0 && i !== at) mark(i, true);
    });
    function mark(i, byMouse) {
      var ls = ul.querySelectorAll('.fd-row');
      if (!ls.length) { at = -1; input.removeAttribute('aria-activedescendant'); return; }
      at = i < -1 ? ls.length - 1 : i >= ls.length ? 0 : i;
      ls.forEach(function (l, j) { l.setAttribute('aria-selected', String(j === at)); });
      if (at >= 0) { input.setAttribute('aria-activedescendant', ls[at].id); if (!byMouse) ls[at].scrollIntoView({ block: 'nearest' }); }
      else input.removeAttribute('aria-activedescendant');
    }
    function draw() {
      var q = input.value.trim();
      ul.textContent = '';
      if (!q) { at = -1; if (o.empty) o.empty(ul); }
      else if (DB) {
        var rows = search(q, 12);
        fillRows(ul, rows, o.toMap);
        if (!rows.length) ul.append(el('li', 'fd-none', T('没有叫这个名字的概念。按回车到星图里搜正文。', 'No concept has this name. Press Enter to search the full text on the map.')));
        mark(o.auto && rows.length ? 0 : -1);
      }
      var open = ul.childNodes.length > 0;
      if (o.pop) { ul.hidden = !open; }
      input.setAttribute('aria-expanded', String(open));
    }
    input.addEventListener('focus', function () { var p = load(); if (p) p.then(function () { if (doc.activeElement === input) draw(); }); });
    var typing = false;                                    // 输入法选字期间不搜、不响应方向键与回车
    input.addEventListener('compositionstart', function () { typing = true; });
    input.addEventListener('compositionend', function () { typing = false; if (DB) draw(); });
    input.addEventListener('input', function (e) { if (typing || e.isComposing) return; if (DB) draw(); else { var p = load(); if (p) p.then(draw); } });
    input.addEventListener('keydown', function (e) {
      if (typing || e.isComposing || e.keyCode === 229) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (o.pop && ul.hidden) draw(); mark(at + (e.key === 'ArrowDown' ? 1 : -1)); }
      else if (e.key === 'Enter') {
        var l = at >= 0 && ul.querySelectorAll('.fd-row')[at];
        if (l) { e.preventDefault(); l.querySelector('a').click(); }
        else if (!o.pop && input.value.trim()) { e.preventDefault(); location.href = ROOT + 'mathgalaxy/#q=' + encodeURIComponent(input.value.trim()); }
      } else if (e.key === 'Escape' && o.pop && !ul.hidden) { e.preventDefault(); ul.hidden = true; input.setAttribute('aria-expanded', 'false'); }
    });
    return draw;
  }

  /* 面板 */
  var dlg = null, dlgInput, dlgDraw;
  function openFind() {
    if (!dlg) {
      dlg = el('dialog', 'find-dlg');
      dlg.innerHTML = '<div class="fd-top"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg>' +
        '<input type="search" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="fd-x"></button></div><ul class="fd-list" id="fd-list"></ul>';
      doc.body.append(dlg);
      dlgInput = dlg.querySelector('input');
      dlg.querySelector('.fd-x').addEventListener('click', function () { dlg.close(); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      dlgDraw = combo(dlgInput, dlg.querySelector('ul'), {
        auto: true,
        empty: function (ul) {
          if (!DB) return;
          var rows = trail().filter(function (id) { return id !== here && DB.by[id]; }).slice(0, 8).map(function (id) { return DB.by[id]; });
          if (rows.length) { ul.append(el('li', 'fd-h', T('最近看过', 'Recently viewed'))); fillRows(ul, rows, false); }
        }
      });
    }
    dlgInput.placeholder = T('概念名、英文名或别名', 'Name, Chinese name or alias');
    dlgInput.setAttribute('aria-label', dlgInput.placeholder);
    dlg.setAttribute('aria-label', T('搜索概念', 'Search concepts'));
    dlg.querySelector('.fd-x').textContent = T('关闭', 'Close');
    if (!dlg.open) dlg.showModal();
    dlgInput.select(); dlgInput.focus(); dlgDraw();
  }
  var canDlg = http && typeof HTMLDialogElement === 'function';
  doc.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-find]');
    if (!b || !canDlg || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); openFind();
  });
  var hero = doc.getElementById('landing-search');
  if (hero && http) {
    var pop = doc.getElementById('landing-pop');
    combo(hero, pop, { toMap: true, pop: true });
    hero.form.addEventListener('focusout', function (e) { if (!hero.form.contains(e.relatedTarget)) pop.hidden = true; });
    /* 点候选时不先失焦，否则列表在 click 之前就收掉了 */
    pop.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') e.preventDefault(); });
  }
  doc.addEventListener('keydown', function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
    if ((e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) {
      if (hero) { e.preventDefault(); hero.focus(); hero.select(); } else if (canDlg) { e.preventDefault(); openFind(); }
    }
  });

  /* ------------------------------------------------ ② 术语预览 */
  var fine = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;
  var cache = {}, peek = null, timer = 0, off = 0, cur = null;
  function hidePeek() { clearTimeout(timer); cur = null; if (peek) peek.classList.remove('on'); }
  function fetchPeek(url) {
    return cache[url] || (cache[url] = fetch(url).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), s = d.querySelector('.statement'), h1 = d.querySelector('h1');
      if (!s || !h1) return null;
      var name = h1.querySelector('.nm'), kind = d.querySelector('[data-type-name]');
      s.querySelectorAll('h2,.st-note').forEach(function (x) { x.remove(); });
      s.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id'); });
      return { title: (name || h1).innerHTML, kind: kind ? kind.textContent : '', body: s.innerHTML };
    }).catch(function () { return null; }));
  }
  function showPeek(a) {
    fetchPeek(a.href).then(function (p) {
      if (!p || cur !== a) return;
      if (!peek) {
        peek = el('div', 'peek'); peek.setAttribute('role', 'tooltip'); peek.id = 'mg-peek'; doc.body.append(peek);
        peek.addEventListener('mouseenter', function () { clearTimeout(off); });
        peek.addEventListener('mouseleave', function () { off = setTimeout(hidePeek, 120); });
      }
      peek.innerHTML = '<h4>' + p.title + '</h4>' + (p.kind ? '<p class="pk-t">' + p.kind + '</p>' : '') + p.body;
      if (window.MGMath) window.MGMath.now(peek);
      var r = a.getClientRects()[0] || a.getBoundingClientRect(), w = peek.offsetWidth, h = peek.offsetHeight;
      peek.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left - 14)) + 'px';
      peek.style.top = (r.bottom + h + 14 < innerHeight ? r.bottom + 7 : Math.max(8, r.top - h - 7)) + 'px';
      peek.classList.add('on');
    });
  }
  if (http) {
    var want = function (e) {
      var a = e.target.closest && e.target.closest('main a[href]');
      if (!a || a.closest('.sky,.btn,.toc') || a.hash && a.pathname === location.pathname) return null;
      return /\/nodes\/[^/]+\.html$/.test(a.pathname) ? a : null;
    };
    if (fine) {
      doc.addEventListener('mouseover', function (e) {
        var a = want(e);
        if (!a || a === cur) { if (a) clearTimeout(off); return; }
        clearTimeout(timer); clearTimeout(off); cur = a;
        timer = setTimeout(function () { showPeek(a); }, peek && peek.classList.contains('on') ? 90 : 320);
      });
      doc.addEventListener('mouseout', function (e) { if (cur && cur.contains(e.target) && !cur.contains(e.relatedTarget)) { clearTimeout(timer); off = setTimeout(hidePeek, 160); } });
    }
    doc.addEventListener('focusin', function (e) { var a = want(e); if (a && a.matches(':focus-visible')) { cur = a; clearTimeout(timer); timer = setTimeout(function () { showPeek(a); }, 320); } });
    doc.addEventListener('focusout', hidePeek);
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') hidePeek(); });
    addEventListener('scroll', hidePeek, { passive: true });
  }

  /* 首页的星空卡片（home.js）用同一份名字表与同一份预览缓存；公式库等真要用时才取 */
  var mathing = null;
  function math() {
    if (window.katex && window.MGMath) return Promise.resolve();
    return mathing || (mathing = new Promise(function (ok) {
      var css = el('link'); css.rel = 'stylesheet'; css.href = new URL(ROOT + 'assets/katex.min.css', location.href).href; doc.head.append(css);
      var add = function (f, then) { var s = el('script'); s.src = new URL(ROOT + 'assets/' + f, location.href).href; s.onload = then; s.onerror = ok; doc.head.append(s); };
      add('katex.min.js', function () { add('mathrender.js', ok); });
    }));
  }
  window.MGSite = { load: load, db: function () { return DB; }, peek: fetchPeek, math: math };

  /* ------------------------------------------------ ③ 换页过渡 */
  addEventListener('pagereveal', function (e) {
    var vt = e.viewTransition;
    if (!vt) return;
    vt.ready.catch(function () {});
    try {
      var act = window.navigation && navigation.activation;
      if (vt.types && act && act.navigationType === 'traverse' && act.from && act.entry.index < act.from.index) vt.types.add('back');
      else if (vt.types && act && act.from && /\/mathgalaxy\/(index\.html)?$/.test(new URL(act.from.url).pathname)) vt.types.add('open');
    } catch (err) { /* 方向只是锦上添花 */ }
    var stop = function () { try { vt.skipTransition(); } catch (err) {} };
    var evs = ['pointerdown', 'keydown', 'wheel', 'touchstart'];
    evs.forEach(function (n) { addEventListener(n, stop, { passive: true, capture: true }); });
    vt.finished.then(function () { evs.forEach(function (n) { removeEventListener(n, stop, true); }); }, function () {});
  });
  addEventListener('pageswap', hidePeek);

  /* ------------------------------------------------ 行内长公式：比一行还宽就在自己里面横向滚 */
  function fitInline() {
    var list = doc.querySelectorAll('main .katex'), wide = [], room = (doc.querySelector('main') || doc.body).clientWidth - 24;
    for (var i = 0; i < list.length; i++) {
      var k = list[i];
      if (k.classList.contains('mg-wide') || k.closest('.katex-display,.mx-d,.math-block,.katex-block')) continue;
      var r = k.getClientRects(), w = 0;
      for (var j = 0; j < r.length; j++) w = Math.max(w, r[j].width);
      var b = k.querySelectorAll('.base');
      for (j = 0; j < b.length; j++) w = Math.max(w, b[j].offsetWidth);
      if (w > room * .8) { var h = k.closest('p,li,dd,td,div,h1,h2,h3'); if (h && w > h.clientWidth) wide.push(k); }
    }
    wide.forEach(function (k) { k.classList.add('mg-wide'); });
  }
  if (innerWidth < 900) {
    doc.addEventListener('mg:math', fitInline);
    addEventListener('load', fitInline);
  }

  /* ------------------------------------------------ ⑤ 页内目录 + 阅读位置 */
  /* 论文目录是 <details>：宽屏放在侧栏里，一直展开 */
  var pnav = doc.querySelector('.paper-nav details');
  if (pnav && innerWidth > 1080) pnav.open = true;
  var toc = doc.querySelector('.toc,.paper-nav');
  if (toc && 'IntersectionObserver' in window) {
    var links = [].slice.call(toc.querySelectorAll('a[href^="#"]')), secs = [];
    links.forEach(function (a) { var s = doc.getElementById(decodeURIComponent(a.hash.slice(1))); if (s) secs.push([s, a]); });
    var spy = function () {
      var best = null;
      secs.forEach(function (x) { if (x[0].getBoundingClientRect().top < innerHeight * .32) best = x[1]; });
      links.forEach(function (a) { if (a === best) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    };
    var tick = 0;
    addEventListener('scroll', function () { if (!tick) tick = requestAnimationFrame(function () { tick = 0; spy(); }); }, { passive: true });
    spy();
  }
  /* 浏览器自己会恢复滚动；但公式是进页后才排版的，页面高度会变。
     所以离开时记下「视口顶上是哪一段、差多少」，返回时等公式排完再对齐一次。 */
  var KEY = 'mg.pos:' + location.pathname;
  function anchorNow() {
    var list = doc.querySelectorAll('main p,main li,main h1,main h2,main h3,main .mx-d,main .math-block');
    for (var i = 0; i < list.length; i++) { var r = list[i].getBoundingClientRect(); if (r.height && r.bottom > 70) return [i, Math.round(r.top), Math.round(scrollY)]; }
    return null;
  }
  addEventListener('pagehide', function () { try { var a = scrollY > 40 && anchorNow(); if (a) sessionStorage.setItem(KEY, JSON.stringify(a)); else sessionStorage.removeItem(KEY); } catch (e) {} });
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (nav && (nav.type === 'back_forward' || nav.type === 'reload') && doc.querySelector('.mx')) {
    var pos = null; try { pos = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
    if (pos) {
      var moved = false, quit = function () { moved = true; };
      ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (n) { addEventListener(n, quit, { once: true, passive: true }); });
      doc.addEventListener('mg:math', function () {
        if (moved) return;
        var e = doc.querySelectorAll('main p,main li,main h1,main h2,main h3,main .mx-d,main .math-block')[pos[0]];
        if (e) scrollBy(0, e.getBoundingClientRect().top - pos[1]);
      }, { once: true });
    }
  }
})();
