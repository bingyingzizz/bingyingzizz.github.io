# 对自然数归纳，用对换固定末元素
`imp.finite-set-laws` · 推出 · strong 边 · 根 `../`

`def.finite-set` 有限集与无限集 + `thm.induction` 归纳原理与递推定义 + `thm.nat-arith-laws` 自然数的运算律 + `prop.nat-well-order` 自然数的良序性 → `prop.finite-set-laws` 有限集的基本性质

**自然数集无限。** 映射 $k\mapsto k+1$ 从不取 $0$。由 `thm.nat-arith-laws` 的消去律它是单射，由归纳法每个非零自然数都是某个 $k+1$。因此 $\mathbb N$ 与真子集 $\mathbb N\setminus\{0\}$ 等势。由第 2 条，$\mathbb N$ 不是有限集。∎
