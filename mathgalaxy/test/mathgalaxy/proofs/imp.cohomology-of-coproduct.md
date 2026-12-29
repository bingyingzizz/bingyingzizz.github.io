# 截面函子将不交并化为积
`imp.cohomology-of-coproduct` · 推出 · strong 边 · 根 `../`

`def.sheaf-cohomology` 层上同调 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `ax.choice` 选择公理 → `prop.cohomology-of-coproduct` 上同调与不交并

由 `thm.topos-abelian-grothendieck` 和 `prop.grothendieck-enough-injectives` 取阿贝尔层的内射消解 $M\to I^\bullet$。按余积泛性质，逐次有 $\Gamma(\coprod_i X_i,I^\bullet)=\prod_i\Gamma(X_i,I^\bullet)$，因为 $\Gamma(X,B)=\operatorname{Hom}_{\mathcal T}(X,B)$。阿贝尔群的小积正合（满射的积满由逐坐标选择得到），故积复形的闭链群与边界群分别是各因子闭链群与边界群的积。逐分量取商的映射满且核正是边界群之积，因而右侧取上同调等于各因子上同调的积。这些因子由同一内射消解计算各自的层上同调。
