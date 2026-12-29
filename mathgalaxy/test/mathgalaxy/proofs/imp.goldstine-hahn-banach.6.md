# 弱*邻域归结为有限维：有限维的凸集分离
`imp.goldstine-hahn-banach` · 推出 · strong 边 · 根 `../`

`thm.projection-convex` 凸闭集的最近点 + `def.dual-banach` 连续对偶空间 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 + `prop.norm-induces-metric` 范数诱导的距离 + `prop.ell2-hilbert` 平方可和族的可数支撑与完备性 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.weak-star-net` 弱星收敛的判据 → `thm.goldstine` Goldstine 定理

所以 $v\in C$，即对给定的 $\varepsilon>0$ 存在 $x\in B_X$ 使 $\|T(x)-v\|<\varepsilon$，特别 $|f_i(x)-\xi(f_i)|<\varepsilon$ 对一切 $i$。故 $J_X(B_X)$ 在 $B_{X^{**}}$ 中弱*稠密。$\blacksquare$

> 取值坐标组成的有限维空间中，闭凸集的最近点给出严格分离。这里不需要二次对偶球的弱*紧性。
