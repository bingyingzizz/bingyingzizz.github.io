# 有理开集 $\implies$ 局部化
`imp.rational-localization` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `prop.huber-subring-recovery` 由谱恢复整闭子环 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.discrete-huber-pair` 离散 Huber 对 + `prop.integral-closure-basic` 整闭包与整性的传递性 + `def.ring-valuation` 交换环上的赋值 + `def.discrete-adic-rational-open` 离散有理开集 → `prop.rational-localization` 有理开集上的局部化

**$f$ 在 $B$ 中可逆。** 若 $B=0$，唯一元素的平方等于单位元，它就是自身的逆。若 $B$ 非零而 $f$ 的像不可逆，则 $B/fB \ne 0$，取包含 $fB$ 的极大理想，它是素理想 $\mathfrak{p} \supseteq fB$，取模此理想后的平凡赋值（零取零，非零取一），给出 $y \in \operatorname{Spa}(B,B^+)$ 且 $|f(y)| = 0$，与落在 $U$ 内矛盾。

> 续见 proofs/imp.rational-localization.3.md
