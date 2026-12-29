# 在同一内射消解上比较截面
`imp.cohomology-via-associated-sheaf` · 推出 · strong 边 · 根 `../`

`def.associated-sheaf` 关联层 + `def.sheaf-cohomology` 层上同调 + `prop.associated-sheaf-sections` 关联层表示截面 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 → `prop.cohomology-via-associated-sheaf` 用关联层算上同调

由 `thm.topos-abelian-grothendieck` 与 `prop.grothendieck-enough-injectives`，阿贝尔层范畴有足够多内射对象。由 `thm.k-plus-injectives` 取下有界内射替代 $M^\bullet\to I^\bullet$。每个次数的截面 $\Gamma(\underline X,I^j)$ 是从 $\underline X$ 到 $I^j$ 的底集合层的态射。由 `prop.associated-sheaf-sections`，它自然识别为 $I^j(X)$。自然性保证此识别保持群运算并与微分相容。因此两边的导出截面由自然同构的复形表示，取上同调即得第二式。
