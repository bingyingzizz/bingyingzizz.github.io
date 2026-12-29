# 从连通 Lie 商取出向量因子，再构造相容截面
`imp.lc-structure` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 + `def.locally-compact-space` 局部紧空间 + `lem.zorn` Zorn 引理 + `prop.topological-group-translations` 拓扑群的平移是同胚 → `thm.lc-structure` 局部紧阿贝尔群结构定理

由 Gleason–Yamabe 定理（Zamora，定理 2.18），存在开子群 $G\subseteq M$，使它的每个单位元邻域内都含紧正规子群 $N$，且 $G/N$ 是连通 Lie 群。由 `lem.connected-abelian-lie-coordinates`，对每个这样的商群 $L$ 都有作为局部微分同胚的开满同态 $e_L:\mathbb R^{\dim L}\to L$。

> 续见 proofs/imp.lc-structure.2.md
