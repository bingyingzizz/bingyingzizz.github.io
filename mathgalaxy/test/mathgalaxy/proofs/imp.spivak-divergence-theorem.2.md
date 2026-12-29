# 对 $\iota_{X}\mathrm{d}V$ 用 Stokes $\implies$ 散度定理
`imp.spivak-divergence-theorem` · 推出 · strong 边 · 根 `../`

`prop.divergence-calculus` 散度的坐标式与乘积律 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `def.boundary-orientation` 边界的诱导定向 + `def.interior-product` 内乘 + `thm.stokes` Stokes 定理 → `thm.divergence-theorem` 散度定理

认出边界形式：在 $p\in\partial M$，写 $X=g(X,N)N+X^\top$。正维边界取诱导定向的标准正交基 $v_1,\ldots,v_{n-1}$。外向单位法向在前给出 $M$ 的正向标准正交基，故 $\mathrm dV_g(N,v_1,\ldots,v_{n-1})=1$。因 $X^\top$ 是其余基的线性组合，交错性使 $\mathrm dV_g(X^\top,v_1,\ldots,v_{n-1})=0$。所以
$$i^*\omega(v_1,\ldots,v_{n-1})=g(X,N)\mathrm dA(v_1,\ldots,v_{n-1}),$$
即 $i^*\omega=g(X,N)\mathrm dA$。当 $n=1$ 时边界各点的定向符号为 $\mathrm dV_g(N)=\pm1$，同样有 $\omega=g(X,N)\mathrm dV_g(N)=g(X,N)\mathrm dA$。将此代入 Stokes 公式即得结论。
