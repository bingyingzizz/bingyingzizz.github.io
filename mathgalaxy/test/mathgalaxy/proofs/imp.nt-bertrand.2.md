# Erdős 的中央二项式系数计数法
`imp.nt-bertrand` · 推出 · strong 边 · 根 `../`

`lem.central-binomial-valuation` 中央二项式系数的素因子 + `lem.primorial-bound` 素数乘积的上界 + `thm.binomial` 二项式定理 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.mvt` Lagrange 中值定理 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `thm.bertrand` Bertrand 假设

**情形二：$n \ge 468$。** 先从下方估计 $N$。在 $\sum_{k=0}^{2n}\binom{2n}{k}=4^{n}$ 中，中央项最大，因为相邻项之比 $(2n-k)/(k+1)$ 在 $k<n$ 时大于一，之后小于一。两端两项之和 $2 \le N$，中间 $2n-1$ 项都不超过 $N$，故 $4^{n} \le 2nN$，即 $N\ge4^n/(2n)$。

> 续见 proofs/imp.nt-bertrand.3.md
