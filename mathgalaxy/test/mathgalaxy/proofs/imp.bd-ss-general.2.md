# 按两个方向依次计算双复形的上同调
`imp.bd-ss-general` · 推出 · strong 边 · 根 `../`

`thm.breen-deligne` 拓扑斯中的 Breen–Deligne 消解 + `prop.bicomplex-spectral` 双复形给出谱序列 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `def.free-abelian-sheaf` 自由阿贝尔群层 + `def.sheaf-cohomology` 层上同调 + `prop.injective-resolution-lift` 内射消解之间的提升 + `prop.injective-criterion` 内射对象的判据 + `def.ext` 扩展群 Ext + `def.spectral-sequence` 谱序列 + `prop.ext-is-rhom` Ext 就是导出 Hom → `ex.bd-ss` Breen–Deligne 的一般谱序列

$$C^{p,q}=\operatorname{Hom}(F^{-p},I^q),\qquad p,q\ge0.$$
横向微分由预合成给出，纵向微分由后合成给出，两者交换，全微分为 $d_h+(-1)^p d_v$。每个总次数对角线上只有有限项，由 `prop.bicomplex-spectral` 得两条收敛谱序列。

> 续见 proofs/imp.bd-ss-general.3.md
