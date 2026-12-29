# 用自同构计数与轨道多项式刻画有限 Galois 扩张
`imp.galois-extension-criteria` · 推出 · strong 边 · 根 `../`

`thm.artin-fixed-field-degree` Artin 不动域定理 + `thm.tower-degree` 有限扩张的塔式次数公式 + `cor.finite-galois-embedding-count` 有限 Galois 扩张的嵌入即自同构 + `thm.normal-splitting` 有限正规扩张的分裂域刻画 + `def.galois-extension` Galois 扩张 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.embedding-count-separable` 嵌入个数与可分性 + `def.splitting-field` 分裂域 + `def.separable-polynomial` 可分多项式 + `def.separable-element` 可分代数元 → `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件

**回到正规性和可分性。** 设 $K$ 是可分多项式 $f\in F[X]$ 的分裂域。由有限正规扩张的分裂域刻画，$K/F$ 正规。由代数元的求值核判据，每个根的极小多项式都整除 $f$，因而没有重根，故这些根均可分。取 $K$ 自身为目标域，正规性保证所有元素的极小多项式都

> 续见 proofs/imp.galois-extension-criteria.7.md
