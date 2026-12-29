# 从对偶生成树得到配对词，再归约到平方块与交换子块
`imp.combinatorial-classification-surfaces` · 推出 · strong 边 · 根 `../`

`lem.triangulated-surface-local` 剖分曲面的局部结构 + `def.polygon-representation` 多边形表示 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 → `lem.combinatorial-classification-surfaces` 曲面的组合分类引理

**一、从剖分到配对圆盘。** 由 `lem.triangulated-surface-local`，每棱恰邻两面，对偶图连通。沿对偶图的一棵生成树，从根面起每次只粘下一张三角形与父面之间的一条棱，其他识别暂缓。两个闭圆盘沿各自一段真闭边界弧粘合仍是圆盘，因为可把它们分别映到上下半圆盘，使两段弧按指定参数落在同一直径上。这样的边界同胚可在圆盘坐标中径向延拓。因此拼完得到一个圆盘，余下 $E-F+1$ 对边，其中 $E,F$ 分别是原棱数与面数。按余下配对取商即恢复曲面，顶点处的角也因链环连通而按原顶点全部识别。

> 续见 proofs/imp.combinatorial-classification-surfaces.2.md
