# 逐位选取连续截面，按系数求出核
`imp.solid-padic-evaluation` · 推出 · strong 边 · 根 `../`

`def.formal-power-series` 形式幂级数 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 + `prop.p-adic-series-convergence` p 进级数收敛判据 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `thm.p-adic-digit-expansion` p 进展开的存在唯一性 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.solid-abelian` 固态群构成阿贝尔子范畴 → `prop.solid-padic-evaluation` 在素数处求值的幂级数短正合列

**求值。** 两种系数都落在闭单位球 $\mathbb Z_p$ 内，所以 $|f_np^n|_p\le p^{-n}$。由 $p$ 进级数收敛判据，求值有定义；各部分和都在闭单位球中，故值仍在其中。部分和相加再取极限可知求值保持加法。由强三角不等式，从下标 $m$ 起的尾和的绝对值至多为 $p^{-m}$，即尾和属于 

> 续见 proofs/imp.solid-padic-evaluation.2.md
