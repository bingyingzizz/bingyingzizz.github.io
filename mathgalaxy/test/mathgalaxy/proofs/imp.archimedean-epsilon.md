# Archimedes 性质 $\implies$ $1/n < \varepsilon$ 与取整
`imp.archimedean-epsilon` · 推出 · strong 边 · 根 `../`

`prop.rational-embedding` 有理数域到有序域的唯一嵌入 + `prop.order-rules` 序与四则运算 + `prop.abs-properties` 绝对值的运算性质 + `prop.nat-well-order` 自然数的良序性 + `def.bound` 界与确界 → `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整

整数与有理数保序嵌入 $K$。由假设的阿基米德性质，对 $\varepsilon>0$ 取 $n>1/\varepsilon$，则 $n$ 为正整数；正数倒数反序给出 $0<1/n<\varepsilon$。因此零是下界且任意正元素都不是下界，这正是下确界等于零。反之，若存在 $\varepsilon>0$ 使所有正整数 $n$ 都有 $1/n\ge\varepsilon$，则 $\varepsilon$ 是比零大的下界，矛盾。

> 续见 proofs/imp.archimedean-epsilon.2.md
