# 中央二项式系数给下界，素数的对数和给上界
`imp.nt-chebyshev` · 推出 · strong 边 · 根 `../`

`lem.central-binomial-valuation` 中央二项式系数的素因子 + `lem.primorial-bound` 素数乘积的上界 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.binomial` 二项式定理 + `thm.mvt` Lagrange 中值定理 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `thm.chebyshev-estimate` Чебышёв 估计

**较小的 $x$。** 当 $2\le x<16$ 时，$\log x<6$，故 $\pi(x)\le x<6x/\log x$。函数 $t/\log t$ 先减后增，在 $[2,3]$ 上小于 $3$，在 $[3,16]$ 上小于 $6$。当 $2\le x<3$ 与 $3\le x<16$ 时，$\pi(x)$ 分别至少为 $1$ 和 $2$，而 $0.28\cdot3<1$、$0.28\cdot6<2$，故下界也成立。
