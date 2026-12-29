# 取补集，把稠密开集与闭的无处稠密集对应起来
`imp.fa-baire-characterizations` · 推出 · strong 边 · 根 `../`

`def.baire-space` Baire 空间 + `def.meager-set` 第一纲 / 第二纲 + `def.nowhere-dense` 无处稠密 + `def.g-delta` Gδ 集与 Fσ 集 + `def.closed-set` 闭集与闭包 + `def.interior` 内部 + `prop.de-morgan-sets` 集合的 De Morgan 律 + `prop.set-distributive-laws` 并与交的分配律 + `def.residual-set` 剩余集 → `prop.baire-characterizations` Baire 空间的等价刻画

**第一条与第三条。** 闭集 $F$ 无处稠密当且仅当它内部为空，亦即 $X\setminus F$ 是稠密开集。将这条对应逐项用于
$$X\setminus\bigcup_n F_n=\bigcap_n(X\setminus F_n)$$
便知左侧稠密等价于并集不含任何非空开集。

> 续见 proofs/imp.fa-baire-characterizations.2.md
