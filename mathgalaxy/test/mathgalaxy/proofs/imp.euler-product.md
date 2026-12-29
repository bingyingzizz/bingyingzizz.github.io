# 展开有限几何和并估计遗漏项
`imp.euler-product` · 推出 · strong 边 · 根 `../`

`def.riemann-zeta` Riemann ζ 函数 + `thm.p-series` p-级数 + `thm.geometric-series` 几何级数 + `thm.fundamental-arithmetic` 算术基本定理 → `thm.euler-product` Euler 乘积

记 $\sigma=\operatorname{Re}s>1$，则 $|n^{-s}|=n^{-\sigma}$，由 `thm.p-series` 知 $\sum_n n^{-\sigma}$ 收敛。对每个素数 $p$，几何级数 $\sum_k p^{-k\sigma}$ 收敛，故 $p^{-(K+1)\sigma}\to0$，从而
$$\sum_{k=0}^{K}p^{-ks}=\frac{1-p^{-(K+1)s}}{1-p^{-s}}\longrightarrow\frac1{1-p^{-s}}\qquad(K\to\infty).$$

> 续见 proofs/imp.euler-product.2.md
