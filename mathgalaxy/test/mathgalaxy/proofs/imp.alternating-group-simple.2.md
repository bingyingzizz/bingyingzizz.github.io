# 三循环生成与正规子群分析
`imp.alternating-group-simple` · 推出 · strong 边 · 根 `../`

`prop.three-cycles` 三循环生成交错群 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.permutation-cycles` 循环分解、阶与共轭 + `prop.simple-solvable` 可解单群恰为素数阶循环群 + `def.simple-group` 单群 + `def.normal-subgroup` 正规子群 → `thm.alternating-group-simple` 交错群的单性

**含有长度至少三的循环。** 取 $\sigma(1)=2,\ \sigma(2)=3$。若只移动四个点，则只能是四循环，与换位奇偶性矛盾。因此还可选取被移动的两点 $4,5$。令 $\tau=(3\,4\,5)$。由正规性，
$$\rho=\tau\sigma\tau^{-1}\sigma^{-1}\in N.$$
从右向左计算，$3$ 依次经过 $2,2,3,4$，故 $\rho\ne e$。而 $2$ 依次经过 $1,1,2,2$，所以被 $\rho$ 固定。原来所有不动点均在 $\tau$ 的支集之外，仍然不动，矛盾。

> 续见 proofs/imp.alternating-group-simple.3.md
