# 以开集的闭包分离点
`imp.stonean-basic` · 推出 · strong 边 · 根 `../`

`def.extremally-disconnected` 极不连通空间 + `def.stonean-space` Stonean 空间 + `def.stone-space` Stone 空间 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `def.totally-disconnected` 完全不连通空间 + `def.hausdorff` Hausdorff 空间 + `def.connected` 连通与连通分量 + `def.clopen` 闭开集 → `prop.stonean-basic` 极不连通的基本性质

**(a)** 由闭包的邻域判据（`prop.closed-closure-laws`），$V$ 开且不交 $U$，故 $V$ 不交 $\overline U$。而 $\overline U$ 仍开，对开集 $\overline U$ 与集合 $V$ 再用一次同一判据，它不交 $\overline V$。

**(b)** 对不同点 $x,y$，取不交开邻域 $U\ni x$、$V\ni y$。由同一判据，$y\notin\overline U$，所以闭开集 $\overline U$ 含 $x$ 而不含 $y$。同时含这两点的子集都被 $\overline U$ 和它的补集分离，因而不连通。于是连通分量均为单点。

> 续见 proofs/imp.stonean-basic.2.md
