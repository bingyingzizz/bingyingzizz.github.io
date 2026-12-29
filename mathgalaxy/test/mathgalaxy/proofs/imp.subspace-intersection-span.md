# 比较有限线性组合与所有包含给定集合的子空间
`imp.subspace-intersection-span` · 推出 · strong 边 · 根 `../`

`prop.subspace-criterion` 子空间判据 + `def.linear-span` 线性张成 → `prop.subspace-intersection-span` 子空间的交与张成

所有子空间都含零向量。交中的 $u,v$ 属于每个成员，故每个成员都含 $cu+v$，由子空间判据得交仍是子空间。

记右边的交为 $I$，候选中至少有 $V$。每个候选都含 $S$，因而逐次做数乘与加法就包含 $S$ 中向量的所有有限线性组合，故 $\operatorname{span}S\subseteq I$。

> 续见 proofs/imp.subspace-intersection-span.2.md
