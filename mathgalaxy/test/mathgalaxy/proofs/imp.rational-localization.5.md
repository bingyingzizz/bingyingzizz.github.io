# 有理开集 $\implies$ 局部化
`imp.rational-localization` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `prop.huber-subring-recovery` 由谱恢复整闭子环 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.discrete-huber-pair` 离散 Huber 对 + `prop.integral-closure-basic` 整闭包与整性的传递性 + `def.ring-valuation` 交换环上的赋值 + `def.discrete-adic-rational-open` 离散有理开集 → `prop.rational-localization` 有理开集上的局部化

**同胚。** 限制赋值所得点属于 $U$。反之对 $U$ 中的点，唯一延拓为 $|a/f^k|=|a|/|f|^k$。若 $a/f^k=b/f^l$，按局部化的分式关系，有某个 $m\ge0$ 使 $f^m(f^la-f^kb)=0$。因 $|f|\ne0$，差 $f^la-f^kb$ 的值为零，故两项的值相同，分式取值良定义。通分即得赋值公理，比较分式也只需交叉相乘后比较原环元素，因而保持等价关系。此赋值在 $A^+[g_i/f]$ 上至多

> 续见 proofs/imp.rational-localization.6.md
