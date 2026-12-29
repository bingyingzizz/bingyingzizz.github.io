# 四点时构造交换商，五点起使用交错群的单性
`imp.sn-solvable` · 推出 · strong 边 · 根 `../`

`thm.alternating-group-simple` 交错群的单性 + `thm.solvable-quotients` 可解群的子群、商群与扩张 + `prop.alternating-index` 交错群的正规性与指数 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 + `prop.permutation-cycles` 循环分解、阶与共轭 + `thm.lagrange` Lagrange 定理 + `def.solvable-group` 可解群 → `prop.sn-solvable` 对称群的可解性

由交错群的指数公式及 Lagrange 定理，$|A_4|=12$，$S_4/A_4$ 阶为二，$A_4/V$ 阶为三。由素数阶群判据，两个商群都循环。于是
$$\{e\}\trianglelefteq V\trianglelefteq A_4\trianglelefteq S_4$$
每一步的商都交换，故 $S_4$ 可解。$n<4$ 时固定剩余的点

> 续见 proofs/imp.sn-solvable.4.md
