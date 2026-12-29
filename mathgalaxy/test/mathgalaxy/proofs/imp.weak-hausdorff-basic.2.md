# 以闭满射的纤维分离像中的点
`imp.weak-hausdorff-basic` · 推出 · strong 边 · 根 `../`

`def.weak-hausdorff` 弱 Hausdorff 空间 + `def.k-topology` k-开、k-闭与 k-拓扑 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.weak-hausdorff-basic` 弱 Hausdorff 的基本性质

给定紧 Hausdorff 空间 $S$ 和连续映射 $f:S\to X$，记 $K=f(S)$。由 `prop.compact-basic-operations`，$K$ 紧，且 $S$ 的闭子集紧 Hausdorff，故其像在 $X$ 中闭，从而在 $K$ 中闭。取 $K$ 中不同两点，原像是 $S$ 中不交的闭集。由 $S$ 的正规性，取分别包含两条纤维的不交开集 $U,V$。则 $K\setminus f(S\setminus U)$ 与 $K\setminus f(S\setminus V)$ 是所求开邻域。若有公共点，它的非空纤维会同时包含在 $U,V$ 中，矛盾。因此 $K$ 是 Hausdorff 空间。

> 续见 proofs/imp.weak-hausdorff-basic.3.md
