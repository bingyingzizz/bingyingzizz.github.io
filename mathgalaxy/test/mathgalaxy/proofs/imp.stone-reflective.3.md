# 证明连通分量商仍是紧 Hausdorff 空间，再限制反射
`imp.stone-reflective` · 推出 · strong 边 · 根 `../`

`prop.td-reflective` 完全不连通空间是反射子范畴 + `prop.component-clopen` 连通分量是闭开邻域之交 + `def.stone-space` Stone 空间 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.quotient-continuity` 商拓扑的开集与映射判据 → `prop.stone-reflective` Stone 空间是紧 Hausdorff 空间的反射子范畴

**泛性质随之限制。** 设 $T$ 是 Stone 空间。$T$ 完全不连通，由 `prop.td-reflective`，每个连续映射 $S\to T$ 都唯一经 $q$ 分解为连续映射 $\pi_0(S)\to T$。上两步已证 $\pi_0(S)$ 是 Stone 空间，而 Stone 空间范畴是 $\mathbf{CHaus}$ 的满子范畴，所以分解中的态射 $\pi_0(S)\to T$ 是 Stone 空间范畴的态射；原映射 $S\to T$ 及商映射 $q$ 是 $\mathbf{CHaus}$ 中的态射。因此 $\pi_0$ 限制后给出含入函子的左伴随。
