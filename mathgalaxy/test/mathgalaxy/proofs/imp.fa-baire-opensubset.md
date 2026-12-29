# 将子空间中的稠密开集扩充为全空间中的稠密开集
`imp.fa-baire-opensubset` · 推出 · strong 边 · 根 `../`

`def.baire-space` Baire 空间 + `def.subspace-topology` 子空间拓扑 + `def.closed-set` 闭集与闭包 → `thm.baire-open-subset` Baire 的开子集是 Baire

设 $O_n$ 在 $\Omega$ 中稠密开，写 $O_n = \Omega \cap O_n'$（$O_n'$ 在 $X$ 中开）。令 $G_n := O_n' \cup (X \setminus \overline{\Omega})$，它是 $X$ 中的开集。

断言 $G_n$ 在 $X$ 中稠密：任取非空开 $U$。若 $U \cap \Omega = \emptyset$，则 $U$ 是开集且与 $\Omega$ 不交，故与 $\overline{\Omega}$ 也不交，$U \subseteq X \setminus \overline{\Omega} \subseteq G_n$。否则 $U \cap \Omega$ 是 $\Omega$ 中非空开，与稠密的 $O_n$ 交非空，于是 $U \cap O_n' \ne \emptyset$。

> 续见 proofs/imp.fa-baire-opensubset.2.md
