# 从连通 Lie 商取出向量因子，再构造相容截面
`imp.lc-structure` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 + `def.locally-compact-space` 局部紧空间 + `lem.zorn` Zorn 引理 + `prop.topological-group-translations` 拓扑群的平移是同胚 → `thm.lc-structure` 局部紧阿贝尔群结构定理

**逆极限。** 任一交换 Lie 群 $L$（即使不连通）有不含非平凡子群的单位邻域：其单位连通分量 $L^0$ 开，由 `lem.connected-abelian-lie-coordinates` 得开满同态 $e_L:\mathbb R^{\dim L^0}\to L^0$，它是局部微分同胚。取其局部坐标域中的足够小的球，使两倍大的球仍在单射坐标域内。任一非零小向量反复加倍，首次离开小球时仍在坐标域内，故其像生成的子群不能包

> 续见 proofs/imp.lc-structure.4.md
