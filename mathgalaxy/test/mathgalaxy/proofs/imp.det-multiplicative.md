# 对乘积的各列使用规范化交错型的唯一性
`imp.det-multiplicative` · 推出 · strong 边 · 根 `../`

`thm.det-exists-unique` 行列式的存在唯一性 + `def.determinant` 行列式 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `def.matrix-operations` 矩阵的加法与乘法 → `thm.det-multiplicative` 行列式的乘性

固定 $A$，把 $D(B) := \det(AB)$ 看作 $B$ 的列 $b_1, \ldots, b_n$ 的函数。$AB$ 的第 $j$ 列是 $A b_j$，只依赖 $b_j$ 且对它线性，故 $D$ 多重线性；$b_i = b_j$ 时 $A b_i = A b_j$，故 $D$ 交错。

交错 $n$ 重线性函数是 $\det$ 的常数倍：若 $D(I) \ne 0$，则 $D / D(I)$ 规范化，由唯一性等于 $\det$；若 $D(I) = 0$，则 $D + \det$ 规范化，仍由唯一性得 $D = 0$。所以 $D(B) = D(I)\det B$，即 $\det(AB) = \det A \cdot \det B$。

**转置。** $\det A^{\mathsf{T}} = \sum_{\sigma} \operatorname{sgn}\sigma \prod_i a_{\sigma(i), i} = \sum_{\sigma} \operatorname{sgn}\sigma^{-1} \prod_k a_{k, \sigma^{-1}(k)} = \det A$。

> 续见 proofs/imp.det-multiplicative.2.md
