# 在原扩张上添齐生成元的全部共轭根
`imp.normal-closure-exists-unique` · 推出 · strong 边 · 根 `../`

`thm.finite-extension-characterization` 有限扩张的刻画 + `thm.splitting-field-exists` 分裂域的存在性 + `thm.normal-splitting` 有限正规扩张的分裂域刻画 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `def.normal-extension` 正规扩张 + `def.normal-closure` 正规闭包 + `def.splitting-field` 分裂域 → `thm.normal-closure-exists-unique` 正规闭包的存在性

设 $L$ 为任意这样的分裂域，$S$ 为 $f$ 在其中的根集。因为 $\alpha_i\in S$，有 $K\subseteq F(S)$。从而
$$L=K(S)=F(S).$$
集合 $S$ 有限，其中每个元素都满足非零多项式 $f\in F[X]$。再用有限扩张的刻画，$[L:F]$ 有限。又 $L$ 是 $f$ 在 $F$ 上的分裂域

> 续见 proofs/imp.normal-closure-exists-unique.3.md
