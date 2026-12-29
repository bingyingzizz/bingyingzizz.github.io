# 指数和裂项与周期积分换元
`imp.dirichlet-kernel-partial-sum` · 推出 · strong 边 · 根 `../`

`prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 → `prop.dirichlet-kernel-partial-sum` Dirichlet 核与 Fourier 部分和的误差公式

由 `prop.exp-properties` 和 `prop.complex-exp-polar`，
$$(e^{it/2}-e^{-it/2})D_N(t)=e^{i(N+1/2)t}-e^{-i(N+1/2)t}.$$
两侧各提出 $2i$ 即得正弦商。若分母为零，则 $e^{it/2}=e^{-it/2}$，故 $e^{it}=1$，和中每项都是 $1$。由 `prop.circle-exponential-orthogonality`，仅零频率对平均有贡献。

> 续见 proofs/imp.dirichlet-kernel-partial-sum.2.md
