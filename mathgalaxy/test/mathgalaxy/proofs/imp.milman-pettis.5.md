# 将二次对偶球中的弱星逼近提升为原空间中的范数收敛
`imp.milman-pettis` · 推出 · strong 边 · 根 `../`

`thm.goldstine` Goldstine 定理 + `def.uniformly-convex` 一致凸 + `def.reflexive-space` 自反空间 + `def.net` 网 + `def.dual-banach` 连续对偶空间 + `def.weak-star-topology` 弱*拓扑 + `def.banach-space` Banach 空间 + `prop.operator-norm` 算子范数与最小有界常数 + `def.dependent-choice` 依赖选择原理 + `prop.weak-star-net` 弱星收敛的判据 + `def.topological-convergence` 极限（滤子/网） → `thm.milman-pettis` Milman–Pettis 定理

对每个 $0<\varepsilon\le2$，取一致凸性给出的 $0<\delta\le1$。上面取 $\eta=\delta/2$，则充分靠后的任意两项 $y_\alpha,y_\beta$ 的中点在该泛函下的实部大于 $1-\delta/2$，故中点范数大于 $1-\delta$。由一致凸性，两项距离小于 $\varepsilon$。因此两网均为范数 Cauchy 网。

> 续见 proofs/imp.milman-pettis.6.md
