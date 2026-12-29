# 辐角原理 $\implies$ Rouché 定理
`imp.rouche` · 推出 · strong 边 · 根 `../`

`thm.argument-principle` 辐角原理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.ivt` 介值定理 → `thm.rouche` Rouché 定理

**第四步：整数 + 连续 = 常数。** 若 $N(0)$ 与 $N(1)$ 不同，由介值定理，$N$ 必取到两者之间的非整数值，矛盾。故 $N(0) = N(1)$，即 $f$ 与 $f + g$ 在 $\gamma$ 内部的零点数相同。∎

> 边界上的严格不等式保证变形过程中没有零点穿过边界。围道积分的长度估计则把被积函数的一致变化转化为零点数的连续变化。
