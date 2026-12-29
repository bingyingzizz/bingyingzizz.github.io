# 先在单条纤维上插入基点，再粘合近似原像
`imp.banach-chaus-cech-bound` · 推出 · strong 边 · 根 `../`

`prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `def.k-bounded-exact` K-有界正合 + `def.cech-complex` Čech 复形 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `thm.tietze-banach` Tietze 延拓（Banach 值） + `prop.normal-partition-unity` 正规性与单位分解 → `lem.banach-chaus-cech-bound` 实 Banach 系数的 Čech 估计

**从纤维到邻域。** 由 `prop.chaus-limits`，纤维积是有限乘积中由坐标像相等规定的闭子空间，故仍紧 Hausdorff，由 `prop.compact-hausdorff-normal` 知它正规，由 `prop.compact-basic-operations` 知闭纤维紧。由 `thm.tietze-banach` 作范数受控延拓 $G_x$，其范数至多为 $\|f\|$。令 $B_x=\{z:\|(f-dG_x)(z)\|\ge\|df\|+\varepsilon\}$。此集闭，由 `prop.compact-hausdorff-closed-map`，它在 $\pi_n$ 下的像在 $S$

> 续见 proofs/imp.banach-chaus-cech-bound.4.md
