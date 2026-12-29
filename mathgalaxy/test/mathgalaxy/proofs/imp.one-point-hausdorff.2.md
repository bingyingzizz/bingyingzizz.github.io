# 考察无穷远点的邻域及其补集
`imp.one-point-hausdorff` · 推出 · strong 边 · 根 `../`

`def.one-point-compactification` 一点紧化 + `def.locally-compact-space` 局部紧空间 + `def.hausdorff` Hausdorff 空间 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compact-basic-operations` 紧性的基本操作 → `prop.one-point-hausdorff` 一点紧化的分离性

**紧性。** 从开覆盖中选出一个包含 $\infty$ 的成员。它的补集紧，可由有限多个成员覆盖。再添回选出的成员即可。

**必要性。** 若 $X^\ast$ 是 Hausdorff 空间，其子空间 $X$ 也是。对每个 $x\in X$，取分别包含 $x$ 和 $\infty$ 的不交开集。后者的补集是包含前者的紧集，故为 $x$ 的紧邻域。

**充分性。** 设 $X$ 局部紧且 Hausdorff。原空间中不同两点可由原有开集分离。对 $x\in X$ 取紧邻域 $K$。由 `prop.hausdorff-compact-closed`，$K$ 闭。现在 $K$ 的内部和 $X^\ast\setminus K$ 就是分别包含 $x$ 和 $\infty$ 的不交开集。
