# Archimedes 性质 $\implies$ $1/n < \varepsilon$ 与取整
`imp.archimedean-epsilon` · 推出 · strong 边 · 根 `../`

`prop.rational-embedding` 有理数域到有序域的唯一嵌入 + `prop.order-rules` 序与四则运算 + `prop.abs-properties` 绝对值的运算性质 + `prop.nat-well-order` 自然数的良序性 + `def.bound` 界与确界 → `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整

**取整存在性。** 取 $N\in\mathbb N$ 使 $N>|x|$，则 $-N<x<N$。令 $S=\{m\in\mathbb Z:m\le x\}$。因 $-N\in S$ 且 $N$ 是上界，$\{N-m:m\in S\}$ 是非空自然数集。由自然数的良序性，它有最小元 $N-n$；相应的 $n$ 是 $S$ 最大元，故 $n\le x$ 且 $n+1\notin S$，即 $x<n+1$。

**唯一性。** 若 $n\le x<n+1$ 且 $m\le x<m+1$，则 $n<m$ 会导致 $m\ge n+1>x$，矛盾；$m<n$ 同理。故 $m=n$。
