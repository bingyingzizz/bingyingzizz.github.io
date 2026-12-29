# 可数闭覆盖中各成员的内部之并稠密
`imp.countable-closed-cover-proof` · 推出 · strong 边 · 根 `../`

`def.meager-set` 第一纲 / 第二纲 + `def.nowhere-dense` 无处稠密 + `def.closed-set` 闭集与闭包 + `def.interior` 内部 + `prop.baire-characterizations` Baire 空间的等价刻画 + `prop.set-distributive-laws` 并与交的分配律 → `lem.countable-closed-cover` 闭覆盖的内点

而 $U=\bigcup_n(U\cap F_n)$（因 $X=\bigcup_nF_n$），所以 $U$ 是 $X$ 的第一纲集；但由 Baire 空间的等价刻画，每个非空开集都是第二纲的，矛盾。故 $U$ 与 $\bigcup_n\operatorname{int}F_n$ 相交，即后者稠密。

特别地若 $X\ne\emptyset$，取 $U=X$：$X\cap\bigcup_n\operatorname{int}F_n\ne\emptyset$，故某个 $\operatorname{int}F_n\ne\emptyset$。∎
