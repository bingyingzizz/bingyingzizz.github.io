# 从对偶生成树得到配对词，再归约到平方块与交换子块
`imp.combinatorial-classification-surfaces` · 推出 · strong 边 · 根 `../`

`lem.triangulated-surface-local` 剖分曲面的局部结构 + `def.polygon-representation` 多边形表示 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 → `lem.combinatorial-classification-surfaces` 曲面的组合分类引理

沿圆盘中连接两个不同边界顶点的内弧切开，切口成为一对反向配边。两片若各含原来同一对边中的一条，可先沿这对边粘成新圆盘，再保留切口的配对。两种顺序都从两片的不交并按同一组识别取商，故商拓扑相同。这里允许二边形，切口即使连接相邻顶点也可从盘内通过。

**反向对。** 在 $aP Q\bar a R S$ 中，可独立循环移动 $a,\bar a$ 之间的两个词 $P Q$ 与 $R S$。具体地，切成边界为 $Q\bar a R d$ 与 $S a P\bar d$ 的两盘，再沿 $a$ 粘合。删去粘合边后，两段余边依次是 $R d Q$ 与 $P\bar d S$。循环读得

> 续见 proofs/imp.combinatorial-classification-surfaces.4.md
