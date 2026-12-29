# Erdős 的中央二项式系数计数法
`imp.nt-bertrand` · 推出 · strong 边 · 根 `../`

`lem.central-binomial-valuation` 中央二项式系数的素因子 + `lem.primorial-bound` 素数乘积的上界 + `thm.binomial` 二项式定理 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.mvt` Lagrange 中值定理 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `thm.bertrand` Bertrand 假设

递减。起点有 $\ln936<8$、$30<\sqrt{936}<31$，两项之和小于 $8/30+32/468<1/3+1/100$，而 $\ln4/3>4/9$，这里 $\ln2=\int_1^2 dt/t>2/3$ 由中点切线估计，且 $e>5/2$）。由中值定理，$n \ge 468$ 时 $g(n)>0$，即 $4^{n/3} > (2n)^{1+\sqrt{2n}}$，与上式矛盾。故 $(n,2n)$ 内有素数。∎
