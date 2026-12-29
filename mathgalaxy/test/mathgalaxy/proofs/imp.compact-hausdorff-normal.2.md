# 两次用紧性取有限子覆盖
`imp.compact-hausdorff-normal` · 推出 · strong 边 · 根 `../`

`prop.compact-basic-operations` 紧性的基本操作 + `def.compact` 紧 + `def.hausdorff` Hausdorff 空间 + `def.normal-space` 正规空间 → `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规

**分离一点与 $B$。** 固定 $a\in A$。考虑所有与 $a$ 的某个开邻域不交的开集。每个 $b\in B$ 都不同于 $a$，由 Hausdorff 性，$b$ 属于某个这样的开集，故它们覆盖 $B$。取有限子覆盖 $V_1,\ldots,V_n$，再取 $a$ 的开邻域 $U_1,\ldots,U_n$，使 $U_i\cap V_i=\emptyset$。于是 $U_1\cap\cdots\cap U_n$ 与 $V_1\cup\cdots\cup V_n$ 是不交开集，分别包含 $a$ 和 $B$。

> 续见 proofs/imp.compact-hausdorff-normal.3.md
