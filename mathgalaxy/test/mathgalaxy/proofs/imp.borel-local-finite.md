# 从有限子覆盖和紧邻域分别推出两个方向
`imp.borel-local-finite` · 推出 · strong 边 · 根 `../`

`def.locally-compact-space` 局部紧空间 + `def.compact` 紧 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.measure-basic` 测度的基本性质 → `prop.borel-local-finite` 局部有限与紧集上有限

Hausdorff 空间中紧集闭，故为 Borel 集。若每点都有有限测度的开邻域，则任给紧集，这些邻域有有限个就能覆盖它。由单调性和次可加性，紧集的测度不超过这有限多个邻域的测度之和，因而有限。反之，由局部紧性每点都在某个紧集的内部；若紧集测度有限，其内部便是所需开邻域。
