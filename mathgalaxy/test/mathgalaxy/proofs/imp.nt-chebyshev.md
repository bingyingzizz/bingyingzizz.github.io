# 中央二项式系数给下界，素数的对数和给上界
`imp.nt-chebyshev` · 推出 · strong 边 · 根 `../`

`lem.central-binomial-valuation` 中央二项式系数的素因子 + `lem.primorial-bound` 素数乘积的上界 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.binomial` 二项式定理 + `thm.mvt` Lagrange 中值定理 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `thm.chebyshev-estimate` Чебышёв 估计

**下界。** 对整数 $n \ge 1$ 令 $N := \binom{2n}{n}$。由 $\sum_{k=0}^{2n}\binom{2n}{k} = 4^{n}$、且 $\binom{2n}{n}$ 是其中最大的一项（相邻项之比为 $(2n-k)/(k+1)$，在 $k<n$ 时大于一，之后小于一），得
$$\frac{4^{n}}{2n+1} \le N \le 4^{n}.$$
另一方面，$N$ 的素因子都整除 $(2n)!$，故不超过 $2n$。由 `lem.central-binomial-valuation`，每个素数 $p$ 都满足 $p^{\operatorname{ord}_p(N)} \le 2n$。由算术基本定理把这些素数幂相乘，得
$$N = \prod_{p \le 2n} p^{\operatorname{ord}_p(N)} \le (2n)^{\pi(2n)}.$$
与 

> 续见 proofs/imp.nt-chebyshev.2.md
