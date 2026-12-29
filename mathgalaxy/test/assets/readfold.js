/* 可折叠的内容区：星图的节点与连线面板、概念独立页、证明独立页共用。
   内容一直在页面里：没有脚本时全部展开；收起后仍能被浏览器的页内查找找到并自动展开。
   状态只跟着当前这一个对象：换节点、换边、换语言都从全展开开始，不会串到别人身上。 */
(function (g) {
  'use strict';
  var doc = g.document; if (!doc) return;
  var FIND = 'onbeforematch' in doc.documentElement, MS = 240, EASE = 'cubic-bezier(.3,.7,.2,1)', seq = 0;
  var still = function () { return !!(g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches); };
  var kids = function (el, sel) { return [].filter.call(el.children, function (c) { return c.matches(sel); }); };
  var memo = { id: null, shut: {} }, keep = false;

  function hide(f) { f.body.setAttribute('hidden', FIND ? 'until-found' : ''); }
  function show(f) { f.body.removeAttribute('hidden'); if (!FIND && f.open && g.MGMath) g.MGMath.now(f.body); }   // 老浏览器收起时没有尺寸，换语言后可能漏排公式
  /** 开合。中途再点就从当前高度折返；很长的内容只动看得见的那一段 */
  function set(f, open, now) {
    if (f.open === open) return;
    var had = f.an ? f.body.getBoundingClientRect().height : -1;
    f.open = open; f.btn.setAttribute('aria-expanded', String(open)); f.sec.classList.toggle('fd-shut', !open);
    if (f.shut) { if (open) delete f.shut[f.key]; else f.shut[f.key] = 1; }
    if (f.an) { f.an.onfinish = null; f.an.cancel(); f.an = null; }
    show(f); f.body.style.overflow = '';
    if (now || still() || !f.body.animate) { if (!open) hide(f); return; }
    var full = Math.min(f.body.offsetHeight, g.innerHeight * 1.1), from = had >= 0 ? had : open ? 0 : full;
    f.body.style.overflow = 'clip';
    f.an = f.body.animate([{ height: from + 'px', opacity: open ? 0.2 : 1 }, { height: (open ? full : 0) + 'px', opacity: open ? 1 : 0 }], { duration: MS, easing: EASE });
    f.an.onfinish = function () { f.an = null; f.body.style.overflow = ''; if (!open) hide(f); };
  }
  /** 给一个区装上手柄：标题变成按钮，标题以外的内容原样移进同一个容器 */
  function make(sec, head, shut, used) {
    if (sec.mgFold) return;
    var rest = [], n; for (n = head.nextSibling; n; n = n.nextSibling) rest.push(n);
    if (!rest.some(function (x) { return x.nodeType === 1 || x.textContent.trim(); })) return;
    var body = doc.createElement('div'), btn = doc.createElement('button'), tri = doc.createElement('i');
    var key = head.textContent.replace(/[\d\s]+/g, ''); used[key] = (used[key] || 0) + 1; key += '#' + used[key];
    body.className = 'fd-b'; body.id = 'fd-' + (++seq); rest.forEach(function (x) { body.appendChild(x); }); sec.appendChild(body);
    btn.type = 'button'; btn.className = 'fd-t'; btn.setAttribute('aria-expanded', 'true'); btn.setAttribute('aria-controls', body.id);
    tri.className = 'fd-i'; tri.setAttribute('aria-hidden', 'true'); btn.appendChild(tri);
    if (head.querySelector('a,button')) btn.setAttribute('aria-label', head.textContent.trim());   // 标题里本来就有链接：手柄单独放在前面
    else while (head.firstChild) btn.appendChild(head.firstChild);
    head.insertBefore(btn, head.firstChild); sec.classList.add('fd');
    var f = sec.mgFold = body.mgFold = { sec: sec, btn: btn, body: body, open: true, key: key, shut: shut, an: null };
    btn.addEventListener('click', function () { set(f, !f.open); });
    body.addEventListener('beforematch', function () { set(f, true, true); });                    // 页内查找命中
    if (shut && shut[key]) set(f, false, true);
  }

  /** 星图面板：内容写进面板之后、画出来之前同步调用一次 */
  function panel(root, what) {
    var id = what.type + ':' + what.id, used = {}, en = !!(g.MG && g.MG.isEn);
    if (memo.id !== id || !keep) memo = { id: id, shut: {} };
    /* 连线自己的备注没有标题：补一个，和别的区一样能收 */
    kids(root, '.pn-arith ~ .pn-note:not(.pn-fallback)').forEach(function (note) {
      var sec = doc.createElement('div'), h = doc.createElement('h4'), pre = note.previousElementSibling;
      sec.className = 'pn-sec fd-note'; h.textContent = en ? 'Notes' : '说明 / 备注';
      root.insertBefore(sec, note); sec.appendChild(h);
      if (pre && pre.matches('.pn-fallback')) sec.appendChild(pre);
      sec.appendChild(note);
    });
    /* 插图是上一个区的图解，跟着它一起收 */
    kids(root, 'figure[data-v5-figure]').forEach(function (fig) { var p = fig.previousElementSibling; if (p && p.matches('.pn-sec')) p.appendChild(fig); });
    if (what.type === 'edge') [].forEach.call(root.querySelectorAll('details.pn-goal,details.pn-step'), function (d) { d.open = true; });
    kids(root, '.pn-sec').forEach(function (sec) {
      var steps = kids(sec, '.pn-step'), h = kids(sec, 'h4')[0];
      if (steps.length > 1) steps.forEach(function (st) {
        if (st.tagName === 'DETAILS') return;
        var t = kids(st, '.pn-step-title')[0], b = kids(st, '.pn-body')[0];
        if (!t && b) { t = doc.createElement('div'); t.className = 'pn-step-title'; while (st.firstChild !== b) t.appendChild(st.firstChild); st.insertBefore(t, b); }
        if (t && t.textContent.trim()) make(st, t, memo.shut, used);
      });
      if (h && !(sec.children.length === 2 && sec.lastElementChild.matches('.pn-none'))) make(sec, h, memo.shut, used);
    });
  }
  /** 独立页：概念页与证明页的每个内容区 */
  function page() {
    if (!doc.body.matches('.node-page,.proof-page') && !(doc.body.matches('.atlas-page') && doc.querySelector('main .pf-head'))) return;
    [].forEach.call(doc.querySelectorAll('main .col > .sec,main.wrap > .sec:not(.jump)'), function (sec) {
      var h = kids(sec, 'h2')[0], pf = kids(sec, '.proof'), used = {}; if (!h) return;
      if (!sec.querySelector(':scope > :not(h2):not(.links):not(.st-note)')) return;             // 「继续」只是几个链接，不是内容
      if (pf.length > 1) pf.forEach(function (p) { var l = kids(p, '.proof-label')[0]; if (l) make(p, l, null, used); });
      make(sec, h, null, used);
    });
  }
  /** 要去的地方在收起的区里（或就是那个区）：先展开 */
  function reveal(el) {
    var hit = false;
    for (var x = el; x && x !== doc.body; x = x.parentElement) {
      if (x.mgFold && !x.mgFold.open) { set(x.mgFold, true, true); hit = true; }
      if (x.tagName === 'DETAILS' && x !== el && !x.open) { x.open = true; hit = true; }
    }
    return hit;
  }
  function aim(hash) { var id = ''; try { id = decodeURIComponent(String(hash || '').slice(1)); } catch (e) { return null; } return id && id.indexOf('=') < 0 ? doc.getElementById(id) : null; }
  doc.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null, a = t && t.closest('a[href*="#"]'), el;
    if (t && t.closest('[data-read]')) { keep = true; setTimeout(function () { keep = false; }, 0); }   // 标记已读会重画同一个面板：别把刚收起的又摊开
    if (a && a.pathname === g.location.pathname && a.search === g.location.search && (el = aim(a.hash))) reveal(el);
  }, true);
  g.addEventListener('hashchange', function () { var el = aim(g.location.hash); if (el && reveal(el)) el.scrollIntoView(); });

  g.MGFold = { panel: panel, page: page, reveal: reveal };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', page);
  else page();
})(typeof window !== 'undefined' ? window : globalThis);
