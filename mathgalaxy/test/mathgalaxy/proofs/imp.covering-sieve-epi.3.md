# 用层化表示对象和覆盖筛上的局部相等检验满性
`imp.covering-sieve-epi` · 推出 · strong 边 · 根 `../`

`def.sieve` 筛 + `def.canonical-topology` 标准拓扑 + `def.sheaf` 层 + `thm.sheafification` 层化 + `prop.site-properties` 层范畴的极限与余极限 + `prop.sheaf-epi-regular` 层范畴的满态射是正则满态射 + `lem.yoneda` 米田引理 + `prop.covering-sieves-filter` 覆盖筛构成滤子 + `def.cech-functor` Čech 函子 + `prop.cech-properties` Čech 函子的性质 + `def.mono` 单态射与满态射 + `def.product` 积 / 余积 → `prop.covering-sieve-epi` 覆盖筛与关联层余积满态射

其中各箭头选第二层代表，复合仍覆盖。同理，原预层截面在层化中相等时，在某个覆盖筛上已相等，因为每次滤过余极限中的相等均可在共同细化上实现。故在细化后的覆盖筛上，每个箭头都是某个 $S$ 的截面，亦即属于 $S$。由向上封闭，$S$ 覆盖

> 续见 proofs/imp.covering-sieve-epi.4.md
