# 坐标卡与单位分解
`imp.planar-divergence-c1` · 推出 · strong 边 · 根 `../`

`thm.jordan-curve` Jordan 曲线定理 + `thm.inverse-function` 逆映射定理 + `def.compact` 紧 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.partition-of-unity` 单位分解 + `thm.derivative-rules` 求导法则 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.fubini-tonelli` Fubini 定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `def.derivative` 导数 → `lem.planar-divergence-c1` 正则连续可导边界的平面散度公式

设某项支在边界矩形内，区域在图像 $y=g(x)$ 下方。交换两轴时同时交换场的两分量，散度和外向通量不变，面积积分可由 Fubini 交换次序。记矩形下边高为 $c$。令 $J(x)=\int_c^{g(x)}P(x,y)\,dy$。先固定上限 $g(x)$，由 `thm.differentiate-under-integral`，这部分的差商趋于 $\int_c^{g(x)}\partial_xP(x,y)\,dy$，因为连续偏导在闭矩形上有常数界。再计算上限变化的贡

> 续见 proofs/imp.planar-divergence-c1.8.md
