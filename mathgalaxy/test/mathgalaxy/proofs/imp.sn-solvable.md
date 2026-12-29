# 四点时构造交换商，五点起使用交错群的单性
`imp.sn-solvable` · 推出 · strong 边 · 根 `../`

`thm.alternating-group-simple` 交错群的单性 + `thm.solvable-quotients` 可解群的子群、商群与扩张 + `prop.alternating-index` 交错群的正规性与指数 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 + `prop.permutation-cycles` 循环分解、阶与共轭 + `thm.lagrange` Lagrange 定理 + `def.solvable-group` 可解群 → `prop.sn-solvable` 对称群的可解性

**先看四个点。** 令
$$V=\{e,(1\,2)(3\,4),(1\,3)(2\,4),(1\,4)(2\,3)\}.$$
每个双换位平方为单位元，前两个双换位按任一顺序相乘都得到第三个，所以 $V$ 是交换子群。共轭只重标各点，保持循环型，故 $V$ 在 $S_4$ 中正规。由换位奇偶性，

> 续见 proofs/imp.sn-solvable.2.md
