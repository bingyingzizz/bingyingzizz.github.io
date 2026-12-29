# 用自同构计数与轨道多项式刻画有限 Galois 扩张
`imp.galois-extension-criteria` · 推出 · strong 边 · 根 `../`

`thm.artin-fixed-field-degree` Artin 不动域定理 + `thm.tower-degree` 有限扩张的塔式次数公式 + `cor.finite-galois-embedding-count` 有限 Galois 扩张的嵌入即自同构 + `thm.normal-splitting` 有限正规扩张的分裂域刻画 + `def.galois-extension` Galois 扩张 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.embedding-count-separable` 嵌入个数与可分性 + `def.splitting-field` 分裂域 + `def.separable-polynomial` 可分多项式 + `def.separable-element` 可分代数元 → `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件

有限群 $G$ 用 Artin 不动域定理，再用塔式公式得到
$$[K:F]=[K:K^G][K^G:F]=|G|\,[K^G:F].$$
因此 $|G|=[K:F]$ 当且仅当 $K^G=F$。

> 续见 proofs/imp.galois-extension-criteria.4.md
