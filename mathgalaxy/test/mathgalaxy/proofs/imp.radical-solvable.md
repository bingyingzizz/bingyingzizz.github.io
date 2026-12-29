# 用公共根式塔刻画分裂域，再用有限 Galois 扩张的可解性判据
`imp.radical-solvable` · 推出 · strong 边 · 根 `../`

`cor.char-zero-splitting-galois` 特征零的分裂域是 Galois 扩张 + `lem.radical-common-tower` 各根的根式塔可以合并 + `thm.radical-tower-solvability` 根式塔中的 Galois 扩张与可解性 → `thm.radical-solvable` 根式可解与 Galois 群可解

由特征零分裂域定理，$K/F$ 是有限 Galois 扩张。由 `lem.radical-common-tower`，$f$ 根式可解当且仅当 $K$ 包含在某座以 $F$ 为底的根式塔的顶域中。对 $K/F$ 应用根式塔中的 Galois 扩张与可解性判据，这又等价于 $\operatorname{Gal}(K/F)$ 可解。非零常数对应 $K=F$、空塔和平凡群。

> 特征零时，多项式的每个根都能用根式表示，当且仅当它的分裂域在基域上的 Galois 群可解。
