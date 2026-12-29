# 从二次对偶中分离有限维子空间，再同时逼近有限个坐标
`imp.james-attainment-reflexive` · 推出 · strong 边 · 根 `../`

`thm.hahn-banach` Hahn–Banach 定理 + `thm.goldstine` Goldstine 定理 + `prop.bidouble-isometry` 到二次对偶的自然映射保范 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.vsbasis` 基扩充定理 + `prop.dual-basis-expansion` 对偶基展开与对偶空间的维数 + `def.dependent-choice` 依赖选择原理 + `def.weak-star-topology` 弱*拓扑 + `def.reflexive-space` 自反空间 + `def.dual-banach` 连续对偶空间 → `lem.james-separation` 非自反空间中的三角分离列

些坐标的线性组合，即若干 $Jx_j$ 的线性组合，故属于 $JX$。当 $n=1$ 时，$Y=X^*$，此时 $\xi-L=0$。于是 $\|\xi|_Y\|=\|L\|\ge d(\xi,JX)>2c$。取 $f_n\in Y\cap B_{X^*}$，调整相位使 $\operatorname{Re}\xi(f_n)>2c$。由 `thm.goldstine`，在 `def.weak-star-topology` 下用 $J(B_X)$ 中的元素逼近 $\xi$。具体地，在 $f_1,\ldots,f_n$ 这些坐标上同时要求 $|f_j(x_n)-\xi(f_j)|<c$

> 续见 proofs/imp.james-attainment-reflexive.4.md
