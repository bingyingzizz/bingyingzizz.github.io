# 弱*邻域归结为有限维：有限维的凸集分离
`imp.goldstine-hahn-banach` · 推出 · strong 边 · 根 `../`

`thm.projection-convex` 凸闭集的最近点 + `def.dual-banach` 连续对偶空间 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 + `prop.norm-induces-metric` 范数诱导的距离 + `prop.ell2-hilbert` 平方可和族的可数支撑与完备性 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.weak-star-net` 弱星收敛的判据 → `thm.goldstine` Goldstine 定理

令 $T:X\to\mathbb{K}^n$，$T(x)=(f_1(x),\ldots,f_n(x))$，$v=(\xi(f_1),\ldots,\xi(f_n))$，$C=\overline{T(B_X)}$。$C$ 是 $\mathbb{K}^n$（Hilbert 空间）中的闭凸集。事实上，有限坐标空间就是有限指标集上的 $\ell^2$。由 `prop.norm-induces-metric`，$B_X$ 凸，故线性像凸且含零。闭包中两点可同时用像中的点任意逼近，固定权重的凸组合误差不超过两点误差的最大值，

> 续见 proofs/imp.goldstine-hahn-banach.3.md
