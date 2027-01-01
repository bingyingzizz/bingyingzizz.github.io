# 从连通 Lie 商取出向量因子，再构造相容截面
`imp.lc-structure` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 + `def.locally-compact-space` 局部紧空间 + `lem.zorn` Zorn 引理 + `prop.topological-group-translations` 拓扑群的平移是同胚 → `thm.lc-structure` 局部紧阿贝尔群结构定理

**取出向量商。** 由 `lem.connected-abelian-lie-coordinates`，把 $G/N_0$ 写成向量群 $V$ 与紧环面 $T$ 的直积。令 $q:G\to V$ 为商映射与投影的复合，是开满同态。其核 $K$ 是紧子群 $T$ 的原像。用 $G$ 中紧邻域的内部在 $G/N_0$ 中的像覆盖 $T$，取有限子覆盖。相应有限个紧邻域之并与 $N_0$ 的和是紧集，且包含闭集 $K$，故 $K$ 紧。

> 续见 proofs/imp.lc-structure.3.md
