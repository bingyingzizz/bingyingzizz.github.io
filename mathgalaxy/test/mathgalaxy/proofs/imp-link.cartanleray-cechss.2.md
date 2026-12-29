# 对「层到预层」与 Čech 函子的复合用 Grothendieck 谱序列
`imp-link.cartanleray-cechss` · 推出 · strong 边 · 根 `../`

`thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `cor.grothendieck-spectral` Grothendieck 谱序列 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.cech-properties` Čech 函子的性质 + `def.cech-cohomology` Čech 上同调 + `prop.right-adjoint-injective` 右伴随保持内射对象 + `prop.cohomology-presheaf-H` 导出含入的逐点截面 → `cor.cech-cohomology-spectral` Čech 到上同调的谱序列

以 $F \circ \iota = \Gamma(X, -)$。$R^{q}\iota(M)$ 是预层 $U \mapsto H^{q}(U, M)$，见 `prop.cohomology-presheaf-H`，因为取内射消解后，预层的核、余核逐对象计算。把预层看作平凡拓扑下的层，由 `thm.topos-abelian-grothendieck` 及 `prop.grothendieck-enough-injectives`，两类阿贝尔对象都有足够内射。内射预层对第二个函子无高次导出项

> 续见 proofs/imp-link.cartanleray-cechss.3.md
