# 以振幅估计保证乘积可积，再用保序性和介值定理
`imp.mean-value-integral` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.evt` 最值定理 + `prop.integrable-examples` 哪些函数可积 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 + `thm.ivt` 介值定理 → `thm.mean-value-integral` 积分中值定理

闭区间有界且闭，因而紧。由最值定理，连续函数 $f$ 取得最小值 $m$ 和最大值 $M$，故有界且由连续性可积。由 `prop.riemann-product`，$fg$ 也可积。

若 $g\le0$，以 $-g$ 代替 $g$，由积分线性性等式两边同时变号，故只需考虑 $g\ge0$。由 $mg\le fg\le Mg$ 及积分的保序性、线性性，

$$m\int_a^b g\le\int_a^b fg\le M\int_a^b g.$$

> 续见 proofs/imp.mean-value-integral.2.md
