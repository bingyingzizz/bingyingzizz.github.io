# 将二次对偶球中的弱星逼近提升为原空间中的范数收敛
`imp.milman-pettis` · 推出 · strong 边 · 根 `../`

`thm.goldstine` Goldstine 定理 + `def.uniformly-convex` 一致凸 + `def.reflexive-space` 自反空间 + `def.net` 网 + `def.dual-banach` 连续对偶空间 + `def.weak-star-topology` 弱*拓扑 + `def.banach-space` Banach 空间 + `prop.operator-norm` 算子范数与最小有界常数 + `def.dependent-choice` 依赖选择原理 + `prop.weak-star-net` 弱星收敛的判据 + `def.topological-convergence` 极限（滤子/网） → `thm.milman-pettis` Milman–Pettis 定理

得 $\|x_\alpha-x\|\le1/n$，故整个网收敛到 $x$。于是对每个 $\psi\in X^*$ 有 $\xi(\psi)=\lim_\alpha\psi(x_\alpha)=\psi(x)$，即 $\xi=J_Xx$。

> Milman–Pettis 定理用 Goldstine 定理取得弱星逼近网，再用一致凸性证明该网在范数下是 Cauchy 网。
