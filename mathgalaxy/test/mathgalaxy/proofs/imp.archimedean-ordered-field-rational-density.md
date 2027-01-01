# 先用倒数估计选择分母，再用取整找分子
`imp.archimedean-ordered-field-rational-density` · 推出 · strong 边 · 根 `../`

`def.ordered-field` 有序域 + `prop.rational-embedding` 有理数域到有序域的唯一嵌入 + `prop.order-rules` 序与四则运算 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 → `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密

设 $K$ 是具有阿基米德性质的有序域，由 `prop.rational-embedding`，将自然数、整数和有理数视为其在 $K$ 中的保序嵌入像。由 `cor.archimedean-epsilon`，若 $x<y$，取正整数 $n$ 使 $1/n<y-x$，并取整数 $m=\lfloor nx\rfloor$，使 $m\le nx<m+1$。令 $q=(m+1)/n\in\mathbb Q$。正数乘除保序给出


> 续见 proofs/imp.archimedean-ordered-field-rational-density.2.md
