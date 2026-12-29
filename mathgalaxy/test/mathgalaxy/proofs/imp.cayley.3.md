# 由左乘作用把群嵌入对称群
`imp.cayley` · 推出 · strong 边 · 根 `../`

`prop.action-permutations` 群作用与置换表示 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 → `thm.cayley` Cayley 定理

**第四步：$|G| = n$ 时认出 $S_n$。** $\operatorname{Sym}(G) \cong S_n$（把 $G$ 的元素随意编号），具体地，给定编号双射 $b:G\to\{1,\ldots,n\}$，映射 $g\mapsto b\circ\rho(g)\circ b^{-1}$ 保持复合且仍为单射，由群同态的像是子群，其像就是所求的子群。∎

> 设 $G$ 是群。**左乘作用**给出单射群同态

$$\rho : G \hookrightarrow \operatorname{Sym}(G), \qquad \rho(g)(h) := gh$$

特别地，对有限群，$|G| = n$ 时 $G$ 同构于 $S_n$ 的一个子群。

非空集合上的自由作用一定是忠实作用，因为各点的稳定子都平凡，它们的交也平凡。空集上的作用总是自由的，核却是整个群。反过来，忠实作用未必自由，例如正方形对称群在四个顶点上的作用。
