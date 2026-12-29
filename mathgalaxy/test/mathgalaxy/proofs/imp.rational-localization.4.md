# 有理开集 $\implies$ 局部化
`imp.rational-localization` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `prop.huber-subring-recovery` 由谱恢复整闭子环 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.discrete-huber-pair` 离散 Huber 对 + `prop.integral-closure-basic` 整闭包与整性的传递性 + `def.ring-valuation` 交换环上的赋值 + `def.discrete-adic-rational-open` 离散有理开集 → `prop.rational-localization` 有理开集上的局部化

由 `prop.integral-closure-basic`，所构造的整闭包确为整闭子环，故给出离散 Huber 对。于是有 $A^+[g_i/f] \to B^+$，且整元的像在 $B$ 中整于 $B^+$，故属于 $B^+$。所得分解的唯一性由底环上分解的唯一性保证。

> 续见 proofs/imp.rational-localization.5.md
