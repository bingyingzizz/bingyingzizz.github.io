# 沿道路积分闭 1-形式，再验证 Cauchy–Riemann 方程
`imp.harmonic-conjugate` · 推出 · strong 边 · 根 `../`

`def.harmonic` 调和函数 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.differentiate-under-integral` 积分号下求导 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 + `thm.mean-value-multi` 多元中值定理 + `thm.chain-rule-multi` 多元链式法则 + `lem.lebesgue-number` Lebesgue 数引理 + `prop.simply-connected-paths` 单连通的道路同伦判据 + `prop.holomorphic-harmonic` 全纯函数的实部与虚部调和 + `def.harmonic-conjugate` 共轭调和函数 → `thm.harmonic-conjugate` 调和函数的共轭

由 $u\in C^2(\Omega)$，$P,Q$ 的一阶偏导数都连续。由 $\Delta u=0$，$Q_x-P_y=u_{xx}+u_{yy}=0$，即 $\omega$ 是闭形式，$Q_x=P_y$。

**第二步：小矩形上的原函数。** 设 $D$ 是边平行于坐标轴的开矩形，闭包含于 $\Omega$。固定 $(x_0,y_0)\in D$，在 $D$ 上令

> 续见 proofs/imp.harmonic-conjugate.3.md
