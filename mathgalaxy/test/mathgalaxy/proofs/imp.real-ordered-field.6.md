# Cauchy 列的等价类 $\implies$ 完备有序域
`imp.real-ordered-field` · 推出 · strong 边 · 根 `../`

`def.real` 实数系 ℝ + `prop.rational-cauchy-classes` 有理 Cauchy 列的有界性与等价关系 + `prop.rational-cauchy-operations` 有理 Cauchy 列的运算与符号 + `thm.rat-ordered-field` ℚ 是有序域 + `thm.induction` 归纳原理与递推定义 → `thm.real-ordered-field` ℝ 是完备有序域

任意正元之间可插入有理数，特别地在零与任意正元之间可取正有理数，故检验 Cauchy 性与收敛只需正有理容差。这也给出 Archimedes 性：对正元的倒数取更小的正有理数，再取倒数，即得原正元的有理上界。这个有理数若写成正整数之比 $m/n$，便不超过自然数 $m$。

**⑤ 用有理端点构造上确界。** 设 $S$ 非空且有上界。取 $s\in S$ 和一个上界 $B$。由稠密性，在 $s-1$ 与 $s$ 之间取有理数 $a_0$，在 $B$ 与 $B+1$ 之间取有理数 $b_0$。则 $a_0$ 不是上界而 $b_0$ 是上界。

> 续见 proofs/imp.real-ordered-field.7.md
