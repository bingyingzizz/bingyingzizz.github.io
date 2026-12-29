# 围道积分的分割和与长度估计
`imp.contour-sum-estimate` · 推出 · strong 边 · 根 `../`

`prop.integrable-examples` 哪些函数可积 + `def.riemann-sum` Riemann 和 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.complex-triangle` 模长的三角不等式 → `prop.contour-sum-estimate` 围道积分的分割和与长度估计

令 $u=f\circ\gamma$。若 $H$ 分段连续，则其实部、虚部及模有界且至多有有限个不连续点，因而都可积。于是 $|\int H|\le\int|H|$，因为对每个带标记的 Riemann 和应用复数三角不等式后即可取极限。对 $H=u\gamma'$ 应用此式即得长度估计。

> 续见 proofs/imp.contour-sum-estimate.2.md
