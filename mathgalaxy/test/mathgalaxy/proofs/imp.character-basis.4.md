# 从群代数的中心分别数共轭类和矩阵块
`imp.character-basis` · 推出 · strong 边 · 根 `../`

`prop.character-table-rows` 特征标表的加权行正交关系 + `cor.group-algebra-wedderburn` 群代数的 Wedderburn 分解 + `def.ring-center` 环的中心 + `prop.ring-center-subring` 环的中心是交换子环 + `def.class-function` 类函数 + `def.group-ring` 群环 + `prop.finite-dimensional-basis-count` 有限维空间中按个数判定基 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 + `prop.transpose-laws` 转置的运算律 → `thm.character-basis` 不可约特征标是类函数空间的基

基向量交换。 $z=\sum_g a_g g$ 位于 $F[G]$ 的中心，当且仅当它与各基元素 $h$ 交换，即 $hzh^{-1}=z$。比较系数得到 $a_{hgh^{-1}}=a_g$。因此每个共轭类中的元素相加得到一个中心元。这

> 续见 proofs/imp.character-basis.5.md
