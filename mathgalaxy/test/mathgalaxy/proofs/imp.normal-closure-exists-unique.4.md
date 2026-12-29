# 在原扩张上添齐生成元的全部共轭根
`imp.normal-closure-exists-unique` · 推出 · strong 边 · 根 `../`

`thm.finite-extension-characterization` 有限扩张的刻画 + `thm.splitting-field-exists` 分裂域的存在性 + `thm.normal-splitting` 有限正规扩张的分裂域刻画 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `def.normal-extension` 正规扩张 + `def.normal-closure` 正规闭包 + `def.splitting-field` 分裂域 → `thm.normal-closure-exists-unique` 正规闭包的存在性

若 $K\subseteq M\subseteq L$ 且 $M/F$ 正规，则 $m_i$ 在 $M$ 中有根 $\alpha_i$，所以在 $M$ 中完全分裂。于是 $M$ 包含 $S$，故 $M=L$。这就是正规闭包所要求的极小性。

> 结论：设 $K=F(\alpha_1,\ldots,\alpha_n)$ 有限，$f$ 为各 $\alpha_i$ 在 $F$ 上的极小多项式之积。则 $f$ 在 $K$ 上的分裂域存在，且每个这样的分裂域都是 $K/F$ 的正规闭包，在 $F$ 上次数有限。
