# 用 Yoneda 引理把截面函子化为逐对象求值
`imp.presheaf-representable-acyclic` · 推出 · strong 边 · 根 `../`

`def.presheaf-valued` 取值一般的预层与层 + `lem.yoneda` 米田引理 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `def.sheaf-cohomology` 层上同调 + `prop.cohomology-as-ext` 上同调就是 Ext + `prop.presheaf-free-projective` 可表自由阿贝尔预层投射 + `prop.ext-projective-vanishes` 投射对象没有高次 Ext + `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限 → `prop.presheaf-representable-acyclic` 预层在可表示对象上没有高次上同调

极大筛就是整个可表示预层，所以沿唯一覆盖筛的限制是恒等映射，每个预层都是层。对阿贝尔预层 $P$，记 $UP$ 为其底集合预层。由 `lem.yoneda`，在 $\mathrm{id}_X$ 处取值给出自然同构
$$\Gamma(h_X,P)=\operatorname{Hom}_{\widehat{\mathcal C}}(h_X,UP)\cong P(X).$$
左边的加法

> 续见 proofs/imp.presheaf-representable-acyclic.2.md
