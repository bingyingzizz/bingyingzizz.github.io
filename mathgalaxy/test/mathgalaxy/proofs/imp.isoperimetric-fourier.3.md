# 对坐标函数用 Parseval 等式
`imp.isoperimetric-fourier` · 推出 · strong 边 · 根 `../`

`prop.integration-by-parts` 分部积分 + `cor.fourier-parseval-riemann` Riemann 可积函数的 Parseval 等式 + `def.derivative` 导数 + `lem.planar-divergence-c1` 正则连续可导边界的平面散度公式 + `prop.unit-speed-parametrization` 单位速参数的存在与唯一性 → `thm.isoperimetric-fourier` 等周不等式的 Fourier 形式

对一般长度的简单闭曲线，添上恒为零的第三坐标，由单位速参数的存在与唯一性得到弧长参数化 $\gamma(s)$。闭曲线在接缝处的单位切向量一致，故可将 $\gamma$ 连续可导地延拓为 $l$ 周期函数。令 $c=2\pi/l$，则 $t\mapsto c\gamma(t/c)$ 仍为单位速，周期为 $2\pi$。由平面散度公式，原曲线所围面积等于原边界积分绝对值的一半。代入新参数 $t=cs$，坐标放大 $c$ 倍，速度不变，积分元也放大 $c$ 倍，故原面积不超过 $\pi/c^2=l^2/(4\pi)$。 ∎
