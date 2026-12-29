# 赋值的定义 $\implies$ $A^+$ 由谱决定
`imp.huber-subring-recovery` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `def.discrete-huber-pair` 离散 Huber 对 + `prop.adic-valuation-points` 离散 Huber 对的谱点与赋值环 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `def.local-ring` 局部环 + `lem.zorn` Zorn 引理 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.integral-closure-in-ring` 环中的整闭包 + `def.valuation-ring` 赋值环 → `prop.huber-subring-recovery` 由谱恢复整闭子环

反过来，设 $B=A^+$ 整闭且 $f\notin B$。在 $A[1/f]$ 中令 $C$ 为 $B$ 的像和 $1/f$ 生成的子环。$1/f$ 不是 $C$ 的单位，否则 $f=\sum_{i=0}^n b_if^{-i}$；清分母后再乘某个 $f$ 的幂便在 $A$ 中得到首一整方程。取包含 $1/f$ 的极大理想 $\mathfrak p$ 和其中的极小素理想 $\mathfrak q$。由于 

> 续见 proofs/imp.huber-subring-recovery.4.md
