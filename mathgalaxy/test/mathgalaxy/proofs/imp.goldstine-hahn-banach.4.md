# 弱*邻域归结为有限维：有限维的凸集分离
`imp.goldstine-hahn-banach` · 推出 · strong 边 · 根 `../`

`thm.projection-convex` 凸闭集的最近点 + `def.dual-banach` 连续对偶空间 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 + `prop.norm-induces-metric` 范数诱导的距离 + `prop.ell2-hilbert` 平方可和族的可数支撑与完备性 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.weak-star-net` 弱星收敛的判据 → `thm.goldstine` Goldstine 定理

若 $v\notin C$，取 $C$ 中距 $v$ 最近的点 $p$（`thm.projection-convex`），令 $c=v-p\ne0$。最近点性质给出 $\operatorname{Re}\langle w-p,c\rangle\le0$（$w\in C$），于是
$$\sup_{w\in C}\operatorname{Re}\langle w,c\rangle\le\operatorname{Re}\langle p,c\rangle<\operatorname{Re}\langle v,c\rangle,$$
其中最后一步因为 $\operatorname{Re}\langle v-p,c\rangle=\|c\|^2>0$。记 $\langle w,c\rangle=\sum_iw_i\bar c_i$

> 续见 proofs/imp.goldstine-hahn-banach.5.md
