# 正尾乘积的对数与平方项估计
`imp.series-square-and-product-equiconvergence` · 推出 · strong 边 · 根 `../`

`thm.series-term-zero` 级数收敛的必要条件 + `thm.product-log` 正项无穷乘积的对数判据 + `def.log-function` 对数函数与 e + `thm.derivative-rules` 求导法则 + `thm.taylor` Taylor 公式 + `thm.comparison-test` 比较判别法 + `thm.series-linearity` 收敛级数的线性组合 + `prop.limit-arithmetic` 极限的四则运算与保序性 → `thm.series-square-and-product-equiconvergence` 平方项级数与无穷乘积同敛散

由 $\sum\alpha_n$ 收敛知 $\alpha_n\to0$。取 $N$ 使 $n\ge N$ 时 $|\alpha_n|\le 1/2$。前 $N-1$ 个因子的乘积为非零实数，由极限的乘除法，原积趋于非零极限当且仅当正因子尾积趋于非零极限。由正项无穷乘积的对数判据，这等价于 $\sum_{n\ge N}\log(1+\alpha_n)$ 收敛。

> 续见 proofs/imp.series-square-and-product-equiconvergence.2.md
