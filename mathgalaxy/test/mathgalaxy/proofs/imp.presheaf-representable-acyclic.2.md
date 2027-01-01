# 用 Yoneda 引理把截面函子化为逐对象求值
`imp.presheaf-representable-acyclic` · 推出 · strong 边 · 根 `../`

`def.presheaf-valued` 取值一般的预层与层 + `lem.yoneda` 米田引理 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `def.sheaf-cohomology` 层上同调 + `prop.cohomology-as-ext` 上同调就是 Ext + `prop.presheaf-free-projective` 可表自由阿贝尔预层投射 + `prop.ext-projective-vanishes` 投射对象没有高次 Ext + `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限 → `prop.presheaf-representable-acyclic` 预层在可表示对象上没有高次上同调

由 $P$ 逐点给出，故这是阿贝尔群同构。由 `thm.functor-category-pointwise-limits`，阿贝尔预层的核、余核逐对象计算。故求值于 $X$ 正合。

> 续见 proofs/imp.presheaf-representable-acyclic.3.md
