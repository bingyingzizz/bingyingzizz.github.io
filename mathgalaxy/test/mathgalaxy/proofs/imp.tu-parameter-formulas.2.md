# 对弧长换参逐次求导，再计算混合积
`imp.tu-parameter-formulas` · 推出 · strong 边 · 根 `../`

`prop.unit-speed-parametrization` 单位速参数的存在与唯一性 + `thm.derivative-rules` 求导法则 + `def.frenet-frame` 曲率与挠率 + `thm.frenet-serret` Frenet–Serret 公式 + `prop.cross-product-laws` 叉积的运算律 → `prop.frenet-parameter-formulas` 任意参数下的曲率与挠率

设曲线为 $C^3$，在 $\kappa>0$ 的点附近讨论。此时 $T'=\alpha''$ 为 $C^1$ 且不为零，故 $\kappa,N\in C^1$，挠率有定义，且 $\dot\gamma\times\ddot\gamma=v^3\kappa B$。对 $\ddot\gamma=\dot vT+v^2\kappa N$ 再求导，由 `thm.frenet-serret`，只有 $N'=-\kappa T+\tau B$ 贡献副法向分量，故 $\langle\gamma^{(3)},B\rangle=v^3\kappa\tau$。代入即得挠率公式。

> 续见 proofs/imp.tu-parameter-formulas.3.md
