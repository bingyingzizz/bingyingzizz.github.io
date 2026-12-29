# 取补集，把稠密开集与闭的无处稠密集对应起来
`imp.fa-baire-characterizations` · 推出 · strong 边 · 根 `../`

`def.baire-space` Baire 空间 + `def.meager-set` 第一纲 / 第二纲 + `def.nowhere-dense` 无处稠密 + `def.g-delta` Gδ 集与 Fσ 集 + `def.closed-set` 闭集与闭包 + `def.interior` 内部 + `prop.de-morgan-sets` 集合的 De Morgan 律 + `prop.set-distributive-laws` 并与交的分配律 + `def.residual-set` 剩余集 → `prop.baire-characterizations` Baire 空间的等价刻画

**第二条与第三条。** 第一纲集可写成可数个无处稠密集的并，对各项取闭包便得到一个覆盖它的闭的无处稠密集列。反之，若 $U\subseteq\bigcup_n F_n$，其中各 $F_n$ 闭且无处稠密，则 $U=\bigcup_n(U\cap F_n)$，各项的闭包都包含于 $F_n$，故 $U$ 是第一纲集。因此存在第一纲的非空开集恰好表示第三条失败。

> 续见 proofs/imp.fa-baire-characterizations.3.md
