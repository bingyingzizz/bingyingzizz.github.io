# 平衡性与预层像的核对商
`imp.sheaf-epi-regular` · 推出 · strong 边 · 根 `../`

`prop.site-properties` 层范畴的极限与余极限 + `thm.sheafification` 层化 + `prop.cech-properties` Čech 函子的性质 + `lem.yoneda` 米田引理 + `prop.set-effective-quotient` 集合的有效商与正则满射 + `def.regular-epi` 正则满态射 + `def.mono` 单态射与满态射 + `def.equalizer` 等化子 + `def.fibered-product` 纤维积 / 纤维余积 + `def.image` 像 / 余像 + `def.kernel-pair` 态射的核对 + `def.coequalizer` 余等化子 → `prop.sheaf-epi-regular` 层范畴的满态射是正则满态射

记 $a$ 为层化，$\iota$ 为层到预层的含入。由 `thm.sheafification`，$a$ 是 $\iota$ 的左伴随、保有限极限，且 $a\iota\cong\mathrm{id}$。 保有限极限也由层化是两次左正合 Čech 构造得到（见 `prop.cech-properties` 第 1 条）。

由 `prop.site-properties`，层的极限逐点计算，余极限是预层余极限再施层化。

> 续见 proofs/imp.sheaf-epi-regular.2.md
