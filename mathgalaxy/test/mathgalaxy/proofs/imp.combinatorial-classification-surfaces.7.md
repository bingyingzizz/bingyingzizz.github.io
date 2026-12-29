# 从对偶生成树得到配对词，再归约到平方块与交换子块
`imp.combinatorial-classification-surfaces` · 推出 · strong 边 · 根 `../`

`lem.triangulated-surface-local` 剖分曲面的局部结构 + `def.polygon-representation` 多边形表示 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 → `lem.combinatorial-classification-surfaces` 曲面的组合分类引理

**四、提出交换子块。** 记已处理的前缀为 $W$，余词按线性顺序读。先消去余词内部连续的逆元对，唯有全词只剩这一对时按球面情形结束。若余词仍非空，选两次出现间距最短的一对。中间至少有一个字母，其另一次出现不在中间，否则与最短性矛盾。两对必交错，按第一次出现的先后命名并选择箭头，得
$$W P a Q b R\bar a S\bar b T.$$

先对 $a$ 用反向对规则，将 $\bar a$ 后直至 $a$ 前的 $S\bar b T W P$ 轮换成 $P S\bar b T W$。全词成为
$$W a Q b R\bar a P S\bar b T.$$

> 续见 proofs/imp.combinatorial-classification-surfaces.8.md
