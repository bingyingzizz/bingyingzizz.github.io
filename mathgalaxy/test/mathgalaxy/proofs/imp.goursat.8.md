# 由三角形引理构造局部原函数，以同伦处理闭路、以线段平均处理有孔区域
`imp.goursat` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `lem.goursat-triangle` Goursat 三角形引理 + `lem.cauchy-green` Cauchy–Green 恒等式 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.complex-differentiable-continuous` 复可微蕴含连续 → `thm.cauchy-goursat` Cauchy–Goursat 积分定理

对外圈及各内圈所围的单个 Jordan 区域分别应用 Cauchy–Green 恒等式，用外圈公式减去各内圈公式。各圈都取逆时针方向，面积积分在孔内相消，在剩余区域上被积函数为零。因此
$$\oint_{\gamma_0} f_h\,dz-\sum_{k=1}^n\oint_{\gamma_k}f_h\,dz=0.$$
在闭 $2\delta$ 邻域上对 $f$ 的实部、虚部分别用 Heine–Cantor 定理，得到 $f$ 的一致连续性。因此 $f_h$ 在 $K$ 上一致趋

> 续见 proofs/imp.goursat.9.md
