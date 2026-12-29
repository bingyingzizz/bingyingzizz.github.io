# 逐位选取连续截面，按系数求出核
`imp.solid-padic-evaluation` · 推出 · strong 边 · 根 `../`

`def.formal-power-series` 形式幂级数 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 + `prop.p-adic-series-convergence` p 进级数收敛判据 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `thm.p-adic-digit-expansion` p 进展开的存在唯一性 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.solid-abelian` 固态群构成阿贝尔子范畴 → `prop.solid-padic-evaluation` 在素数处求值的幂级数短正合列

$p^{k+1}\mathbb Z_p$。当 $R=\mathbb Z$ 时，由 `cor.p-adic-residue-quotients`，它还属于 $p^{k+1}\mathbb Z$。所以 $g_k\in R$，且相邻部分和相减即得 $g_{k-1}-pg_k=f_k$。在核上，各 $g_k$ 都连续：整数情形只取有限个离散坐标，另一情形则在 $\mathbb Q_p$ 中乘固定标量，值落在子空间 $\mathbb Z_p$。这给出到带

> 续见 proofs/imp.solid-padic-evaluation.6.md
