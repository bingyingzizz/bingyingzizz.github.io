# 从共轭类大小排除真正规子群
`imp.a5-classes` · 推出 · strong 边 · 根 `../`

`prop.alternating-index` 交错群的正规性与指数 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.permutation-cycles` 循环分解、阶与共轭 + `thm.orbit-stabilizer` 轨道–稳定子定理 + `prop.centralizer-stabilizer` 共轭作用的稳定子 + `thm.lagrange` Lagrange 定理 + `prop.simple-solvable` 可解单群恰为素数阶循环群 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 + `def.factorial` 阶乘 → `prop.a5-simple` 五次交错群的单性

由二项式系数的计数意义，先选出移动的三个或四个字母。三字母有两个循环方向，四字母中最小字母有三个配对选择，其余配对随即确定。五循环固定首字母后，其余四个字母可任意排列，共 $4!$ 种。以上大小合计 $1 + 20 + 15 + 12 + 12 = 60$。同循环型可由重标号共轭。三循环与两个不动点的换位交换，双换位与其任一换位因子交

> 续见 proofs/imp.a5-classes.4.md
