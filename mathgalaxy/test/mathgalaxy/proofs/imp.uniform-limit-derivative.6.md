# 先用中值定理控制函数差，再估计差商
`imp.uniform-limit-derivative` · 推出 · strong 边 · 根 `../`

`def.uniform-convergence` 一致收敛 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-limit-continuous` 一致收敛保连续 + `prop.uniform-cauchy-criterion` 实值函数列的一致 Cauchy 准则 + `thm.derivative-rules` 求导法则 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `thm.cauchy-criterion` Cauchy 收敛准则 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `prop.uniform-sup-criterion` 一致收敛与一致 Cauchy 的上确界判据 + `def.derivative` 导数 + `thm.triangle` 三角不等式 + `prop.limit-order-preservation` 极限的保序性 → `thm.uniform-limit-derivative` 导数与极限交换

固定 $x$，取 $h\ne0$ 且 $x+h\in[a,b]$。由中值定理，$f_n$ 的差商等于两点之间某处的导数，故

> 续见 proofs/imp.uniform-limit-derivative.7.md
