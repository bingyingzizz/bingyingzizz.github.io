# 连通分量商的泛性质
`imp.td-reflective` · 推出 · strong 边 · 根 `../`

`prop.connected-image-closure` 连通的像与闭包 + `prop.connected-components` 连通分量的极大性与划分 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `def.totally-disconnected` 完全不连通空间 + `def.reflective-subcategory` 反射子范畴 + `def.connected` 连通与连通分量 → `prop.td-reflective` 完全不连通空间是反射子范畴

令 $q:X\to Q$ 为连通分量商，$Q$ 取商拓扑。$q$ 的纤维恰为 $X$ 的各连通分量。

**$Q$ 完全不连通。** 设 $B$ 是 $Q$ 的一个连通分量。由 `prop.connected-image-closure`，$\overline B$ 连通，由极大性 $B$ 闭，所以 $q^{-1}(B)$ 在 $X$ 中闭。

> 续见 proofs/imp.td-reflective.2.md
