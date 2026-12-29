# 展开有限几何和并估计遗漏项
`imp.dirichlet-euler-product` · 推出 · strong 边 · 根 `../`

`def.dirichlet-l-function` Dirichlet L 函数 + `thm.p-series` p-级数 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.dirichlet-multiplicative` Dirichlet 特征标的完全积性 + `thm.geometric-series` 几何级数 + `thm.fundamental-arithmetic` 算术基本定理 → `prop.dirichlet-euler-product` Dirichlet L 函数的 Euler 乘积

展开有限乘积，并用素因子分解的唯一性，得
$$\prod_{p\le N}|1-z_p|\le\prod_{p\le N}(1+p^{-\sigma})\le\zeta(\sigma).$$
所以部分积的模至少为 $1/\zeta(\sigma)$，极限不为零。又 $|1-z_p|\ge1-2^{-\sigma}$，故
$$\sum_p|(1-z_p)^{-1}-1|=\sum_p\frac{|z_p|}{|1-z_p|}\le\frac{1}{1-2^{-\sigma}}\sum_p p^{-\sigma}<\infty,$$
即乘积绝对收敛。
