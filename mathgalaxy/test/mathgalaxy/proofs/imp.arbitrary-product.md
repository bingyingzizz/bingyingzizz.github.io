# 从关系集合中分离出逐项选择
`imp.arbitrary-product` · 推出 · strong 边 · 根 `../`

`thm.product` 笛卡尔积存在 + `prop.ordered-pair-equality` 有序对相等判据 + `ax.union` 并集公理 + `prop.power-set-existence` 幂集的存在与唯一性 + `ax.sep` 分离公理模式 + `def.pair` 有序对 + `def.indexed-product` 指标族的笛卡尔积 → `thm.arbitrary-product` 任意族笛卡尔积存在

**构造公共陪域。** 把给定的族看成函数图像 $G=\{(i,A_i):i\in I\}$。按 `def.pair` 的定义，$(i,A_i)=\{\{i\},\{i,A_i\}\}$，故 $\{i,A_i\}\in\bigcup G$，$A_i\in\bigcup\bigcup G$。由 `ax.union`，$\bigcup\bigcup G$ 是集合。再由 `ax.sep` 从中分离出所有满足 $\exists i\in I,\ (i,A)\in G$ 的 $A$。由 `prop.ordered-pair-equality`，$(i,A)\in G$ 当且仅当 $A=A_i$，所以分离出的正是值域 $\{A_i:i\in I\}$。对它取并，得到集合 $U=\bigcup_{i\in I}A_i$。

> 续见 proofs/imp.arbitrary-product.2.md
