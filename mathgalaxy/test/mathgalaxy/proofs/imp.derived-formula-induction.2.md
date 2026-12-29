# 对构造序列的长度归纳
`imp.derived-formula-induction` · 推出 · strong 边 · 根 `../`

`thm.induction` 归纳原理与递推定义 + `def.first-order-language` 一阶语言 + `def.formula` 公式 → `prop.formula-induction` 公式的结构归纳

设 $P$ 对起始对象成立，并在各生成规则下保持。令 $S\subseteq\mathbb N$ 由满足以下条件的 $n$ 组成，即长度不超过 $n$ 的构造序列中，每一项都有 $P$。长度为零的序列没有项，故 $0\in S$。

> 续见 proofs/imp.derived-formula-induction.3.md
