# 有理开集 $\implies$ 局部化
`imp.rational-localization` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `prop.huber-subring-recovery` 由谱恢复整闭子环 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.discrete-huber-pair` 离散 Huber 对 + `prop.integral-closure-basic` 整闭包与整性的传递性 + `def.ring-valuation` 交换环上的赋值 + `def.discrete-adic-rational-open` 离散有理开集 → `prop.rational-localization` 有理开集上的局部化

若 $f$ 的某个正整数次幂为零，每个赋值都在 $f$ 上取零值，故 $U$ 为空。反之若 $U$ 为空，由同胚，$A[1/f]$ 的相应谱也为空。若该环非零，则在任一极大理想的剩余域上取平凡赋值就得到一个谱点，矛盾。故 $A[1/f]$ 为零环，按局部化的分式关系，$1/1=0/1$ 意味着存在正整数 $m$ 使 $f^m=0$。此时整子环也只能是零环。

∎
