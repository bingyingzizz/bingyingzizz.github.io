# 检验顶点链环与边的配对方向
`imp.polygon-surface-orientation` · 推出 · strong 边 · 根 `../`

`def.polygon-representation` 多边形表示 + `lem.triangulated-surface-local` 剖分曲面的局部结构 + `def.barycentric-subdivision` 重心重分 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.polygon-surface-orientation` 配边商的局部模型与定向判据

等价关系是对角线、有限个闭边配对的图像及有限个顶点对的并，故闭。闭集的饱和是该关系在第一坐标限于闭集后的第二投影。关系是紧空间，圆盘是 Hausdorff 空间，由 `prop.compact-hausdorff-closed-map`，第二投影是闭映射，所以饱和闭。不同等价类是互不相交的有限集，取不交开邻域后，各自删去其补集的饱和，便得不交的饱和开邻域。商因此 Hausdorff，且由圆盘的紧性和连通性得紧而连通。

> 续见 proofs/imp.polygon-surface-orientation.2.md
