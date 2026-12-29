# 归结为 Hausdorff 空间的紧子集
`imp.compact-subset-closed` · 推出 · strong 边 · 根 `../`

`prop.metric-ball-basis` 度量开球基与分离性 + `prop.metric-subspace-topology` 限制度量与子空间拓扑 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 → `prop.compact-subset-closed` 紧子集是闭的

由 `prop.metric-ball-basis`，距离 $d$ 诱导的拓扑是 Hausdorff 的。由 `prop.metric-subspace-topology`，$A$ 对子空间度量紧，等同于它在子空间拓扑下紧。于是可应用 `prop.hausdorff-compact-closed`，得 $A$ 在 $X$ 中闭。
