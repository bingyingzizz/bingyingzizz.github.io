# 坐标卡与单位分解
`imp.planar-divergence-c1` · 推出 · strong 边 · 根 `../`

`thm.jordan-curve` Jordan 曲线定理 + `thm.inverse-function` 逆映射定理 + `def.compact` 紧 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.partition-of-unity` 单位分解 + `thm.derivative-rules` 求导法则 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.fubini-tonelli` Fubini 定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `def.derivative` 导数 → `lem.planar-divergence-c1` 正则连续可导边界的平面散度公式

**单位分解。** 令 $b(t)$ 在 $t\le0$ 时为零，在 $t\ge1$ 时为一，在中间取 $3t^2-2t^3$。中间的导数 $6t(1-t)$ 非负且在两端为零，故 $b$ 连续可导且取值在 $[0,1]$。对同心圆盘取半径 $0<r<s<R$、圆心 $a$，用 `thm.derivative-rules` 可知 $\psi(z)=b((s^2-|z-a|^2)/(s^2-r^2))$ 连续可导。它在半径 $r$ 的圆盘上恒为一，支撑包含于半径 $s$ 的闭圆盘，从而落在半径 $R$ 的开圆

> 续见 proofs/imp.planar-divergence-c1.4.md
