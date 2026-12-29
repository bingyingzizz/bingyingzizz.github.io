# 按两个方向依次计算双复形的上同调
`imp.bd-ss-general` · 推出 · strong 边 · 根 `../`

`thm.breen-deligne` 拓扑斯中的 Breen–Deligne 消解 + `prop.bicomplex-spectral` 双复形给出谱序列 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `def.free-abelian-sheaf` 自由阿贝尔群层 + `def.sheaf-cohomology` 层上同调 + `prop.injective-resolution-lift` 内射消解之间的提升 + `prop.injective-criterion` 内射对象的判据 + `def.ext` 扩展群 Ext + `def.spectral-sequence` 谱序列 + `prop.ext-is-rhom` Ext 就是导出 Hom → `ex.bd-ss` Breen–Deligne 的一般谱序列

**先沿 $q$ 方向计算。** 每个 $F^{-p}$ 是有限直和，取 Hom 得有限积；在阿贝尔群中有限积就是有限直和。由自由阿贝尔层的万有性质，
$$\operatorname{Hom}(\mathbb Z[M^{s_{p,i}}],I^\bullet)\cong\Gamma(M^{s_{p,i}},I^\bullet).$$
按 `def.sheaf-cohomology` 的定义逐列取上同调，便得所列 $E_1$ 页。列过滤

> 续见 proofs/imp.bd-ss-general.5.md
