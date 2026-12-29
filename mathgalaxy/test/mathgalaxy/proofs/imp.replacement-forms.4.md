# 在任意结构中逐条比较公理的含义
`imp.replacement-forms` · 推出 · strong 边 · 根 `../`

`def.satisfaction` 满足关系 + `def.formula` 公式 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `lem.semantic-substitution` 代入引理 → `prop.replacement-forms` 替换公理模式的几种形式

**由 $\mathsf P$ 推出其余各条。** 论域非空，任取 $a\in M$。对公式 $\neg(x=x)$ 用 $\mathsf P$，它的像为空，得到 $\mathsf E$。

给定 $\chi(x,p)$，取不出现于其中的变元 $y$，令 $\psi$ 为 $x=y\wedge\chi(x,p)$。则 $\psi(d,b)$ 当且仅当 $b=d$ 且 $\chi(d)$，所以每个 $d$ 至多对应一个 $b$，且 $\psi[a]=\{d\in a_E:\chi(d)\}$。对 $\psi$ 用 $\mathsf P$ 得到 $\mathsf S$。

> 续见 proofs/imp.replacement-forms.5.md
