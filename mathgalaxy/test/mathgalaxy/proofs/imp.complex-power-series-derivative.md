# 用二次形式导数的绝对值级数估计复差商
`imp.complex-power-series-derivative` · 推出 · strong 边 · 根 `../`

`lem.power-series-calculus-radius` 幂级数逐项微分与积分的半径不变性 + `thm.convergence-radius` 收敛半径 + `prop.complex-field` 复数域与模的乘法性 + `prop.complex-triangle` 模长的三角不等式 + `def.holomorphic` 全纯函数 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 → `thm.complex-power-series-derivative` 复幂级数的逐项求导

令 $w=z-z_0$，选 $|w|<r<R$。由 `lem.power-series-calculus-radius` 连用两次，逐项微分一次、两次后的级数半径均为 $R$。由 `thm.convergence-radius` 和绝对收敛蕴含收敛，原级数与导数级数在开圆盘内均有和，且
$$C=\frac12\sum_{n\ge2}n(n-1)|a_n|r^{n-2}<\infty.$$

> 续见 proofs/imp.complex-power-series-derivative.2.md
