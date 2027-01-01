# 用 Yoneda 引理把截面函子化为逐对象求值
`imp.presheaf-representable-acyclic` · 推出 · strong 边 · 根 `../`

`def.presheaf-valued` 取值一般的预层与层 + `lem.yoneda` 米田引理 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `def.sheaf-cohomology` 层上同调 + `prop.cohomology-as-ext` 上同调就是 Ext + `prop.presheaf-free-projective` 可表自由阿贝尔预层投射 + `prop.ext-projective-vanishes` 投射对象没有高次 Ext + `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限 → `prop.presheaf-representable-acyclic` 预层在可表示对象上没有高次上同调

**同一正合性的 Ext 表述。** 由 `prop.cohomology-as-ext`，上式左边是 $\operatorname{Ext}^n(\mathbb Z[h_X],M)$。因为从 $\mathbb Z[h_X]$ 出发的 Hom 函子正是求值，`prop.presheaf-free-projective` 将这一正合性表述为源对象投射，正次消失随即是 `prop.ext-projective-vanishes` 的特例。
