# 从连通 Lie 商取出向量因子，再构造相容截面
`imp.lc-structure` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 + `def.locally-compact-space` 局部紧空间 + `lem.zorn` Zorn 引理 + `prop.topological-group-translations` 拓扑群的平移是同胚 → `thm.lc-structure` 局部紧阿贝尔群结构定理

值）。于是 $e_{L_N}\circ s_N$ 是相容的连续群截面（其值在 $L_N^0\subseteq L_N$）。取极限得 $s:V\to G$，且 $qs=1_V$。所求同构为 $(v,k)\mapsto s(v)+k$，连续逆为 $x\mapsto(q(x),x-s(q(x)))$。

> 续见 proofs/imp.lc-structure.11.md
