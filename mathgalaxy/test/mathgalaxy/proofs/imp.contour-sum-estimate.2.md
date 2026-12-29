# 围道积分的分割和与长度估计
`imp.contour-sum-estimate` · 推出 · strong 边 · 根 `../`

`prop.integrable-examples` 哪些函数可积 + `def.riemann-sum` Riemann 和 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.complex-triangle` 模长的三角不等式 → `prop.contour-sum-estimate` 围道积分的分割和与长度估计

把每个小区间在折点处分段，对 $\gamma$ 的两个分量应用 Newton–Leibniz 公式，得到 $\gamma(t_j)-\gamma(t_{j-1})=\int_{t_{j-1}}^{t_j}\gamma'(t)\,dt$。记 $\omega(\delta)=\sup_{|s-t|\le\delta}|u(s)-u(t)|$。由积分可加性，分割和与围道积分之差的模至多为
$$\sum_j\int_{t_{j-1}}^{t_j}|u(\tau_j)-u(t)|\,|\gamma'(t)|\,dt\le L\omega(\|\Delta\|).$$
对 $u$ 的实部和虚部分别用 Heine–Cantor 定理，再用两分量之差的绝对值之和控制复数差的模，得 $u$ 在闭区间上一致连续，故右端趋于零。

> 续见 proofs/imp.contour-sum-estimate.3.md
