# 集合滤过余极限与有限极限交换，再施层化
`imp.sheaf-filtered-colimits-exact` · 推出 · strong 边 · 根 `../`

`prop.site-properties` 层范畴的极限与余极限 + `thm.sheafification` 层化 + `prop.cech-properties` Čech 函子的性质 + `prop.filtered-exact` 滤过余极限正合 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 → `prop.sheaf-filtered-colimits-exact` 层范畴的滤过余极限正合

记 $a$ 为层化，$\iota$ 为层到预层的含入。由 `thm.sheafification`，$a$ 是 $\iota$ 的左伴随、保有限极限，且 $a\iota\cong\mathrm{id}$。 保有限极限也由层化是两次左正合 Čech 构造得到（见 `prop.cech-properties` 第 1 条）。

由 `prop.site-properties`，层的极限逐点计算，余极限是预层余极限再施层化。

> 续见 proofs/imp.sheaf-filtered-colimits-exact.2.md
