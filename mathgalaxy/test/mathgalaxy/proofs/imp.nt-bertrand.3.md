# Erdős 的中央二项式系数计数法
`imp.nt-bertrand` · 推出 · strong 边 · 根 `../`

`lem.central-binomial-valuation` 中央二项式系数的素因子 + `lem.primorial-bound` 素数乘积的上界 + `thm.binomial` 二项式定理 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.mvt` Lagrange 中值定理 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `thm.bertrand` Bertrand 假设

反设 $(n,2n)$ 内没有素数。$N$ 的素因子整除 $(2n)!$，故不超过 $2n$。又 $2n$ 不是素数，而 $n < p < 2n$ 已被排除，所以 $N$ 的素因子都满足 $p \le n$。因 $2n/3>2$，由 `lem.central-binomial-valuation` 的第三条，$2n/3 < p \le n$ 的素数不整除 $N$，故 $N$ 的素因子都 $\le 2n/3$。由算术基本定理，$N$ 是各素因子所贡献的素数幂 $p^{\operatorname{ord}_p(N)}$ 之积。把它们分成两段：

> 续见 proofs/imp.nt-bertrand.4.md
