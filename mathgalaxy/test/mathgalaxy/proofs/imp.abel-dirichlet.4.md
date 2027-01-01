# 先化至递减趋零，再分离单调因子的极限
`imp.abel-dirichlet` · 推出 · strong 边 · 根 `../`

`lem.abel-summation` Abel 求和（分部求和） + `thm.monotone-convergence` 单调有界定理 + `thm.series-linearity` 收敛级数的线性组合 + `thm.cauchy-criterion-series` 级数的 Cauchy 准则 → `thm.abel-dirichlet-series` Abel–Dirichlet 判别法

若 $b_n$ 单调不减且趋于零，则 $-b_n$ 单调不增并趋于零。将前一情形用于 $-b_n$，再由级数线性性取负即得。

**Abel 判别法。** 由单调有界收敛定理，$b_n\to b\in\mathbb R$。因 $\sum a_n$ 收敛，其部分和收敛，尾部距极限小于 $1$，前面有限项也有界。对单调趋零的 $b_n-b$ 应用刚证的 Dirichlet 判别法，再用级数线性性合并

$$\sum a_n b_n=\sum a_n(b_n-b)+b\sum a_n.$$

若 $a_n$ 为复数，部分和的有界性或收敛性分别传递给实部和虚部。因 $b_n$ 为实数，分两次应用上述结论再合并即可。

> 分部求和用于趋于零的部分，常数部分需要原级数收敛。
