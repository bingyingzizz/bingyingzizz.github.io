# 有理开集 $\implies$ 局部化
`imp.rational-localization` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `prop.huber-subring-recovery` 由谱恢复整闭子环 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.discrete-huber-pair` 离散 Huber 对 + `prop.integral-closure-basic` 整闭包与整性的传递性 + `def.ring-valuation` 交换环上的赋值 + `def.discrete-adic-rational-open` 离散有理开集 → `prop.rational-localization` 有理开集上的局部化

为一，整闭包上亦然，否则首一整方程的最高次项的值严格大于其余各项的值，与超度量不等式矛盾。故二者互逆。限制映射将有理开集拉回为有理开集；反向将局部化环中有理开集的所有分子和分母同乘 $f$ 的一个公共幂以清除分母，因 $|f|\ne0$，得到的条件在 $U$ 上等价，故逆映射也连续。

> 续见 proofs/imp.rational-localization.7.md
