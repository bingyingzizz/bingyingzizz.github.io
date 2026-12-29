# 中央二项式系数给下界，素数的对数和给上界
`imp.nt-chebyshev` · 推出 · strong 边 · 根 `../`

`lem.central-binomial-valuation` 中央二项式系数的素因子 + `lem.primorial-bound` 素数乘积的上界 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.binomial` 二项式定理 + `thm.mvt` Lagrange 中值定理 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `thm.chebyshev-estimate` Чебышёв 估计

$N \ge 4^{n}/(2n+1)$ 合并、取对数：
$$\pi(2n) \ge \frac{n\log 4 - \log(2n+1)}{\log(2n)} = \frac{\log 4}{2}\cdot\frac{2n}{\log(2n)} - \frac{\log(2n+1)}{\log(2n)}.$$
若 $x\ge16$ 为实数，取 $n=\lfloor x/2\rfloor$，$y=2n\ge16$。有 $\log(y+1)\le2\log y$，且由中值定理，$\log y/y$ 在 $y\ge e$ 时递减，故 $\pi(x)\ge\pi(y)\ge(\log2-2\log16/16)y/\log y=(\log2)y/(2\log y)$。又 $x<y+2\le9y/8$，故 $\pi(x)>(4\log2/9)x/\log x>0.28x/\log x$。

> 续见 proofs/imp.nt-chebyshev.3.md
