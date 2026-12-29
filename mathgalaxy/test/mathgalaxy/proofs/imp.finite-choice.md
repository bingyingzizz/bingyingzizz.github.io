# 对指标个数做归纳
`imp.finite-choice` · 推出 · strong 边 · 根 `../`

`def.choicefn` 选择函数 + `def.finite-set` 有限集与无限集 + `thm.induction` 归纳原理与递推定义 + `thm.binunion` 二元并存在 + `def.pair` 有序对 → `prop.finite-choice` 有限选择无需选择公理

由 `def.finite-set`，$I$ 恰有某个自然数 $n$ 个元素。对 $n$ 归纳，证明结论对每个恰有 $n$ 个元素的指标集和其上的每个非空集合族都成立。

$n=0$ 时 $I$ 为空，取空函数。设结论对 $n$ 成立，并设有双射 $h:n+1\to I$。令 $j=h(n)$，则 $h$ 在 $n$ 上的限制是到 $I\setminus\{j\}$ 的双射，由归纳假设，这些剩余指标上有选择函数 $g$。因 $A_j$ 非空，存在 $a\in A_j$。于是 $g\cup\{(j,a)\}$ 是所求函数，因为 $j$ 不在 $g$ 的定义域中。

归纳步骤只从一个非空集合中取一个元素，没有同时作无穷多个选择。∎
