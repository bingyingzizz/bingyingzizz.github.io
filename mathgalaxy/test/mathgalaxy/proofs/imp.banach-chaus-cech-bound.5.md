# 先在单条纤维上插入基点，再粘合近似原像
`imp.banach-chaus-cech-bound` · 推出 · strong 边 · 根 `../`

`prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `def.k-bounded-exact` K-有界正合 + `def.cech-complex` Čech 复形 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `thm.tietze-banach` Tietze 延拓（Banach 值） + `prop.normal-partition-unity` 正规性与单位分解 → `lem.banach-chaus-cech-bound` 实 Banach 系数的 Čech 估计

**粘合。** 所有如此得到的邻域构成覆盖，取有限子覆盖 $U_1,\ldots,U_r$ 及对应延拓。它局部有限，由 `prop.normal-partition-unity` 在正规空间 $S$ 上取从属单位分解 $\varphi_i$。置 $g=\sum_i(\varphi_i\circ\pi_{n-1})G_i$。非负权重之和为一，故 $\|g\|\le\|f\|$。各面映射保共同投影，所以
$$f-dg=\sum_i(\varphi_i\circ\pi_n)(f-dG_i).$$
每个非零权重对应的点都在 $\pi_n^{-1}(U_i)$ 中，故右端范

> 续见 proofs/imp.banach-chaus-cech-bound.6.md
