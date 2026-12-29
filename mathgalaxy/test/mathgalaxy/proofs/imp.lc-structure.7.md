# 从连通 Lie 商取出向量因子，再构造相容截面
`imp.lc-structure` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 + `def.locally-compact-space` 局部紧空间 + `lem.zorn` Zorn 引理 + `prop.topological-group-translations` 拓扑群的平移是同胚 → `thm.lc-structure` 局部紧阿贝尔群结构定理

这是实数域上线性方程组，每个有限子系都有解：在共同细化上取右逆再向下投影。故全体有解：在未知量对应的自由向量空间中把每行系数向量映到右端常数，有限相容性保证在行张成空间上良定义，用 Zorn 引理延拓线性泛函到全空间（每次可任意指定一个新独立向量的值）。于是 $e_{G/N}\circ s_N$ 是相容的连续群截面，因为各群交换。取极限得 

> 续见 proofs/imp.lc-structure.8.md
