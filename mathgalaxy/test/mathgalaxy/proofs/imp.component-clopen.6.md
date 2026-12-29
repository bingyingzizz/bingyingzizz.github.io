# 用正规性分开交集的两块，再由紧性取有限交
`imp.component-clopen` · 推出 · strong 边 · 根 `../`

`prop.connected-components` 连通分量的极大性与划分 + `def.connected` 连通与连通分量 + `def.clopen` 闭开集 + `def.chaus` 紧 Hausdorff 空间范畴 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `prop.compact-basic-operations` 紧性的基本操作 → `prop.component-clopen` 连通分量是闭开邻域之交

于是 $H \cap U$ 开，又因 $U,V$ 不交，$H \cap U=H\setminus V$ 闭。所以 $H\cap U$ 是包含 $x$ 的闭开集，由 $C$ 的定义 $C \subseteq H \cap U \subseteq U$，从而 $C \cap V = \emptyset$，与 $\emptyset\ne G \subseteq C \cap V$ 矛盾。

> 续见 proofs/imp.component-clopen.7.md
