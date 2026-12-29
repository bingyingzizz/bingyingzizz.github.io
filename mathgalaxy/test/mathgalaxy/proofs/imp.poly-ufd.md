# 从主理想整环的唯一分解到首一规范化
`imp.poly-ufd` · 推出 · strong 边 · 根 `../`

`thm.division-algorithm` 带余除法 + `prop.euclidean-pid` Euclid 整环是主理想整环 + `thm.pid-is-ufd` 主理想整环是唯一分解整环 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 → `thm.poly-ufd` K[x] 是唯一分解整环

带余除法给出以次数为 Euclid 函数的整环 $K[x]$。由 Euclid 整环的主理想性质，它是主理想整环，故由主理想整环的唯一分解定理得到相伴意义下的唯一分解。

由乘积次数公式，乘积为 $1$ 的两个多项式都只能是常数。反过来，域中的非零常数都有逆。因此这里的非零非单位恰为正次数多项式，相伴就是相差非零常数倍。

> 续见 proofs/imp.poly-ufd.2.md
