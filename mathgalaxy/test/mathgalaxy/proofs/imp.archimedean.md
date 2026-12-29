# 完备性 $\implies$ Archimedes 性质 + $\mathbb{Q}$ 稠密
`imp.archimedean` · 推出 · strong 边 · 根 `../`

`def.ordered-field` 有序域 + `def.bound` 界与确界 + `prop.rational-embedding` 有理数域到有序域的唯一嵌入 + `prop.order-rules` 序与四则运算 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 → `lem.archimedean` Archimedes 性质

设 $K$ 是完备有序域。由整数和有理数的保序嵌入，以下将 $\mathbb N,\mathbb Z,\mathbb Q$ 视为它们在 $K$ 中的像。

**(i)** 若 $\mathbb N$ 有上界，由完备性有 $s=\sup\mathbb N$。$s-1<s$ 不是上界，故存在 $n\in\mathbb N$ 使 $n>s-1$，则 $n+1>s$，但 $n+1\in\mathbb N$，矛盾。

**(ii)** 由 (i) 可应用「阿基米德性质的取整与倒数估计」：若 $x<y$，取正整数 $n$ 使 $1/n<y-x$，并取整数 $m=\lfloor nx\rfloor$，使 $m\le nx<m+1$。令 $q=(m+1)/n\in\mathbb Q$。正数乘除保序给出

$$x<q\le x+1/n<y.$$

故有理数在 $K$ 中稠密。
