# 由三角形引理构造局部原函数，以同伦处理闭路、以线段平均处理有孔区域
`imp.goursat` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `lem.goursat-triangle` Goursat 三角形引理 + `lem.cauchy-green` Cauchy–Green 恒等式 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.complex-differentiable-continuous` 复可微蕴含连续 → `thm.cauchy-goursat` Cauchy–Goursat 积分定理

**有孔区域上的光滑化。** 记外圈所围闭区域删去各内圈内部后所得紧集为 $K$。取 $\delta>0$ 使 $K$ 的闭 $2\delta$ 邻域仍在全纯域内。对 $0<h<\delta$，在 $K$ 的开 $\delta$ 邻域上令
$$f_h(z)=\frac1h\int_{[z,z+h]}f(\zeta)\,d\zeta.$$
每条线段及其附近的平移都落在同一个全纯圆盘内，故局部有 $f_h(z)=(F(z+h)-F(z))/h$。于是 $f_h$ 全纯，且 $f_h'(z)=(f(z+h)-f(z))/h$ 连续。由 Ca

> 续见 proofs/imp.goursat.5.md
