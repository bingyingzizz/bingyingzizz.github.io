# 比较有限线性组合与所有包含给定集合的子空间
`imp.subspace-intersection-span` · 推出 · strong 边 · 根 `../`

`prop.subspace-criterion` 子空间判据 + `def.linear-span` 线性张成 → `prop.subspace-intersection-span` 子空间的交与张成

反过来，有限线性组合包含空和，也包含每个 $s=1s$。将一组系数同乘 $c$ 再拼接另一组系数，仍是有限线性组合，所以由子空间判据，$\operatorname{span}S$ 是子空间。故张成空间本身就是一个候选，得到 $I\subseteq\operatorname{span}S$。

> **结论。**

向量空间 $V$ 中任意一族子空间的交仍是子空间，空族的交约定为 $V$。对任意 $S\subseteq V$，记 $\mathcal U$ 为所有包含 $S$ 的线性子空间组成的集合。则
$$\operatorname{span}S=\bigcap_{U\in\mathcal U} U.$$
右侧用 $\bigcap$ 表示取交。因此张成空间 $\operatorname{span}S$ 是包含 $S$ 的最小子空间。
