# 用正规性分开交集的两块，再由紧性取有限交
`imp.component-clopen` · 推出 · strong 边 · 根 `../`

`prop.connected-components` 连通分量的极大性与划分 + `def.connected` 连通与连通分量 + `def.clopen` 闭开集 + `def.chaus` 紧 Hausdorff 空间范畴 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `prop.compact-basic-operations` 紧性的基本操作 → `prop.component-clopen` 连通分量是闭开邻域之交

**$C(x) \subseteq C$。** 对每个含 $x$ 的闭开集 $K$，连通集 $C(x)$ 不能同时与 $K$ 和它的补集相交，否则两者在 $C(x)$ 上的限制构成分离。既然 $x \in K$，就有 $C(x) \subseteq K$。对一切这样的 $K$ 取交即得。

> 续见 proofs/imp.component-clopen.3.md
