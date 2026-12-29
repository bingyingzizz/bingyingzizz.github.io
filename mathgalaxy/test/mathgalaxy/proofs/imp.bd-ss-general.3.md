# 按两个方向依次计算双复形的上同调
`imp.bd-ss-general` · 推出 · strong 边 · 根 `../`

`thm.breen-deligne` 拓扑斯中的 Breen–Deligne 消解 + `prop.bicomplex-spectral` 双复形给出谱序列 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `def.free-abelian-sheaf` 自由阿贝尔群层 + `def.sheaf-cohomology` 层上同调 + `prop.injective-resolution-lift` 内射消解之间的提升 + `prop.injective-criterion` 内射对象的判据 + `def.ext` 扩展群 Ext + `def.spectral-sequence` 谱序列 + `prop.ext-is-rhom` Ext 就是导出 Hom → `ex.bd-ss` Breen–Deligne 的一般谱序列

**先沿 $p$ 方向计算。** 由 `prop.injective-criterion`，$\operatorname{Hom}(-,I^q)$ 正合。增广消解正合，故水平上同调仅在 $p=0$ 留下 $\operatorname{Hom}(M,I^q)$。再纵向取上同调，由 `prop.ext-is-rhom`，按普通 Ext 的定义及内射消解，得到 $H^n(\operatorname{Tot}C)\cong\operatorname{Ext}^n_{\mathbb Z}(M,N)$。

> 续见 proofs/imp.bd-ss-general.4.md
