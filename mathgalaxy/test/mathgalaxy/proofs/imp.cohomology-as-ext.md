# 由自由对象泛性质识别两个函子
`imp.cohomology-as-ext` · 推出 · strong 边 · 根 `../`

`def.free-abelian-sheaf` 自由阿贝尔群层 + `def.sheaf-cohomology` 层上同调 + `prop.ext-is-rhom` Ext 就是导出 Hom + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 → `prop.cohomology-as-ext` 上同调就是 Ext

由 `prop.free-abelian-sheaf-adjunction` 的伴随得到自然群同构 $\Gamma(X,B)\cong\operatorname{Hom}_{\mathcal T(\mathbf{Ab})}(\mathbb Z[X],B)$。由 `thm.topos-abelian-grothendieck` 与 `prop.grothendieck-enough-injectives`，阿贝尔层范畴有足够多内射对象。由 `thm.k-plus-injectives` 取 $M^\bullet$ 的下有界内射替代，对每个次数应用这个同构，得到相容于微分的复形同构。两复形分别代表所述的右导出截面和外部右导出 Hom，因此在阿贝

> 续见 proofs/imp.cohomology-as-ext.2.md
