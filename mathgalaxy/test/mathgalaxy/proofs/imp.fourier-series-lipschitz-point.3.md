# Dirichlet 核与 Riemann–Lebesgue 引理
`imp.fourier-series-lipschitz-point` · 推出 · strong 边 · 根 `../`

`prop.dirichlet-kernel-partial-sum` Dirichlet 核与 Fourier 部分和的误差公式 + `prop.trig-derivatives` 正弦与余弦的复导数 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 + `thm.darboux-criterion` Darboux 判据 + `thm.riemann-lebesgue` Riemann–Lebesgue 引理 → `thm.fourier-series-lipschitz-point` Lipschitz 点处的 Fourier 收敛

$h$ 有界，且对每个 $\varepsilon>0$ 在 $\varepsilon\le|t|\le\pi$ 上 Riemann 可积，故在 $[-\pi,\pi]$ 上 Riemann 可积，因为原点附近小区间的上下和之差至多为两倍绝对值上界乘以区间长度，区间外则可用分割使差任意小（复值时分别处理实部和虚部）。所求差等于 $\frac1{2\pi}\int h(t)\sin((N+\frac12)t)\,dt$，由 `thm.riemann-lebesgue` 对频率 $N+1/2$ 应用正弦形式，得此项趋于零。$\blacksquare$
