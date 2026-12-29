# 由三角形引理构造局部原函数，以同伦处理闭路、以线段平均处理有孔区域
`imp.goursat` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `lem.goursat-triangle` Goursat 三角形引理 + `lem.cauchy-green` Cauchy–Green 恒等式 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.complex-differentiable-continuous` 复可微蕴含连续 → `thm.cauchy-goursat` Cauchy–Goursat 积分定理

**局部原函数。** 在全纯域内的一个开圆盘中固定 $p$，令 $F(z)=\int_{[p,z]}f(\zeta)\,d\zeta$。由 Goursat 三角形引理（共线时直接用线段积分的可加性），$F(w)-F(z)=\int_{[z,w]}f$。扣除 $f(z)(w-z)$ 后，余项的模至多为 $|w-z|\max_{\zeta\in[z,w]}|f(\zeta)-f(z)|$。由连续性，$F'=f$。沿盘内任一分段 $C^1$ 曲线逐段用链式法则与微积分基本定理，积分只取决于端点。

> 续见 proofs/imp.goursat.2.md
