# 从对偶生成树得到配对词，再归约到平方块与交换子块
`imp.combinatorial-classification-surfaces` · 推出 · strong 边 · 根 `../`

`lem.triangulated-surface-local` 剖分曲面的局部结构 + `def.polygon-representation` 多边形表示 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 → `lem.combinatorial-classification-surfaces` 曲面的组合分类引理

由 `prop.polygon-surface-orientation`，原曲面可定向恰好要求余下各对边在圆盘边界走向下反向识别。

**二、剪粘规则。** 按边界走向读循环词，每个字母出现两次，指数记录相对选定箭头的方向。$\bar a=a^{-1}$，$\bar P$ 表示将词 $P$ 倒序并逐字取逆。可以同时改变同一字母两次出现的符号。下文大写字母均表示可空的词（面数等计数符号除外），$\sim$ 表示剪粘等价。

> 续见 proofs/imp.combinatorial-classification-surfaces.3.md
