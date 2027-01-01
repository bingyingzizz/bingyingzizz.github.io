# 用闭筛记录截面何处落入子层
`imp.topos-subobject-classifier` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `thm.giraud` Giraud 定理 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.sheaf` 层 + `prop.terminal-power-classifier` 子对象分类子等价于终对象的幂对象 + `prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `def.elementary-topos` 初等拓扑斯 + `def.closed-sieve` 闭筛与筛的闭包 + `prop.closed-sieve-closure` Grothendieck 拓扑的筛闭包性质 → `prop.topos-subobject-classifier` Grothendieck 拓扑斯的子对象分类子

由 `thm.giraud`，可设 $\mathcal T$ 是小景 $(\mathcal C,J)$ 上的层范畴。层的极限逐点计算，所以单态射逐点单，层 $F$ 的每个子对象恰由一个子层 $A\subseteq F$ 代表。因 $\mathcal C$ 小，$F$ 的子层组成小集合。以下反复使用 `def.grothendieck-topology` 中的公理，以及包含覆盖筛的筛仍是覆盖筛。

> 续见 proofs/imp.topos-subobject-classifier.2.md
