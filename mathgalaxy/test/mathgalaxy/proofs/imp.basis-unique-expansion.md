# 比较两组系数之差
`imp.basis-unique-expansion` · 推出 · strong 边 · 根 `../`

`def.vs` 代数基 + `def.vector-space` 向量空间 + `prop.vector-scalar-laws` 零标量、零向量与非零数乘 → `prop.basis-unique-expansion` 基的唯一表示判据

若 $S$ 是基，生成性保证表示存在：合并重复向量的系数，并让未出现的向量取系数零。设
$$\sum_{s\in S}a_s\,s=\sum_{s\in S}b_s\,s,$$
两族系数的支撑都有限。在两个支撑的并集 $F$ 上，补入的零系数项由 `prop.vector-scalar-laws` 都是零向量。再由同一命题的负号公式与分配律，两式相减得 $\sum_{s\in F}(a_s-b_s)s=0$。线性无关性迫使对应系数相等。

> 续见 proofs/imp.basis-unique-expansion.2.md
