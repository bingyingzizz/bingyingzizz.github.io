# 分开验证扩张的正规性和可分性
`imp.char-zero-splitting-galois` · 推出 · strong 边 · 根 `../`

`thm.finite-extension-characterization` 有限扩张的刻画 + `thm.normal-splitting` 有限正规扩张的分裂域刻画 + `cor.characteristic-zero-separable` 特征零的代数扩张可分 + `def.galois-extension` Galois 扩张 + `def.splitting-field` 分裂域 → `cor.char-zero-splitting-galois` 特征零的分裂域是 Galois 扩张

由特征零的代数扩张可分，$K/F$ 也可分，故为 Galois 扩张。注意可分性在这里检查的是域中各元素的极小多项式。例如 $(X^2+1)^2$ 有重根，但它在实数域上的分裂域仍是 $\mathbb C$。

> 结论：若 $\operatorname{char}F=0$，则每个非零多项式 $f\in F[X]$ 的分裂域都是 $F$ 的有限 Galois 扩张，不要求 $f$ 无重根。
