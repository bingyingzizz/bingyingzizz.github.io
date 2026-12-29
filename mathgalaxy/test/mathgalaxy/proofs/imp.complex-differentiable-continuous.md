# 用差商的局部有界性估计增量
`imp.complex-differentiable-continuous` · 推出 · strong 边 · 根 `../`

`def.holomorphic` 全纯函数 + `def.metric-continuity` 度量空间的连续 → `prop.complex-differentiable-continuous` 复可微蕴含连续

取 $M=|f'(z_0)|+1$，由差商收敛，存在 $r>0$ 使 $0<|h|<r$ 时 $|f(z_0+h)-f(z_0)|\le M|h|$。给定 $\varepsilon>0$，取 $\delta=\min(r,\varepsilon/M)$ 即得连续性。
