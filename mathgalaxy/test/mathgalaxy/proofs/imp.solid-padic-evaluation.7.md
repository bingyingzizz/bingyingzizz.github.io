# 逐位选取连续截面，按系数求出核
`imp.solid-padic-evaluation` · 推出 · strong 边 · 根 `../`

`def.formal-power-series` 形式幂级数 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 + `prop.p-adic-series-convergence` p 进级数收敛判据 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `thm.p-adic-digit-expansion` p 进展开的存在唯一性 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.solid-abelian` 固态群构成阿贝尔子范畴 → `prop.solid-padic-evaluation` 在素数处求值的幂级数短正合列

**进入固态范畴。** 目标 $\mathbb Z_p$ 是 Hausdorff 空间。每个紧 Hausdorff 子空间都由上述连续截面同胚地提升，故紧提升条件成立，两列在凝聚态阿贝尔群中都正合。连续映射到乘积等价于逐坐标连续，故幂级数群对应系数群的可数乘积。由固态阿贝尔群定理，$\mathbb Z$ 是固态群，且

> 续见 proofs/imp.solid-padic-evaluation.8.md
