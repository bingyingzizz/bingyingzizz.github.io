# 把模1的特征标代入一般 Euler 乘积
`imp.euler-product-specialization` · 推出 · strong 边 · 根 `../`

`prop.dirichlet-euler-product` Dirichlet L 函数的 Euler 乘积 + `def.dirichlet-character` Dirichlet 特征标 + `def.dirichlet-l-function` Dirichlet L 函数 + `def.riemann-zeta` Riemann ζ 函数 → `thm.euler-product` Euler 乘积

模 $1$ 的唯一特征标在每个整数上取值 $1$。由 `def.dirichlet-l-function` 与 `def.riemann-zeta`，此时 $L(s,\chi)=\zeta(s)$。代入 `prop.dirichlet-euler-product`，每个因子成为 $(1-p^{-s})^{-1}$；非零极限与绝对收敛也直接继承。
