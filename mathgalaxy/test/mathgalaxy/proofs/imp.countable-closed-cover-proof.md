# 可数闭覆盖中各成员的内部之并稠密
`imp.countable-closed-cover-proof` · 推出 · strong 边 · 根 `../`

`def.meager-set` 第一纲 / 第二纲 + `def.nowhere-dense` 无处稠密 + `def.closed-set` 闭集与闭包 + `def.interior` 内部 + `prop.baire-characterizations` Baire 空间的等价刻画 + `prop.set-distributive-laws` 并与交的分配律 → `lem.countable-closed-cover` 闭覆盖的内点

设 $U\subseteq X$ 非空开。要证 $U$ 与 $\bigcup_n\operatorname{int}F_n$ 相交。反设 $U\cap\bigcup_n\operatorname{int}F_n=\emptyset$。

每个 $U\cap F_n$ 在 $X$ 中无处稠密：设 $W$ 是非空开集且 $W\subseteq\overline{U\cap F_n}$。则 $W\subseteq\overline{U}$，故 $W\cap U\ne\emptyset$；又 $F_n$ 闭，$\overline{U\cap F_n}\subseteq F_n$，所以 $W\cap U\subseteq F_n$ 是开集，从而 $W\cap U\subseteq\operatorname{int}F_n$，即 $U\cap\operatorname{int}F_n\ne\emptyset$，与反设矛盾。

> 续见 proofs/imp.countable-closed-cover-proof.2.md
