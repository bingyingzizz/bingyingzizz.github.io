# 坐标卡与单位分解
`imp.planar-divergence-c1` · 推出 · strong 边 · 根 `../`

`thm.jordan-curve` Jordan 曲线定理 + `thm.inverse-function` 逆映射定理 + `def.compact` 紧 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.partition-of-unity` 单位分解 + `thm.derivative-rules` 求导法则 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.fubini-tonelli` Fubini 定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `def.derivative` 导数 → `lem.planar-divergence-c1` 正则连续可导边界的平面散度公式

献。由连续性，$\int_{g(x)}^{g(x+h)} P(x+h,y)\,dy$ 等于 $P(x,g(x))(g(x+h)-g(x))+o(|h|)$，其中积分区间长度为 $O(|h|)$。故 $J^\prime(x)=\int_c^{g(x)}\partial_xP(x,y)\,dy+P(x,g(x))g^\prime(x)$。场在矩形边缘附近为零，故 $J$ 在两端为零。连续截面的两种积分由 `prop.riemann-implies-lebesgue` 一致，积分得 $\partial_xP$ 的二重积分为 $-\int P(x,g(x))g^\prime(x)\,dx$。

> 续见 proofs/imp.planar-divergence-c1.9.md
