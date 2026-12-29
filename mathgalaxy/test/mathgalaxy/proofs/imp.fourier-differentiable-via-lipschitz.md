# 由差商有界归约到点态 Lipschitz 条件
`imp.fourier-differentiable-via-lipschitz` · 推出 · strong 边 · 根 `../`

`def.derivative` 导数 + `thm.fourier-series-lipschitz-point` Lipschitz 点处的 Fourier 收敛 → `thm.fourier-series-differentiable-point` 可导点处的 Fourier 级数收敛

当 $t\to0$ 时，$(f(t_0-t)-f(t_0))/(-t)$ 趋于 $f'(t_0)$，故在某个去心邻域中其模不超过 $1+|f'(t_0)|$。乘以 $|t|$ 即得点态估计，在 $t=0$ 也成立。应用 Lipschitz 点收敛定理。
