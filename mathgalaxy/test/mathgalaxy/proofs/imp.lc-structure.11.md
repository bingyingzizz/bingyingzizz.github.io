# 从连通 Lie 商取出向量因子，再构造相容截面
`imp.lc-structure` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 + `def.locally-compact-space` 局部紧空间 + `lem.zorn` Zorn 引理 + `prop.topological-group-translations` 拓扑群的平移是同胚 → `thm.lc-structure` 局部紧阿贝尔群结构定理

开子群 $G$ 的补集是开陪集的并，故它也闭。商 $D=M/G$ 离散，包含给出子空间拓扑，商映射开，故由 `prop.abhaus-strict-exact` 得到严格短正合列。反之，严格单射把首项同胚到商映射的核，而离散群中零点开，故此核开。

> 外部输入为 Gleason–Yamabe 定理的开子群形式及 Lie 群的基本性质。
