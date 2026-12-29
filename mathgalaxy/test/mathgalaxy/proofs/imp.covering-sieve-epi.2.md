# 用层化表示对象和覆盖筛上的局部相等检验满性
`imp.covering-sieve-epi` · 推出 · strong 边 · 根 `../`

`def.sieve` 筛 + `def.canonical-topology` 标准拓扑 + `def.sheaf` 层 + `thm.sheafification` 层化 + `prop.site-properties` 层范畴的极限与余极限 + `prop.sheaf-epi-regular` 层范畴的满态射是正则满态射 + `lem.yoneda` 米田引理 + `prop.covering-sieves-filter` 覆盖筛构成滤子 + `def.cech-functor` Čech 函子 + `prop.cech-properties` Čech 函子的性质 + `def.mono` 单态射与满态射 + `def.product` 积 / 余积 → `prop.covering-sieve-epi` 覆盖筛与关联层余积满态射

反之，余积映射经 $aS\to a h_X$ 分解，故此态射满。层化左正合使它也单，层范畴的满态射正则，因而它是同构。取 $1_X$ 在 $a h_X(X)$ 中的像，经此同构得到 $aS(X)$ 的截面。两次 Čech 构造表明，层化截面局部来自原预层：先选第一层代表的覆盖筛，再对

> 续见 proofs/imp.covering-sieve-epi.3.md
