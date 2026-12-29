# 对 Cauchy–Riemann 方程求偏导
`imp.holomorphic-harmonic` · 推出 · strong 边 · 根 `../`

`thm.cauchy-higher-derivative` 高阶导数公式 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.mixed-partials` 混合偏导相等 + `def.harmonic` 调和函数 → `prop.holomorphic-harmonic` 全纯函数的实部与虚部调和

**二阶偏导数连续。** 任取 $\Omega$ 中一点，在以它为心、闭包含于 $\Omega$ 的圆盘上用高阶导数公式，知 $f^{\prime}$ 与 $f^{\prime\prime}$ 存在且全纯，因而连续。复差商沿两个坐标方向取极限，得 $f_x=f^{\prime}$、$f_y=if^{\prime}$。对全纯函数 $f^{\prime}$ 再作一次，可见 $f$ 的各个二阶偏导数都是 $f^{\prime\prime}$ 的常数倍，因而连续。分别取实部和虚部，得 $u,v\in C^2(\Omega)$。

**验证 Laplace 方程。** Cauchy–Riemann 方程 $u_x=v_y$、$u_y=-v_x$ 在 $\Omega$ 上处处成立，可以再求偏导。二阶偏导数连续，故混合偏导相等，于是

> 续见 proofs/imp.holomorphic-harmonic.2.md
