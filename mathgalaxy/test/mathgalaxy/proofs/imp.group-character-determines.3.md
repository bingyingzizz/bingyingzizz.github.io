# 把群特征标线性延拓到群代数
`imp.group-character-determines` · 推出 · strong 边 · 根 `../`

`prop.group-algebra-representation` 群表示与群代数的含幺表示 + `prop.algebra-character-laws` 代数特征标的同构不变性与可加性 + `thm.maschke` Maschke 定理 + `thm.character-determines-semisimple` 特征标决定半单表示 → `cor.group-character-determines` 群特征标决定表示

由于 $F$ 的特征为零，$|G|\cdot1_F\ne0$。由 Maschke 定理，两表示都是半单的，延拓也保持子表示及其直和。对 $A=F[G]$ 应用特征标决定半单表示的定理，延拓后的表示同构当且仅当代数特征标相同。合并上述等价关系即得结论。

> 设 $G$ 是有限群，$F$ 是特征零域，$V,W$ 是 $G$ 在 $F$ 上的有限维表示。它们同构当且仅当群特征标相同，即
$$V\cong W\quad\iff\quad \chi_V(g)=\chi_W(g)\quad(\forall g\in G).$$
