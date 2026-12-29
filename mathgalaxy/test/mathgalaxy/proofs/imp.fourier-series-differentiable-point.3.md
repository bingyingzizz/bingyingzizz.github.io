# Dirichlet 核与 Riemann–Lebesgue 引理
`imp.fourier-series-differentiable-point` · 推出 · strong 边 · 根 `../`

`prop.dirichlet-kernel-partial-sum` Dirichlet 核与 Fourier 部分和的误差公式 + `prop.trig-derivatives` 正弦与余弦的复导数 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 + `thm.darboux-criterion` Darboux 判据 + `thm.riemann-lebesgue` Riemann–Lebesgue 引理 → `thm.fourier-series-differentiable-point` 可导点处的 Fourier 级数收敛

于是所求差是 $h(t)\sin((N+\frac12)t)$ 积分的 $1/(2\pi)$ 倍。对频率 $N+1/2$ 直接应用 `thm.riemann-lebesgue` 的正弦形式即知此差趋于零。
