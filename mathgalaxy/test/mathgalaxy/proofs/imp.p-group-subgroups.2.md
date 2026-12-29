# 真子群对左陪集的作用至少有两个不动点
`imp.p-group-subgroups` · 推出 · strong 边 · 根 `../`

`lem.left-coset-action` 左陪集上的作用与稳定子 + `lem.p-group-fixed-count` 有限 p 群作用的不动点同余 + `prop.normalizer-maximal` 正规化子的最大性 + `thm.lagrange` Lagrange 定理 → `lem.p-group-subgroups` p-群的真子群严格小于其正规化子

于是 $H\subseteq gHg^{-1}$，即 $g^{-1}Hg\subseteq H$。两边有限且等势，所以相等，得到 $g\in N_G(H)\setminus H$。

若 $[G:H]=p$，则由 $[G:H]=[G:N_G(H)][N_G(H):H]$ 和第二个因子大于一可知 $N_G(H)=G$。正规化子的最大性给出 $H\trianglelefteq G$。

> 有限 $p$-群 $G$ 的每个真子群 $H$ 都满足 $H<N_G(H)$。特别地，指数为 $p$ 的子群正规。

这里由子群自身作用于左陪集集合。不动陪集恰好是正规化子中元素所代表的陪集。
