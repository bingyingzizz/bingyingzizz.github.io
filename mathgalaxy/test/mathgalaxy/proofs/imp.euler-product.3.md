# 展开有限几何和并估计遗漏项
`imp.euler-product` · 推出 · strong 边 · 根 `../`

`def.riemann-zeta` Riemann ζ 函数 + `thm.p-series` p-级数 + `thm.geometric-series` 几何级数 + `thm.fundamental-arithmetic` 算术基本定理 → `thm.euler-product` Euler 乘积

再证极限不为零。展开有限乘积，并用素因子分解的唯一性，得
$$\prod_{p\le N}|1-p^{-s}|\le\prod_{p\le N}(1+p^{-\sigma})\le\sum_{n\ge1}n^{-\sigma}=\zeta(\sigma).$$
故每个部分积的模至少为 $1/\zeta(\sigma)$，极限也是如此。

最后，$|1-p^{-s}|\ge1-2^{-\sigma}$，所以
$$\sum_p\left|\frac{1}{1-p^{-s}}-1\right|=\sum_p\frac{p^{-\sigma}}{|1-p^{-s}|}\le\frac{1}{1-2^{-\sigma}}\sum_{n\ge2}n^{-\sigma}<\infty,$$
即乘积绝对收敛。
