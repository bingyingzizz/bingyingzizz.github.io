# 先取偶置换群，再比较交换化后的两个同态
`imp.abelianization-equalizer` · 推出 · strong 边 · 根 `../`

`prop.abelianization` 交换化 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `def.equalizer` 等化子 / 余等化子 → `ex.abelianization-equalizer` 交换化不保等化子

由 `prop.abelianization`，还须计算 $S_3$ 的换位子群。符号同态的靶交换，故每个换位子都落在 $A_3$ 中。反过来，
$$ (12)(23)(12)^{-1}(23)^{-1}=((12)(23))^2 $$
是非平凡三循环，生成整个 $A_3$，故换位子群正好是 $A_3$。于是交换化后的符号同态 $S_3/A_3\to\mathbb Z/2$ 是同构，它与零同态只在零元处相等。其等化子因此是零群，与先取等化子再交换化所得的三阶群不同构。
