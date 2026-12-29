# MCT $\implies$ 逐项积分
`imp.termwise` · 推出 · strong 边 · 根 `../`

`prop.nonnegative-integral-linearity` 非负积分的可加性与齐次性 + `thm.mct` 单调收敛定理 + `prop.measurable-closure` 可测函数的封闭性 → `thm.termwise-integration` 逐项积分

由 `prop.nonnegative-integral-linearity` 对有限项归纳，得

$$\int\sum_{n=1}^{N} f_n=\sum_{n=1}^{N}\int f_n.$$

部分和非负且逐点递增，极限是可测函数 $\sum_{n=1}^\infty f_n$；由单调收敛定理，

$$\int\sum_{n=1}^{\infty} f_n=\lim_{N\to\infty}\int\sum_{n=1}^{N} f_n=\lim_{N\to\infty}\sum_{n=1}^{N}\int f_n=\sum_{n=1}^{\infty}\int f_n.$$

两边可同时为正无穷。
