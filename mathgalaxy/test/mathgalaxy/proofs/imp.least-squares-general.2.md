# 投影唯一最近点与线性方程组的解集
`imp.least-squares-general` · 推出 · strong 边 · 根 `../`

`prop.orthogonal-splitting` 有限维子空间的正交分解 + `thm.projection-formula` 最佳逼近与投影公式 + `def.orthogonal-projection` 正交投影 + `def.column-space` 列空间 + `def.inner-product` 内积 + `def.conjugate-transpose` 共轭转置 + `thm.linear-system-solutions` 线性方程组的解结构 + `def.rank` 秩 → `prop.least-squares-general` 最小二乘

按照正交投影定义，这又等价于 $b-Ax$ 与 $U$ 正交。写 $a_1,\ldots,a_n$ 为 $A$ 的列向量。在标准内积（对第一变元线性）下，$(A^{\dagger}(b-Ax))_j=\langle b-Ax,a_j\rangle$，故残差与所有列正交等价于 $A^{\dagger}Ax=A^{\dagger}b$。该结论不要求列无关。

全部极小解是已知相容线性方程组 $Ax=p$ 的解集；由 `thm.linear-system-solutions`，它等于 $x_0+\ker A$。这个集合只有一个点当且仅当 $\ker A=0$，即各列线性无关、秩等于 $n$。
