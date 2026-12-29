# 用层化表示对象和覆盖筛上的局部相等检验满性
`imp.covering-sieve-epi` · 推出 · strong 边 · 根 `../`

`def.sieve` 筛 + `def.canonical-topology` 标准拓扑 + `def.sheaf` 层 + `thm.sheafification` 层化 + `prop.site-properties` 层范畴的极限与余极限 + `prop.sheaf-epi-regular` 层范畴的满态射是正则满态射 + `lem.yoneda` 米田引理 + `prop.covering-sieves-filter` 覆盖筛构成滤子 + `def.cech-functor` Čech 函子 + `prop.cech-properties` Čech 函子的性质 + `def.mono` 单态射与满态射 + `def.product` 积 / 余积 → `prop.covering-sieve-epi` 覆盖筛与关联层余积满态射

记 $S\subseteq h_X$ 为该族生成的筛。若 $S$ 覆盖，对任意层 $F$，两个 $a h_X\to F$ 在每个 $a h_{X_i}$ 上相等，就对应于两个在各 $f_i$ 上相同的 $F(X)$ 元素。由自然性它们在整个 $S$ 上一致，层的分离性使它们相等，故余积映射满。

> 续见 proofs/imp.covering-sieve-epi.2.md
