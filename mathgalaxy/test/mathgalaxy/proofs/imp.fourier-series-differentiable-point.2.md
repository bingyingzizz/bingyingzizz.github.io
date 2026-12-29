# Dirichlet 核与 Riemann–Lebesgue 引理
`imp.fourier-series-differentiable-point` · 推出 · strong 边 · 根 `../`

`prop.dirichlet-kernel-partial-sum` Dirichlet 核与 Fourier 部分和的误差公式 + `prop.trig-derivatives` 正弦与余弦的复导数 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 + `thm.darboux-criterion` Darboux 判据 + `thm.riemann-lebesgue` Riemann–Lebesgue 引理 → `thm.fourier-series-differentiable-point` 可导点处的 Fourier 级数收敛

令 $h(t)=(f(t_0-t)-f(t_0))/\sin(t/2)$（$t\ne0$），并令 $h(0)=-2f'(t_0)$。可导性使 $h$ 在 $0$ 附近有界且在 $0$ 连续；在任意避开零的闭子区间上，由 `prop.riemann-product` 知它可积。原点两侧长度合计为 $2\delta$ 的区间对上下和之差的贡献至多是 $4\delta\sup|h|$，可任意小。分别对实部和虚部使用 `thm.darboux-criterion`，故 $h$ 在 $[-\pi,\pi]$ 上 Riemann 可积。

> 续见 proofs/imp.fourier-series-differentiable-point.3.md
