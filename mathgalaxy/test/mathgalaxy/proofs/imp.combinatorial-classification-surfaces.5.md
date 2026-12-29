# 从对偶生成树得到配对词，再归约到平方块与交换子块
`imp.combinatorial-classification-surfaces` · 推出 · strong 边 · 根 `../`

`lem.triangulated-surface-local` 剖分曲面的局部结构 + `def.polygon-representation` 多边形表示 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 → `lem.combinatorial-classification-surfaces` 曲面的组合分类引理

**相邻逆元。** 若 $a\bar a$ 外还有别的边，可消去这对边。将盘表示成闭上半单位圆盘，令这两边依次走过直径的两半，公共顶点在零点，配对为 $t\sim-t$。映射 $z\mapsto z^2$ 恰作此识别，并将商同胚地送到闭单位圆盘（紧到 Hausdorff 的连续双射），其余边仍按原顺序配对。若全词只有 $a\bar a$，则沿两顶点间的一条内弧切开，所得两盘沿整个边界相互识别。边界配对同胚可径向延拓，所以这等于把两半球沿赤道粘合，得到球面。

> 续见 proofs/imp.combinatorial-classification-surfaces.6.md
