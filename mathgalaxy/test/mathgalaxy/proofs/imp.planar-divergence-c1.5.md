# 坐标卡与单位分解
`imp.planar-divergence-c1` · 推出 · strong 边 · 根 `../`

`thm.jordan-curve` Jordan 曲线定理 + `thm.inverse-function` 逆映射定理 + `def.compact` 紧 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.partition-of-unity` 单位分解 + `thm.derivative-rules` 求导法则 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.fubini-tonelli` Fubini 定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `def.derivative` 导数 → `lem.planar-divergence-c1` 正则连续可导边界的平面散度公式

$\Omega$ 的闭包紧。用有限个小圆盘覆盖它，使相应大圆盘位于某个坐标卡或 $\Omega$ 内部。记截断函数为 $\psi_k$，令 $\rho_1=\psi_1$，$\rho_k=\psi_k(1-\psi_1)\cdots(1-\psi_{k-1})$。

则 $\sum\rho_k=1-\prod(1-\psi_k)$，在闭包的一个邻域上等于 $1$。各 $\rho_k$ 非负，支撑包含于对应大圆盘中，故在这个邻域上构成连续可导的有限单位分解。

> 续见 proofs/imp.planar-divergence-c1.6.md
