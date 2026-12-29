# 左正合层化保持分量单性与空交
`imp.sheaf-coproducts-disjoint` · 推出 · strong 边 · 根 `../`

`prop.site-properties` 层范畴的极限与余极限 + `thm.sheafification` 层化 + `prop.cech-properties` Čech 函子的性质 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `def.disjoint-coproduct` 不交余积 + `def.mono` 单态射与满态射 + `def.fibered-product` 纤维积 / 纤维余积 + `def.final-initial` 终对象 / 始对象 → `prop.sheaf-coproducts-disjoint` 层范畴的余积不交

记 $a$ 为层化，$\iota$ 为层到预层的含入。由 `thm.sheafification`，$a$ 是 $\iota$ 的左伴随、保有限极限，且 $a\iota\cong\mathrm{id}$。 保有限极限也由层化是两次左正合 Čech 构造得到（见 `prop.cech-properties` 第 1 条）。

由 `prop.site-properties`，层的极限逐点计算，余极限是预层余极限再施层化。

> 续见 proofs/imp.sheaf-coproducts-disjoint.2.md
