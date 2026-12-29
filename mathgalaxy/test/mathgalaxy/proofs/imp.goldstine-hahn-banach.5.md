# 弱*邻域归结为有限维：有限维的凸集分离
`imp.goldstine-hahn-banach` · 推出 · strong 边 · 根 `../`

`thm.projection-convex` 凸闭集的最近点 + `def.dual-banach` 连续对偶空间 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 + `prop.norm-induces-metric` 范数诱导的距离 + `prop.ell2-hilbert` 平方可和族的可数支撑与完备性 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.weak-star-net` 弱星收敛的判据 → `thm.goldstine` Goldstine 定理

，令 $f=\sum_i\bar c_if_i\in X^*$。则 $\sup_{x\in B_X}\operatorname{Re}f(x)\le\sup_C\operatorname{Re}\langle w,c\rangle<\operatorname{Re}\langle v,c\rangle=\operatorname{Re}\xi(f)$。左边等于 $\|f\|$（$B_X$ 对数乘平衡），故 $\operatorname{Re}\xi(f)>\|f\|$，与算子范数估计 $|\xi(f)|\le\|\xi\|\,\|f\|\le\|f\|$ 矛盾。

> 续见 proofs/imp.goldstine-hahn-banach.6.md
