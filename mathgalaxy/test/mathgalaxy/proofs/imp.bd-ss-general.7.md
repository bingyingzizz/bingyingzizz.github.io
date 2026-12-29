# 按两个方向依次计算双复形的上同调
`imp.bd-ss-general` · 推出 · strong 边 · 根 `../`

`thm.breen-deligne` 拓扑斯中的 Breen–Deligne 消解 + `prop.bicomplex-spectral` 双复形给出谱序列 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `def.free-abelian-sheaf` 自由阿贝尔群层 + `def.sheaf-cohomology` 层上同调 + `prop.injective-resolution-lift` 内射消解之间的提升 + `prop.injective-criterion` 内射对象的判据 + `def.ext` 扩展群 Ext + `def.spectral-sequence` 谱序列 + `prop.ext-is-rhom` Ext 就是导出 Hom → `ex.bd-ss` Breen–Deligne 的一般谱序列

**自然性。** 消解对 $M$ 函子性，内部阿贝尔群对象的态射 $M\to M'$ 经 Hom 第一变量给出反向的双复形态射。对 $N\to N'$，由 `prop.injective-resolution-lift` 取内射消解的提升；两个提升纵向链同伦，故逐列在上同调上给同一映射。由双复形谱序列的自然性，从 $E_1$ 页起映射与选择

> 续见 proofs/imp.bd-ss-general.8.md
