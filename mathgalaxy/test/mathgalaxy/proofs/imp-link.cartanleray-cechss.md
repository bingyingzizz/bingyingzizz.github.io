# 对「层到预层」与 Čech 函子的复合用 Grothendieck 谱序列
`imp-link.cartanleray-cechss` · 推出 · strong 边 · 根 `../`

`thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `cor.grothendieck-spectral` Grothendieck 谱序列 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.cech-properties` Čech 函子的性质 + `def.cech-cohomology` Čech 上同调 + `prop.right-adjoint-injective` 右伴随保持内射对象 + `prop.cohomology-presheaf-H` 导出含入的逐点截面 → `cor.cech-cohomology-spectral` Čech 到上同调的谱序列

设 $\iota$ 是阿贝尔层到阿贝尔预层的含入，$F = \widehat{H}(-)(X)$。由 `prop.abelian-sheafification-exact`，层化是 $\iota$ 的正合左伴随，所以 $\iota$ 左正合，并由 `prop.right-adjoint-injective` 把内射层送到内射预层。$F$ 左正合，它的右导出函子是 $\check{H}^{p}(X, -)$。对层 $M$ 有 $\widehat{H}(M) \cong M$（`prop.cech-properties`），所

> 续见 proofs/imp-link.cartanleray-cechss.2.md
