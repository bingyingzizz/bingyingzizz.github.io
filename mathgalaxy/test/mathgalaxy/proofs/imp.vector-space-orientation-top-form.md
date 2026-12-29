# 变基公式与顶次交错型的正倍类
`imp.vector-space-orientation-top-form` · 推出 · strong 边 · 根 `../`

`def.vector-space-orientation` 向量空间的定向 + `thm.det-multiplicative` 行列式的乘性 + `prop.det-invertible` 行列式非零与可逆性 + `thm.det-exists-unique` 行列式的存在唯一性 → `prop.vector-space-orientation-top-form` 顶次余向量与定向

当 $n=0$ 时，零次余向量就是实数，两个非零实数相差正倍数当且仅当同号。

设 $n>0$。变基矩阵可逆，由 `prop.det-invertible` 知行列式非零。由 `thm.det-multiplicative`，连续两次换基的行列式相乘，恒等变换的行列式为 $1$，逆变换的行列式为倒数。因此 `def.vector-space-orientation` 中的同向关系自反、对称且传递。相对固定基，符号相同的两组基同向，异号的不同向；把首向量取负就改变符号，故恰有两类。

> 续见 proofs/imp.vector-space-orientation-top-form.2.md
