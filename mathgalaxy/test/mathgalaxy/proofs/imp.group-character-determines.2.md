# 把群特征标线性延拓到群代数
`imp.group-character-determines` · 推出 · strong 边 · 根 `../`

`prop.group-algebra-representation` 群表示与群代数的含幺表示 + `prop.algebra-character-laws` 代数特征标的同构不变性与可加性 + `thm.maschke` Maschke 定理 + `thm.character-determines-semisimple` 特征标决定半单表示 → `cor.group-character-determines` 群特征标决定表示

记延拓后的代数特征标为 $\widetilde\chi_V,\widetilde\chi_W$。由代数特征标的线性，对 $U=V,W$ 都有
$$\widetilde\chi_U\Bigl(\sum_{g\in G}a_g g\Bigr)=\sum_{g\in G}a_g\chi_U(g).$$
因此群特征标相同就给出相同的代数特征标。反过来，只需在每个基元素 $g$ 上求值。

> 续见 proofs/imp.group-character-determines.3.md
