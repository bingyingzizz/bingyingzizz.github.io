# 将有限个生成元的极小多项式相乘
`imp.mg4h1-normal-splitting` · 推出 · strong 边 · 根 `../`

`prop.normal-extension-criteria` 正规扩张的分裂域判据 + `thm.finite-extension-characterization` 有限扩张的刻画 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `def.normal-extension` 正规扩张 + `def.splitting-field` 分裂域 → `thm.normal-splitting` 有限正规扩张的分裂域刻画

由有限扩张的刻画，$K/F$ 是代数扩张，且 $K=F(a_1,\ldots,a_d)$。若它正规，各 $a_i$ 的极小多项式由求值核判据不可约，因而都在 $K$ 上分裂。取这些多项式的乘积，所得非零多项式在 $K$ 上分裂，其根包含所有生成元，所以分裂域正是 $K$。

反过来，将单个多项式视为只含一项的多项式族，正规扩张的分裂域判据立即给出正规性。

> 结论：有限扩张 $K/F$ 正规，当且仅当 $K$ 是 $F[x]$ 中某一个非零多项式在 $F$ 上的分裂域。
