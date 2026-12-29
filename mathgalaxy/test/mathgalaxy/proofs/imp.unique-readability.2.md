# 比较同一起点的两个表达式，再按长度递归
`imp.unique-readability` · 推出 · strong 边 · 根 `../`

`thm.induction` 归纳原理与递推定义 + `def.first-order-language` 一阶语言 + `def.formula` 公式 → `lem.unique-readability` 唯一可读性

**项的前段。** 先证若项 $t$ 是项 $t'$ 的前段，允许两者相等，则 $t=t'$。对 $t'$ 的长度归纳。两者的首符号相同。首符号若为变元或常元，两者都只有这一个符号，故相等。首符号若为零元函数符号 $f$，两者都是 $f()$，故相等。首符号若为 $n\ge1$ 元函数符号 $f$，则按任意选定的生成方式写成
$$t=f(t_1,\ldots,t_n),\qquad t'=f(t'_1,\ldots,t'_n).$$
$t_1$ 和 $t'_1$ 从同一位置开始，所以其中一个是另一个的前段。两者都比 $t'$ 短，由归纳假设 $t_1=t'_1$。后面的逗号因而处于同一位置，$t_2$ 和 $t'_2$ 又从同一位置开始。依次得到每个 $t_i=t'_i$，故 $t=t'$。

项的情形由首符号决定。对 $t=t'$ 使用上述比较，可知各个 $t_i$ 唯一。

> 续见 proofs/imp.unique-readability.3.md
