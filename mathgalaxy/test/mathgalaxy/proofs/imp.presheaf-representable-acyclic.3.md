# 用 Yoneda 引理把截面函子化为逐对象求值
`imp.presheaf-representable-acyclic` · 推出 · strong 边 · 根 `../`

`def.presheaf-valued` 取值一般的预层与层 + `lem.yoneda` 米田引理 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `def.sheaf-cohomology` 层上同调 + `prop.cohomology-as-ext` 上同调就是 Ext + `prop.presheaf-free-projective` 可表自由阿贝尔预层投射 + `prop.ext-projective-vanishes` 投射对象没有高次 Ext + `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限 → `prop.presheaf-representable-acyclic` 预层在可表示对象上没有高次上同调

由 `thm.topos-abelian-grothendieck` 和 `prop.grothendieck-enough-injectives`，可取内射消解 $0\to M\to I^0\to I^1\to\cdots$。在 $X$ 处求值后仍正合，故由 `def.sheaf-cohomology` 得 $H^n(h_X,M)=H^n(I^\bullet(X))=0$，其中 $n>0$。

> 续见 proofs/imp.presheaf-representable-acyclic.4.md
