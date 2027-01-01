# Riemann–Lebesgue 引理　`thm.riemann-lebesgue`　·　说明
根 `../`

Riemann–Lebesgue 引理说明 Fourier 系数趋于零，仅凭这种衰减还不能推出 Fourier 级数逐点收敛。与之不同，Lebesgue 判据（`thm.riemann-lebesgue-criterion`）刻画闭区间上的有界函数何时 Riemann 可积。

有界性本身不足以保证 Riemann 积分存在。例如非退化区间上的 $\mathbf1_{\mathbb Q}$ 处处不连续，却在 Lebesgue 意义下几乎处处为零。

一般 $L^1$ 函数的 Fourier 变换在无穷远处趋于零，见 `thm.riemann-lebesgue-l1`。若要比较函数与其 Fourier 变换的 $L^2$ 范数，Schwartz 函数情形见 `thm.plancherel-schwartz`。
