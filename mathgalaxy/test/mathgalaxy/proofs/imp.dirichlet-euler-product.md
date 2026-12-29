# 展开有限几何和并估计遗漏项
`imp.dirichlet-euler-product` · 推出 · strong 边 · 根 `../`

`def.dirichlet-l-function` Dirichlet L 函数 + `thm.p-series` p-级数 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.dirichlet-multiplicative` Dirichlet 特征标的完全积性 + `thm.geometric-series` 几何级数 + `thm.fundamental-arithmetic` 算术基本定理 → `prop.dirichlet-euler-product` Dirichlet L 函数的 Euler 乘积

记 $\sigma=\operatorname{Re}s>1$，$z_p=\chi(p)p^{-s}$。由 `prop.dirichlet-multiplicative`，$|\chi(m)|\le1$，故级数的绝对值之和不超过 $\zeta(\sigma)$，它由 `thm.p-series` 有限。由 `thm.absolute-implies-convergent`，定义 $L(s,\chi)$ 的复级数收敛。又 $|z_p|\le p^{-\sigma}<1$。几何级数 $\sum_k p^{-k\sigma}$ 收敛，故 $z_p^{K+1}\to0$，从而
$$\sum_{k=0}^{K}z_p^k=\frac{1-z_p^{K+1}}{1-z_p}\longrightarrow\frac1{1-z_p}\qquad(K\to\infty).$$

> 续见 proofs/imp.dirichlet-euler-product.2.md
