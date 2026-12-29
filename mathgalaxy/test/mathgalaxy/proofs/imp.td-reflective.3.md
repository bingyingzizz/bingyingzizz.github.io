# 连通分量商的泛性质
`imp.td-reflective` · 推出 · strong 边 · 根 `../`

`prop.connected-image-closure` 连通的像与闭包 + `prop.connected-components` 连通分量的极大性与划分 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `def.totally-disconnected` 完全不连通空间 + `def.reflective-subcategory` 反射子范畴 + `def.connected` 连通与连通分量 → `prop.td-reflective` 完全不连通空间是反射子范畴

**泛性质。** 设 $f:X\to Y$ 连续，$Y$ 完全不连通。$f$ 把每个连通分量映成 $Y$ 的连通子集，即单点，所以存在唯一的函数 $g:Q\to Y$ 使 $gq=f$。由 `prop.quotient-continuity`，$g$ 连续。这就是反射的泛性质。

**同构判据。** 若 $X$ 完全不连通，则 $q$ 是双射的商映射，即同胚。反过来，若 $q$ 是同胚，则 $X$ 与完全不连通的 $Q$ 同胚，故也完全不连通。
