# 将子空间中的稠密开集扩充为全空间中的稠密开集
`imp.fa-baire-opensubset` · 推出 · strong 边 · 根 `../`

`def.baire-space` Baire 空间 + `def.subspace-topology` 子空间拓扑 + `def.closed-set` 闭集与闭包 → `thm.baire-open-subset` Baire 的开子集是 Baire

由 $X$ 的 Baire 性，$\bigcap_n G_n$ 在 $X$ 中稠密。任取 $\Omega$ 中非空开 $V$（$\Omega$ 开，故 $V$ 也是 $X$ 中的开集），它含有 $\bigcap_n G_n$ 的一点 $x$。因 $x \in V \subseteq \Omega \subseteq \overline{\Omega}$，$x \notin X \setminus \overline{\Omega}$，故对每个 $n$ 有 $x \in O_n'$，又 $x \in \Omega$，所以 $x \in O_n' \cap \Omega = O_n$。于是 $V \cap \bigcap_n O_n \ne \emptyset$，即 $\bigcap_n O_n$ 在 $\Omega$ 中稠密。

$\blacksquare$

> 并上 $X\setminus\overline{\Omega}$ 可以保证 $G_n$ 开，直接并上 $\Omega$ 的补集则未必有这个性质。
