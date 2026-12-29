# Dirichlet 核与 Riemann–Lebesgue 引理
`imp.fourier-series-lipschitz-point` · 推出 · strong 边 · 根 `../`

`prop.dirichlet-kernel-partial-sum` Dirichlet 核与 Fourier 部分和的误差公式 + `prop.trig-derivatives` 正弦与余弦的复导数 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 + `thm.darboux-criterion` Darboux 判据 + `thm.riemann-lebesgue` Riemann–Lebesgue 引理 → `thm.fourier-series-lipschitz-point` Lipschitz 点处的 Fourier 收敛

令 $h(t)=(f(t_0-t)-f(t_0))/\sin(t/2)$（$t\ne0$），$h(0)=0$。缩小 $\delta$ 使 $0<|t|<\delta$ 时 $|t/\sin(t/2)|\le3$，则由假设 $|h(t)|\le3M$。在 $\delta\le|t|\le\pi$ 上由 `prop.riemann-product` 知 $h$ 可积，因为它是 Riemann 可积函数与连续函数之积。

> 续见 proofs/imp.fourier-series-lipschitz-point.3.md
