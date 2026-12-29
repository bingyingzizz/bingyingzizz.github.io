# 检验顶点链环与边的配对方向
`imp.polygon-surface-orientation` · 推出 · strong 边 · 根 `../`

`def.polygon-representation` 多边形表示 + `lem.triangulated-surface-local` 剖分曲面的局部结构 + `def.barycentric-subdivision` 重心重分 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.polygon-surface-orientation` 配边商的局部模型与定向判据

在每条原边插入中点，从盘心向所有分点和原顶点连线。每个小三角形在商中仍有三个不同顶点，闭面嵌入。再按面、棱、顶点的包含链重心细分，各链由重心集合唯一确定，给出真正的有限三角剖分。由剖分曲面的定向判据，盘内相邻三角面须相容，因此整个盘只有两种相反定向。它们在识别边上都要求两侧诱导方向相反，且这正足以给出全体三角面的一致定向。
