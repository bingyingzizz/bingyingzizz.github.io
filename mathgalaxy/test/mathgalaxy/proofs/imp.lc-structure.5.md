# 从连通 Lie 商取出向量因子，再构造相容截面
`imp.lc-structure` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 + `def.locally-compact-space` 局部紧空间 + `lem.zorn` Zorn 引理 + `prop.topological-group-translations` 拓扑群的平移是同胚 → `thm.lc-structure` 局部紧阿贝尔群结构定理

考虑 Gleason–Yamabe 定理给出的所有满足 $N\subseteq N_0$ 的紧正规子群。这样的 $N$ 可任意小：给定 $H$ 的单位邻域，同时将 $N$ 限制在 $H/N_0$ 中不含非平凡子群的单位邻域的原像内，则其在该商中的像是平凡子群。同理可同时限制在任意有限多个已选 $N$ 中，故这些子群按反包含构成有向系。对每个 $N$，$L_N=G/N$ 是 Lie 群 $H/N$ 的开子群，可能不连通。存在

> 续见 proofs/imp.lc-structure.6.md
