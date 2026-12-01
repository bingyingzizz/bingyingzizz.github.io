# 非负增量无穷乘积判据
`imp.mg4h1-positive-product` · 推出 · strong 边 · 根 `../`

`thm.product-log` 正项无穷乘积的对数判据 + `thm.series-term-zero` 级数收敛的必要条件 + `thm.comparison-test` 比较判别法 + `def.exp-function` 指数函数 + `def.log-function` 对数函数与 e → `thm.positive-product` 非负增量无穷乘积判据

由正项乘积对数判据，比较 $\sum\log(1+\alpha_n)$ 与 $\sum\alpha_n$。若后者收敛则 $\alpha_n\to0$；若前者收敛则 $\log(1+\alpha_n)\to0$，由指数函数连续性亦得 $\alpha_n\to0$。因 $\lim_{t\to0}\log(1+t)/t=1$，对最终的非负 $\alpha_n$ 有 $\alpha_n/2\le\log(1+\alpha_n)\le2\alpha_n$（零项也成立）。比较判别法给出同敛散。
