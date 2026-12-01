# 非负增量判据与平方项级数
`imp.infinite-product-absolute-convergence` · 推出 · strong 边 · 根 `../`

`thm.positive-product` 非负增量无穷乘积判据 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `thm.series-term-zero` 级数收敛的必要条件 + `thm.comparison-test` 比较判别法 + `thm.series-square-and-product-equiconvergence` 平方项级数与无穷乘积同敛散 → `thm.infinite-product-absolute-convergence` 无穷乘积的绝对收敛充分判据

由非负增量无穷乘积判据，$\prod_{n=1}^{\infty}(1+|\alpha_n|)$ 收敛推出 $\sum|\alpha_n|$ 收敛，故 $\sum\alpha_n$ 收敛，且 $|\alpha_n|\to0$。充分靠后有 $\alpha_n^2\le|\alpha_n|$，比较判别法给出 $\sum\alpha_n^2$ 收敛。结合 $1+\alpha_n\ne0$，平方项级数判据给出 $\prod_{n=1}^{\infty}(1+\alpha_n)$ 收敛于非零极限。∎
