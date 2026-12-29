# 连通分量商的泛性质
`imp.td-reflective` · 推出 · strong 边 · 根 `../`

`prop.connected-image-closure` 连通的像与闭包 + `prop.connected-components` 连通分量的极大性与划分 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `def.totally-disconnected` 完全不连通空间 + `def.reflective-subcategory` 反射子范畴 + `def.connected` 连通与连通分量 → `prop.td-reflective` 完全不连通空间是反射子范畴

先证 $q^{-1}(B)$ 连通。假设它是两块不交、非空的相对闭集 $M,N$ 之并，则 $M,N$ 在 $X$ 中闭。每条纤维连通，只能整条落在 $M$ 或 $N$ 中，所以 $M=q^{-1}(q(M))$、$N=q^{-1}(q(N))$。由商拓扑的定义，$q(M),q(N)$ 在 $Q$ 中闭。它们不交、非空且并为 $B$，与 $B$ 连通矛盾。这里取了闭的 $B$，因为商映射限制到任意子集上未必仍是商映射。

于是 $q^{-1}(B)$ 含于 $X$ 的一个连通分量，也就是一条纤维，故 $B$ 只有一点。

> 续见 proofs/imp.td-reflective.3.md
