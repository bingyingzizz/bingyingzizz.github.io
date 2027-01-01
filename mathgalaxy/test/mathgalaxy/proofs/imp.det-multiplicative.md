# 由有限自由模的顶外幂乘性与 Leibniz 展开得到矩阵公式
`imp.det-multiplicative` · 推出 · strong 边 · 根 `../`

`prop.determinant-finite-free-top-exterior` 顶外幂给出的行列式 + `def.determinant` 行列式 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `def.matrix-operations` 矩阵的加法与乘法 → `thm.det-multiplicative` 行列式的乘性

**乘性。** 把 $A,B$ 分别看作自由模 $K^n$ 在标准基下的端同态，矩阵 $AB$ 对应复合。由 `prop.determinant-finite-free-top-exterior`，顶外幂给出的端同态行列式就是该基下的 Leibniz 行列式，且复合对应乘积，故 $\det(AB)=\det A\,\det B$。这对 $n=0$ 也成立，此时 $\Lambda^0$ 上的诱导映射为 $K$ 的恒等映射，所有空行列式为 $1$。

**转置。** $\det A^{\mathsf{T}} = \sum_{\sigma} \operatorname{sgn}\sigma \prod_i a_{\sigma(i), i} = \sum_{\sigma} \operatorname{sgn}\sigma^{-1} \prod_k a_{k, \sigma^{-1}(k)} = \det A$。

> 续见 proofs/imp.det-multiplicative.2.md
