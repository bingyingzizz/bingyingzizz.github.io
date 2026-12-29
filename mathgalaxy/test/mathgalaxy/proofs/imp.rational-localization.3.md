# 有理开集 $\implies$ 局部化
`imp.rational-localization` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `prop.huber-subring-recovery` 由谱恢复整闭子环 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.discrete-huber-pair` 离散 Huber 对 + `prop.integral-closure-basic` 整闭包与整性的传递性 + `def.ring-valuation` 交换环上的赋值 + `def.discrete-adic-rational-open` 离散有理开集 → `prop.rational-localization` 有理开集上的局部化

当 $A=0$ 时，由保幺性也有 $B=0$，此时局部化对仍为零对，分解唯一。其余情形由环局部化的泛性质得到唯一的保幺环同态 $A[1/f] \to B$。

**$g_i/f \in B^+$。** 对一切 $y$，$|g_i(y)| \le |f(y)|$ 且 $|f(y)| \ne 0$，故 $|g_i(y)/f(y)| \le 1$；

由整闭子环的谱刻画得 $g_i/f \in B^+$。

> 续见 proofs/imp.rational-localization.4.md
