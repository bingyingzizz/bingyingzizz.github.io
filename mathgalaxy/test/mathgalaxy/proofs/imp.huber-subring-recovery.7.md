# 赋值的定义 $\implies$ $A^+$ 由谱决定
`imp.huber-subring-recovery` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `def.discrete-huber-pair` 离散 Huber 对 + `prop.adic-valuation-points` 离散 Huber 对的谱点与赋值环 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `def.local-ring` 局部环 + `lem.zorn` Zorn 引理 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.integral-closure-in-ring` 环中的整闭包 + `def.valuation-ring` 赋值环 → `prop.huber-subring-recovery` 由谱恢复整闭子环

，否则取包含它的极大理想并局部化，得到严格支配扩张。同理 $mV[x^{-1}]=V[x^{-1}]$。将 $1=\sum_{i=0}^n a_ix^{-i}$（$a_i\in m$）乘以 $x^n$ 并除以单位 $1-a_0$，知 $x$ 整于 $V$。于是 $V[x]$ 是有限生成 $V$-模，因为首一方程可将高次幂化为低次幂的线性组合。取元素个数最少的生成集 $b_1,\ldots,b_r$

> 续见 proofs/imp.huber-subring-recovery.8.md
