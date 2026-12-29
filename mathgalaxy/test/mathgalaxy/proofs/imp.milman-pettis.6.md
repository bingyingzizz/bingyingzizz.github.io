# 将二次对偶球中的弱星逼近提升为原空间中的范数收敛
`imp.milman-pettis` · 推出 · strong 边 · 根 `../`

`thm.goldstine` Goldstine 定理 + `def.uniformly-convex` 一致凸 + `def.reflexive-space` 自反空间 + `def.net` 网 + `def.dual-banach` 连续对偶空间 + `def.weak-star-topology` 弱*拓扑 + `def.banach-space` Banach 空间 + `prop.operator-norm` 算子范数与最小有界常数 + `def.dependent-choice` 依赖选择原理 + `prop.weak-star-net` 弱星收敛的判据 + `def.topological-convergence` 极限（滤子/网） → `thm.milman-pettis` Milman–Pettis 定理

对每个正整数 $n$，都能取指标 $\alpha_n$ 使其后的任意两项 $x_\alpha,x_\beta$ 相距小于 $1/n$。由有向性和依赖选择原理，可使 $\alpha_{n+1}\ge\alpha_n$。于是 $(x_{\alpha_n})$ 是 Cauchy 列，由完备性收敛到 $x\in X$。对 $\alpha\ge\alpha_n$，令 $m\to\infty$，由 $\|x_\alpha-x_{\alpha_m}\|<1/n$（$m\ge n$）

> 续见 proofs/imp.milman-pettis.7.md
