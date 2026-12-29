# 用 Yoneda 引理把截面函子化为逐对象求值
`imp.presheaf-representable-acyclic` · 推出 · strong 边 · 根 `../`

`def.presheaf-valued` 取值一般的预层与层 + `lem.yoneda` 米田引理 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `def.sheaf-cohomology` 层上同调 + `prop.cohomology-as-ext` 上同调就是 Ext + `prop.presheaf-free-projective` 可表自由阿贝尔预层投射 + `prop.ext-projective-vanishes` 投射对象没有高次 Ext → `prop.presheaf-representable-acyclic` 预层在可表示对象上没有高次上同调

换，限制映射保持各对象处的核，也诱导商群之间的映射。逐对象的核与余核因此构成预层，其泛性质由各对象处的唯一分解保证。故求值于 $X$ 正合。

> 续见 proofs/imp.presheaf-representable-acyclic.3.md
