# 从有限网抽取子列，反向构造分离序列
`imp.totally-bounded-subsequence` · 推出 · strong 边 · 根 `../`

`def.complete` 完备 + `def.totally-bounded` 全有界 + `ax.choice` 选择公理 → `prop.totally-bounded-subsequence` 全有界的 Cauchy 子列判据

**第一步，全有界给出 Cauchy 子列。** 任取序列 $(x_n)$，从全体正整数 $I_0$ 开始。已知 $I_{k-1}$ 无限，取半径 $1/(2k)$ 的有限球覆盖。其中一个球含有无穷多个来自 $I_{k-1}$ 的项。任取其中一项的下标；同球内任意两点的距离由三角不等式严格小于直径上界 $1/k$，因此有 $p\in I_{k-1}$ 使

$$I_k=\{n\in I_{k-1}:d(x_n,x_p)<1/k\}$$

> 续见 proofs/imp.totally-bounded-subsequence.2.md
