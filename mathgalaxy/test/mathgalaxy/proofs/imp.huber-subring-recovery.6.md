# 赋值的定义 $\implies$ $A^+$ 由谱决定
`imp.huber-subring-recovery` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `def.discrete-huber-pair` 离散 Huber 对 + `prop.adic-valuation-points` 离散 Huber 对的谱点与赋值环 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `def.local-ring` 局部环 + `lem.zorn` Zorn 引理 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.integral-closure-in-ring` 环中的整闭包 + `def.valuation-ring` 赋值环 → `prop.huber-subring-recovery` 由谱恢复整闭子环

在所得域中取支配 $(C/\mathfrak q)_{\mathfrak p/\mathfrak q}$ 的极大局部子环 $V$。支配指包含且极大理想收缩为原极大理想。按支配排序，链的并仍局部，极大理想是各极大理想的并，故可用 Zorn 引理。记 $V$ 的极大理想为 $m$。若有非零域元素 $x$ 使 $x$ 和 $x^{-1}$ 都不在 $V$ 中，则 $mV[x]=V[x]$

> 续见 proofs/imp.huber-subring-recovery.7.md
