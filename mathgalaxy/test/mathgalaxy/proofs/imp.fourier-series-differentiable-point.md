# Dirichlet 核与 Riemann–Lebesgue 引理
`imp.fourier-series-differentiable-point` · 推出 · strong 边 · 根 `../`

`prop.dirichlet-kernel-partial-sum` Dirichlet 核与 Fourier 部分和的误差公式 + `prop.trig-derivatives` 正弦与余弦的复导数 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 + `thm.darboux-criterion` Darboux 判据 + `thm.riemann-lebesgue` Riemann–Lebesgue 引理 → `thm.fourier-series-differentiable-point` 可导点处的 Fourier 级数收敛

用 `prop.dirichlet-kernel-partial-sum` 表示 $S_Nf(t_0)-f(t_0)$。由 `prop.trig-derivatives`，$\sin'(0)=1$，故 $t/\sin(t/2)\to2$。由 `prop.trig-principal-intervals`，在 $[-\pi,\pi]$ 中分母只在零点消失。

> 续见 proofs/imp.fourier-series-differentiable-point.2.md
