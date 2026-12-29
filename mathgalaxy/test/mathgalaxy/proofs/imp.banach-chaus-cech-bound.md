# 先在单条纤维上插入基点，再粘合近似原像
`imp.banach-chaus-cech-bound` · 推出 · strong 边 · 根 `../`

`prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `def.k-bounded-exact` K-有界正合 + `def.cech-complex` Čech 复形 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `thm.tietze-banach` Tietze 延拓（Banach 值） + `prop.normal-partition-unity` 正规性与单位分解 → `lem.banach-chaus-cech-bound` 实 Banach 系数的 Čech 估计

按 `def.cech-complex`，$d^n$ 是 $n+2$ 个拉回的交错和，故算子范数至多为 $n+2$。增广处由 $p$ 满得 $\|p^*u\|=\|u\|$，这正是 $-1$ 次所需的估计。空空间情形各项都为零。以下设 $n\ge0$，记共同投影为 $\pi_m:S_m\to S$，包括 $\pi_{-1}=1_S$。

> 续见 proofs/imp.banach-chaus-cech-bound.2.md
