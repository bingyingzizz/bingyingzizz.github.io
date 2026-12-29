# 从共轭类大小排除真正规子群
`imp.a5-classes` · 推出 · strong 边 · 根 `../`

`prop.alternating-index` 交错群的正规性与指数 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.permutation-cycles` 循环分解、阶与共轭 + `thm.orbit-stabilizer` 轨道–稳定子定理 + `prop.centralizer-stabilizer` 共轭作用的稳定子 + `thm.lagrange` Lagrange 定理 + `prop.simple-solvable` 可解单群恰为素数阶循环群 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 + `def.factorial` 阶乘 → `prop.a5-simple` 五次交错群的单性

**第二步：$A_5$ 单。** 设 $\{e\} \ne N \trianglelefteq A_5$。正规子群是共轭类的并，且含 $e$，故

$$|N|=1+15a+20b+12c+12d,\qquad a,b,c,d\in\{0,1\}.$$

由 Lagrange 定理，$|N| \mid |A_5| = 60$。列出所有可能的阶：$1, 16, 21, 13, 36, 28, 33, 25, 48, 40, 45, 60$。其中能整除 $60$ 的只有 $1$ 与 $60$。故 $N = \{e\}$ 或 $N = A_5$，即 $A_5$ 单。

> 续见 proofs/imp.a5-classes.7.md
