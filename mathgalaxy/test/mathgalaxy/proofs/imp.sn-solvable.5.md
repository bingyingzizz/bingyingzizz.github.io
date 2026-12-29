# 四点时构造交换商，五点起使用交错群的单性
`imp.sn-solvable` · 推出 · strong 边 · 根 `../`

`thm.alternating-group-simple` 交错群的单性 + `thm.solvable-quotients` 可解群的子群、商群与扩张 + `prop.alternating-index` 交错群的正规性与指数 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 + `prop.permutation-cycles` 循环分解、阶与共轭 + `thm.lagrange` Lagrange 定理 + `def.solvable-group` 可解群 → `prop.sn-solvable` 对称群的可解性

**再看五个及更多点。** 若 $n\ge5$，由交错群的单性定理，$A_n$ 不可解。若 $S_n$ 可解，其子群 $A_n$ 也应可解，矛盾。

> 当 $n\ge5$ 时，只需在 $S_n$ 中找到一个不可解子群。固定其余 $n-5$ 个点得到的 $A_5$ 就是这样的例子，其不可解性也可由共轭类计数得到，见 `prop.a5-simple`。
