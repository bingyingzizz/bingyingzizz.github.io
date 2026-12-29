# 以振幅估计保证乘积可积，再用保序性和介值定理
`imp.mean-value-integral` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.evt` 最值定理 + `prop.integrable-examples` 哪些函数可积 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 + `thm.ivt` 介值定理 → `thm.mean-value-integral` 积分中值定理

若 $\int_a^b g=0$，则 $\int_a^b fg=0$，任取 $\xi$ 即可。否则该积分为正，故 $c=(\int_a^b fg)/(\int_a^b g)\in[m,M]$。若 $m=M$，任取一点即可；否则在两个最值点之间应用介值定理，得 $f(\xi)=c$。取 $g\equiv1$ 即得平均值公式。

> 权函数不变号且积分非零时，加权平均落在函数的最小值和最大值之间。权函数不变号而积分为零时，乘积的积分也为零。
