# 沿道路检验分离，再在每点取小开集
`imp.path-components-vs-connected` · 推出 · strong 边 · 根 `../`

`prop.path-components` 道路可达关系与分支的极大性 + `prop.connected-components` 连通分量的极大性与划分 + `def.locally-path-connected` 局部道路连通 + `prop.continuous-composition` 连续映射的复合 + `thm.ivt` 介值定理 → `prop.path-components-vs-connected` 道路分支与连通分量

再设空间局部道路连通。每个 $x\in P$ 都有道路连通开邻域，该邻域内的点都能以道路连到 $x$，故邻域包含在 $P$ 中。这说明每个道路连通分支都开。由于其余分支的并就是 $P$ 的补集，$P$ 也闭。若 $C\setminus P$ 非空，它和 $P$ 就把 $C$ 分为两块非空不交的相对开集，矛盾。故 $P=C$。
