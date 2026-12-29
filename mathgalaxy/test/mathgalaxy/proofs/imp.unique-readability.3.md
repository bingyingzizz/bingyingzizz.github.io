# 比较同一起点的两个表达式，再按长度递归
`imp.unique-readability` · 推出 · strong 边 · 根 `../`

`thm.induction` 归纳原理与递推定义 + `def.first-order-language` 一阶语言 + `def.formula` 公式 → `lem.unique-readability` 唯一可读性

**公式的前段。** 同样证明，若公式 $\chi$ 是公式 $\chi'$ 的前段，允许两者相等，则 $\chi=\chi'$。对 $\chi'$ 的长度归纳。首符号为变元、常元或函数符号时，公式是等式。首符号为关系符号、$\neg$、左括号或 $\forall$ 时，公式分别是关系原子公式、否定、合取或全称公式。故两者属于同一情形。

> 续见 proofs/imp.unique-readability.4.md
