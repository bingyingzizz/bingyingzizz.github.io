# 从共轭类大小排除真正规子群
`imp.a5-classes` · 推出 · strong 边 · 根 `../`

`prop.alternating-index` 交错群的正规性与指数 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.permutation-cycles` 循环分解、阶与共轭 + `thm.orbit-stabilizer` 轨道–稳定子定理 + `prop.centralizer-stabilizer` 共轭作用的稳定子 + `thm.lagrange` Lagrange 定理 + `prop.simple-solvable` 可解单群恰为素数阶循环群 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 + `def.factorial` 阶乘 → `prop.a5-simple` 五次交错群的单性

- 单位元：$1$ 个，单独一类，大小 $1$；
- $3$-循环：共 $\binom{5}{3} \cdot 2 = 20$ 个，**一类**，大小 $20$；
- 双换位（型 $2^{2}$）：共 $\binom{5}{4}\cdot 3 = 15$ 个，**一类**，大小 $15$（中心化子阶 $4$，$60/4 = 15$）；
- $5$-循环：共 $4! = 24$ 个，在 $A_5$ 中**裂成两类**，各 $12$。

> 续见 proofs/imp.a5-classes.3.md
