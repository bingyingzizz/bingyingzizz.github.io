# 取补集，把稠密开集与闭的无处稠密集对应起来
`imp.fa-baire-characterizations` · 推出 · strong 边 · 根 `../`

`def.baire-space` Baire 空间 + `def.meager-set` 第一纲 / 第二纲 + `def.nowhere-dense` 无处稠密 + `def.g-delta` Gδ 集与 Fσ 集 + `def.closed-set` 闭集与闭包 + `def.interior` 内部 + `prop.de-morgan-sets` 集合的 De Morgan 律 + `prop.set-distributive-laws` 并与交的分配律 + `def.residual-set` 剩余集 → `prop.baire-characterizations` Baire 空间的等价刻画

**第一条与第四条。** 若 $R$ 剩余，按上一步取闭的无处稠密集 $F_n$ 覆盖 $X\setminus R$，则 $\bigcap_n(X\setminus F_n)\subseteq R$ 是 $G_\delta$ 集，第一条保证它稠密。反过来，一列稠密开集的交的补集是可数个闭的无处稠密集的并，故这个交本身就是剩余集。第四条使其稠密。特别地，任何包含稠密 $G_\delta$ 集的集合也剩余，因为写出该交的各个开集都含稠密子

> 续见 proofs/imp.fa-baire-characterizations.4.md
