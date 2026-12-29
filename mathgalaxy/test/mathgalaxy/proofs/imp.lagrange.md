# 按等大的左陪集划分有限群
`imp.lagrange` · 推出 · strong 边 · 根 `../`

`def.subgroup` 子群 + `prop.quotient-partition` 等价类与划分 + `prop.group-basic` 群的基本性质 → `thm.lagrange` Lagrange 定理

**第一步：左陪集是等价类。** 取子群 $H$，在 $G$ 上定义关系 $g_1 \sim g_2 :\iff g_1^{-1} g_2 \in H$。

它自反（$g^{-1}g = e \in H$）、对称（$g_1^{-1}g_2 \in H \implies (g_1^{-1}g_2)^{-1} = g_2^{-1}g_1 \in H$）、传递（相乘仍属 $H$），故是等价关系。又有

$$g_1 \sim g_2 \iff g_1^{-1} g_2 \in H \iff g_2 \in g_1 H,$$

所以等价类正是左陪集。由 `prop.quotient-partition`，不同的左陪集两两不交且覆盖 $G$。

> 续见 proofs/imp.lagrange.2.md
