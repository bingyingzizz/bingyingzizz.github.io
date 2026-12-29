# 先把对群元素的求和按共轭类合并
`imp.character-table-rows` · 推出 · strong 边 · 根 `../`

`prop.character-class-function` 特征标的共轭不变性 + `thm.character-orthogonality` 不可约特征标的正交性 + `def.character-inner-product` 特征标配对 + `def.vs` 代数基 → `prop.character-table-rows` 特征标表的加权行正交关系

若各行以系数 $a_i$ 线性组合为零，就有 $\sum_i a_i\chi_i(g_j)=0$ 对每个 $j$ 成立。乘以 $|C_j|\chi_k(g_j^{-1})$，对 $j$ 求和，左端为 $|G|a_k$。因为 $|G|$ 在 $F$ 中可逆，每个 $a_k$ 都为零。

> 设 $G$ 为有限群，$F$ 是代数闭域且群阶（群的元素个数）在其中可逆。下式中的整数均取其在 $F$ 中的像。令 $g_j$ 代表共轭类 $C_j$。对不同同构类的不可约表示取代表，记其特征标为 $\chi_i$，则
$$\sum_j |C_j|\chi_i(g_j)\chi_k(g_j^{-1})=|G|\delta_{ik}.$$
特别地，特征标表的行线性无关。
