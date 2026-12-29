# 中央二项式系数给下界，素数的对数和给上界
`imp.nt-chebyshev` · 推出 · strong 边 · 根 `../`

`lem.central-binomial-valuation` 中央二项式系数的素因子 + `lem.primorial-bound` 素数乘积的上界 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.binomial` 二项式定理 + `thm.mvt` Lagrange 中值定理 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `thm.chebyshev-estimate` Чебышёв 估计

**上界。** 由 `lem.primorial-bound`，$\theta(x)\le x\log4$。现在数素数。不超过 $\sqrt x$ 的素数至多 $\sqrt{x}$ 个。而每个 $\sqrt{x} < p \le x$ 满足 $\log p \ge \tfrac12\log x$，这样的 $p$ 至多 $2(\theta(x)-\theta(\sqrt{x}))/\log x$ 个。故对实数 $x\ge2$，
$$\pi(x) \le \sqrt{x} + \frac{2\theta(x)}{\log x} \le \sqrt{x} + \frac{4x\log 2}{\log x}.$$
当 $x\ge16$ 时，$\log x\le\sqrt x$，故 $\sqrt x\le x/\log x$，从而 $\pi(x)\le(1+4\log2)x/\log x<6x/\log x$。

> 续见 proofs/imp.nt-chebyshev.4.md
