# 检验顶点链环与边的配对方向
`imp.polygon-surface-orientation` · 推出 · strong 边 · 根 `../`

`def.polygon-representation` 多边形表示 + `lem.triangulated-surface-local` 剖分曲面的局部结构 + `def.barycentric-subdivision` 重心重分 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.polygon-surface-orientation` 配边商的局部模型与定向判据

重新参数化边界并径向延拓，可把配对化为线性。边内点处两个半盘拼成圆盘。每个角贡献一条截弧，截弧的端点两两配对，所得有限图每点度二，其连通分支恰对应原顶点等价类，故每个商顶点的链环是一个圆。圆的锥给出圆盘邻域。取有限张坐标卡便有可数基。

> 续见 proofs/imp.polygon-surface-orientation.3.md
