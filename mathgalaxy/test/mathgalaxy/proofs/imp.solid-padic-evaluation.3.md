# 逐位选取连续截面，按系数求出核
`imp.solid-padic-evaluation` · 推出 · strong 边 · 根 `../`

`def.formal-power-series` 形式幂级数 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 + `prop.p-adic-series-convergence` p 进级数收敛判据 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `thm.p-adic-digit-expansion` p 进展开的存在唯一性 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.solid-abelian` 固态群构成阿贝尔子范畴 → `prop.solid-padic-evaluation` 在素数处求值的幂级数短正合列

**连续截面。** 由 `thm.p-adic-digit-expansion`，每个 $p$ 进整数的第 $n$ 位由模 $p^{n+1}$ 的剩余类决定，故逐位取数字是局部常值的。由乘积拓扑的坐标判据，把数字作为幂级数系数给出连续的集合截面，求值因而是满射。这里不要求截面保持加法。

> 续见 proofs/imp.solid-padic-evaluation.4.md
