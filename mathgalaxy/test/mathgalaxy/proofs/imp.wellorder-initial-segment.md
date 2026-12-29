# 取第一个被移向左侧的元素
`imp.wellorder-initial-segment` · 推出 · strong 边 · 根 `../`

`def.wellorder` 良序集 + `def.order-iso` 序同构 + `def.initial-segment` 良序初始段 → `lem.wellorder-initial-segment` 良序的初始段引理

**真初始段的形式。** 设 $I$ 是真初始段，取 $a$ 为非空集 $L\setminus I$ 的最小元。若 $x\prec a$，由 $a$ 的最小性得 $x\in I$。反之设 $x\in I$。若 $a\preceq x$，则 $a=x$ 或 $a\prec x$，两种情形都推出 $a\in I$，矛盾。由可比性得 $x\prec a$。因此 $I=L_{<a}$。

**不存在序同构。** 若有序同构 $h:L\to L_{<a}$，则 $h(a)\prec a$。由良序性，集合 $\{x\in L:h(x)\prec x\}$ 有最小元 $b$。由 $h(b)\prec b$ 和严格保序性，$h(h(b))\prec h(b)$。于是 $h(b)$ 也属于该集合却比 $b$ 小，矛盾。
