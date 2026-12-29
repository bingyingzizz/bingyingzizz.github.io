# 比较倒数第二项，再对较短的合成列归纳
`imp.jordan-holder` · 推出 · strong 边 · 根 `../`

`thm.subgroup-correspondence` 子群对应定理 + `thm.second-group-iso` 群的第二同构定理 + `thm.first-iso` 群的第一同构定理 + `def.composition-series` 合成列 + `def.simple-group` 单群 + `thm.induction` 归纳原理与递推定义 → `thm.jordan-holder` Jordan–Hölder 定理

**构造交集的合成列。** 不能假定 $C$ 是有限群。对 $0\le i\le r-1$，令 $C_i=C\cap G_i$。这给出从平凡群到 $C$ 的递增列。因为 $C$ 在 $G$ 中正规，$C_i$ 在 $G_i$ 中正规。对 $1\le i\le r-1$，将 $G_i\to G_i/G_{i-1}$ 限制到 $C_i$，核为 $C_i\cap G_{i-1}=C_{i-1}$，故 $C_{i-1}$ 在 $C_i$ 中正规。像在商群中正规，因为商群每个元素都能提升到 $G_i$ 中作共轭。由第一同构定理，$C_i/C_{i-1}$ 同构于该像。像只能平凡或等于整个单群，故删去重复项就得到 

> 续见 proofs/imp.jordan-holder.4.md
