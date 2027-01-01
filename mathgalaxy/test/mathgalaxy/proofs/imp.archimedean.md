# 完备性 $\implies$ Archimedes 性质 + $\mathbb{Q}$ 稠密
`imp.archimedean` · 推出 · strong 边 · 根 `../`

`def.ordered-field` 有序域 + `def.bound` 界与确界 + `prop.rational-embedding` 有理数域到有序域的唯一嵌入 + `prop.order-rules` 序与四则运算 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `lem.archimedean` Archimedes 性质

设 $K$ 是完备有序域。由整数和有理数的保序嵌入，以下将 $\mathbb N,\mathbb Z,\mathbb Q$ 视为它们在 $K$ 中的像。

**(i)** 若 $\mathbb N$ 有上界，由完备性有 $s=\sup\mathbb N$。$s-1<s$ 不是上界，故存在 $n\in\mathbb N$ 使 $n>s-1$，则 $n+1>s$，但 $n+1\in\mathbb N$，矛盾。

**(ii)** 由 (i) 知 $K$ 具有阿基米德性质，应用 `prop.archimedean-ordered-field-rational-density`，即得有理数在 $K$ 中稠密。
