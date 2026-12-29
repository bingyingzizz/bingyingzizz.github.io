# 弱*邻域归结为有限维：有限维的凸集分离
`imp.goldstine-hahn-banach` · 推出 · strong 边 · 根 `../`

`thm.projection-convex` 凸闭集的最近点 + `def.dual-banach` 连续对偶空间 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 + `prop.norm-induces-metric` 范数诱导的距离 + `prop.ell2-hilbert` 平方可和族的可数支撑与完备性 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.weak-star-net` 弱星收敛的判据 → `thm.goldstine` Goldstine 定理

由 `prop.bidouble-isometry`，典范嵌入将闭单位球映入二次对偶闭单位球。设 $\xi\in B_{X^{**}}$，考虑它的一个弱*邻域。由 `prop.weak-star-net`，将其中的原空间取为 $X^*$，可在此邻域中取基本开集 $\{\eta:|(\eta-\xi)(f_i)|<\varepsilon,\ i=1,\ldots,n\}$，$f_i\in X^*$。要证存在 $x\in B_X$ 使 $|f_i(x)-\xi(f_i)|<\varepsilon$。

> 续见 proofs/imp.goldstine-hahn-banach.2.md
