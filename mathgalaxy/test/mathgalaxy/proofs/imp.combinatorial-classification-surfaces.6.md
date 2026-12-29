# 从对偶生成树得到配对词，再归约到平方块与交换子块
`imp.combinatorial-classification-surfaces` · 推出 · strong 边 · 根 `../`

`lem.triangulated-surface-local` 剖分曲面的局部结构 + `def.polygon-representation` 多边形表示 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 → `lem.combinatorial-classification-surfaces` 曲面的组合分类引理

**三、提出平方块。** 在尚未处理的词中，若有同向对，就把它写成 $X a Y a Z$，用上式提出 $aa$。已处理的平方块可放在 $X$ 的最前面，因此它们保持不变。每次未处理的词长减少二。由于翻转 $Y$ 可能改变其他配对的方向，每一步都重新检查余词。终止时得到一串平方块，其后余词为空或每对都反向。若最初有同向对，此时至少有一个平方块。

> 续见 proofs/imp.combinatorial-classification-surfaces.7.md
