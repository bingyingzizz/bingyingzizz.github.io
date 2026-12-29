# 逐位选取连续截面，按系数求出核
`imp.solid-padic-evaluation` · 推出 · strong 边 · 根 `../`

`def.formal-power-series` 形式幂级数 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 + `prop.p-adic-series-convergence` p 进级数收敛判据 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `thm.p-adic-digit-expansion` p 进展开的存在唯一性 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.solid-abelian` 固态群构成阿贝尔子范畴 → `prop.solid-padic-evaluation` 在素数处求值的幂级数短正合列

$p^m\mathbb Z_p$。故模 $p^m$ 的求值只用前 $m$ 个系数。对 $m\ge1$，每个系数模 $p^m$ 的剩余类局部常值，因为对离散整数这显然成立，对 $p$ 进整数则每个同余类都含有其各点的半径 $p^{-m}$ 的开球。这些同余类构成 $\mathbb Z_p$ 的邻域基，故求值连续。

> 续见 proofs/imp.solid-padic-evaluation.3.md
