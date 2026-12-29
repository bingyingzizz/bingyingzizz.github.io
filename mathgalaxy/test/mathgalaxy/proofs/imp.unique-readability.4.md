# 比较同一起点的两个表达式，再按长度递归
`imp.unique-readability` · 推出 · strong 边 · 根 `../`

`thm.induction` 归纳原理与递推定义 + `def.first-order-language` 一阶语言 + `def.formula` 公式 → `lem.unique-readability` 唯一可读性

对两个等式 $s=t$ 和 $s'=t'$，$s,s'$ 从同一位置开始，由项的结论相等。等号之后的 $t,t'$ 也从同一位置开始，因而相等。对关系原子公式，若关系符号为零元，两者都是 $R()$。否则各项同样逐个比较。对否定，去掉首符号后使用归纳假设。对全称公式，首符号后的变元相同，再对其后的公式使用归纳假设。对合取 $(\varphi\wedge\psi)$ 和 $(\varphi'\wedge\psi')$，$\varphi,\varphi'$ 从同一位置开始，由归纳假设相等，其后的 $\wedge$ 处于同一位置。于是 $\psi,\psi'$ 也从同一位置开始，其中一个是另一个的前段，两者都比 $\chi'$ 短，再由归纳假设得 $\psi=\psi'$。所以 $\chi=\chi'$。对两个相同的公式使用这一比较，便知各组成部分唯一。

> 续见 proofs/imp.unique-readability.5.md
