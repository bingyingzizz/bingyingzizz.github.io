# 在乘积中逐箭头施加闭条件
`imp.chaus-limits` · 推出 · strong 边 · 根 `../`

`def.chaus` 紧 Hausdorff 空间范畴 + `prop.limit-construction` 极限的构造 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.subspace-continuity` 子空间拓扑的映射判据 + `prop.compact-basic-operations` 紧性的基本操作 + `thm.tykhonov` Tychonoff 定理 → `prop.chaus-limits` 紧 Hausdorff 空间的小极限

设小图为 $D$。由 `prop.limit-construction`，它在 $\mathbf{Top}$ 中的极限可取为乘积 $P=\prod_i D(i)$ 的子空间 $L$，由各箭头 $a:i\to j$ 的条件 $D(a)(x_i)=x_j$ 确定。具体地，由 `prop.product-continuity`，相容锥的各映射作为坐标唯一给出到 $P$ 的连续映射。相容性使像落在 $L$ 中，由 `prop.subspace-continuity`，限制陪域后仍连续。

> 续见 proofs/imp.chaus-limits.2.md
