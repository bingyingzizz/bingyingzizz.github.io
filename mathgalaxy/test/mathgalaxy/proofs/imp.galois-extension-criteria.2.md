# 用自同构计数与轨道多项式刻画有限 Galois 扩张
`imp.galois-extension-criteria` · 推出 · strong 边 · 根 `../`

`thm.artin-fixed-field-degree` Artin 不动域定理 + `thm.tower-degree` 有限扩张的塔式次数公式 + `cor.finite-galois-embedding-count` 有限 Galois 扩张的嵌入即自同构 + `thm.normal-splitting` 有限正规扩张的分裂域刻画 + `def.galois-extension` Galois 扩张 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.embedding-count-separable` 嵌入个数与可分性 + `def.splitting-field` 分裂域 + `def.separable-polynomial` 可分多项式 + `def.separable-element` 可分代数元 → `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件

**比较群阶与不动域。** 对任意有限扩张 $K/F$，在嵌入计数定理的上界中取目标域 $K$。每个自同构都是嵌入，故 $|G|\le[K:F]$，这里不需要先知道正规性。中间域在 $F$ 上是有限维子空间，而原来的一组 $F$-基也在该中间域上张成 $K$，故塔中两段都有限。于是可对

> 续见 proofs/imp.galois-extension-criteria.3.md
