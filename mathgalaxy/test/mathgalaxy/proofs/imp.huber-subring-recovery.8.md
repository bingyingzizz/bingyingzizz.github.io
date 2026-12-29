# 赋值的定义 $\implies$ $A^+$ 由谱决定
`imp.huber-subring-recovery` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `def.discrete-huber-pair` 离散 Huber 对 + `prop.adic-valuation-points` 离散 Huber 对的谱点与赋值环 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `def.local-ring` 局部环 + `lem.zorn` Zorn 引理 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.integral-closure-in-ring` 环中的整闭包 + `def.valuation-ring` 赋值环 → `prop.huber-subring-recovery` 由谱恢复整闭子环

，因 $1\ne0$ 有 $r\ge1$。由 $mV[x]=V[x]$，可写 $b_r=\sum_{i=1}^r u_i b_i$，其中 $u_i\in m$。因 $1-u_r$ 是单位，$b_r$ 可由其余生成元表出，与最少性矛盾。故 $V$ 是赋值环。由于 $f$ 在 $A[1/f]$ 中可逆，它在所取素商的分式域中仍非零；$1/f$ 的像属于被支配的局部环的极大理想，又不等于零。因此

> 续见 proofs/imp.huber-subring-recovery.9.md
