# 抽取相邻距离可求和的子列，用单调收敛与控制收敛求极限
`imp.lp-banach` · 推出 · strong 边 · 根 `../`

`thm.minkowski` Minkowski 不等式 + `prop.lp-p-triangle` 小指数 Lᵖ 的 p 次三角不等式 + `prop.measurable-closure` 可测函数的封闭性 + `thm.mct` 单调收敛定理 + `thm.dct` 控制收敛定理 + `prop.finite-integral-consequences` 积分有限则几乎处处有限 → `thm.lp-banach` L^p 的完备性

满足上一步的可求和条件，其部分和就是所取子列。因此子列依 $d$ 收敛，由三角不等式和 Cauchy 性，全列收敛到同一极限。
