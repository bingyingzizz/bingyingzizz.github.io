# 从连通 Lie 商取出向量因子，再构造相容截面
`imp.lc-structure` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 + `def.locally-compact-space` 局部紧空间 + `lem.zorn` Zorn 引理 + `prop.topological-group-translations` 拓扑群的平移是同胚 → `thm.lc-structure` 局部紧阿贝尔群结构定理

自然的拓扑群同构 $G\cong\varprojlim_N L_N$：Hausdorff 性和子群可任意小给单射；相容陪集在同一紧 $N_0$ 陪集中有有限交性质，故有公共点，得到满射。任意单位邻域都含某个 $U+N$，其中 $U$ 是小开邻域；$U+N$ 是商映射下开集的原像，所以逆映射连续。

> 续见 proofs/imp.lc-structure.7.md
