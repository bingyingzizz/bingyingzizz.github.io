# 正尾乘积的对数与平方项估计
`imp.series-square-and-product-equiconvergence` · 推出 · strong 边 · 根 `../`

`thm.series-term-zero` 级数收敛的必要条件 + `thm.product-log` 正项无穷乘积的对数判据 + `prop.log-quadratic-series-criterion` 对数二次判据 + `thm.series-linearity` 收敛级数的线性组合 + `prop.limit-arithmetic` 极限的四则运算与绝对值 → `thm.series-square-and-product-equiconvergence` 平方项级数与无穷乘积同敛散

因 $\sum_{n\ge N}\alpha_n$ 收敛，级数的线性性表明该对数级数收敛当且仅当 $\sum_{n\ge N}(\alpha_n-\log(1+\alpha_n))$ 收敛。尾数列满足对数二次判据的假设，故这又等价于 $\sum_{n\ge N}\alpha_n^2$ 收敛。有限首项不影响级数的收敛性，结论成立。∎
