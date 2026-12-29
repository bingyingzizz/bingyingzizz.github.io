# 将行正交矩阵等式乘以逆矩阵
`imp.character-table-columns` · 推出 · strong 边 · 根 `../`

`prop.character-table-rows` 特征标表的加权行正交关系 + `thm.character-basis` 不可约特征标是类函数空间的基 + `def.matrix-operations` 矩阵的加法与乘法 + `def.invertible-matrix` 可逆矩阵 + `prop.centralizer-stabilizer` 共轭作用的稳定子 + `thm.orbit-stabilizer` 轨道–稳定子定理 + `prop.complex-character-inversion` 复特征标的取逆与共轭 → `prop.character-table-columns` 特征标表的加权列正交关系

$\overline{\chi_i(g_j)}$。

> 待证结论：设 $G$ 是有限群，$F$ 是代数闭域且 $|G|\cdot1_F\ne0$。令 $g_j,g_k$ 分别代表第 $j,k$ 个共轭类，$\chi_i$ 遍历互不同构的不可约 $F$-表示的特征标。则
$$\sum_i\chi_i(g_j^{-1})\chi_i(g_k)=\begin{cases}|C_G(g_j)|\cdot1_F,&j=k,\\0,&j\ne k.\end{cases}$$
其中 $C_G(g_j)$ 是 $g_j$ 在 $G$ 中的中心化子，右端的阶取在 $F$ 中的像。
