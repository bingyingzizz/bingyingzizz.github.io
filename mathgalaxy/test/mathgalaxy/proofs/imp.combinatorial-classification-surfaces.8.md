# 从对偶生成树得到配对词，再归约到平方块与交换子块
`imp.combinatorial-classification-surfaces` · 推出 · strong 边 · 根 `../`

`lem.triangulated-surface-local` 剖分曲面的局部结构 + `def.polygon-representation` 多边形表示 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 → `lem.combinatorial-classification-surfaces` 曲面的组合分类引理

再对 $b$ 将两个间隔词 $R\bar a P S$、$T W a Q$ 分别轮换成 $P S R\bar a$、$a Q T W$。从 $W$ 开始读为 $W b P S R\bar a\bar b a Q T$。把旧 $b,\bar a$ 分别记成新 $a,b$，得到
$$W a L b\bar a\bar b M,\qquad L=P S R,\quad M=Q T.$$

最后对这个 $b$ 保持间隔词 $\bar a$ 不动，将另一间隔词 $M W a L$ 轮换成 $a L M W$。得 $W b\bar a\bar b a L M$，同样改名后即
$$W a b\bar a\bar b L M.$$

这样提出一个交换子块，前缀不变，其余字母的符号未改，余词仍全为反向对。每轮消去两字或提出四字，故有限步后只剩平方块和交换子块，或已在二边形处得到球面。

> 续见 proofs/imp.combinatorial-classification-surfaces.9.md
