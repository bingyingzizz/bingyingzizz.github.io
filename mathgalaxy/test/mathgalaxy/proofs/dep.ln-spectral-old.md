# 算子版谱定理 $\iff$ 矩阵版谱定理（实对称）
`dep.ln-spectral-old` · 等价 · strong 边 · 根 `../`

`thm.spectral-matrix-real` 实对称矩阵谱定理 → `thm.spectral-theorem` 谱定理（实对称）

**由算子版推出矩阵版**

设 $A$ 实对称，它定义 $\mathbb{R}^{n}$（标准正交基）上的自伴算子 $T$。谱定理给 $T$ 的一组标准正交特征基 $u_1,\ldots,u_n$，以它们为列得正交矩阵 $Q$；由 $T u_i = \lambda_i u_i$ 令 $\Lambda=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$，得 $AQ = Q\Lambda$，即 $Q^{\mathsf{T}}AQ = \Lambda$ 为实对角阵。反之，$A=Q\Lambda Q^{\mathsf T}$ 给出 $A^{\mathsf T}=Q\Lambda^{\mathsf T}Q^{\mathsf T}=A$。

**由矩阵版推出算子版**

> 续见 proofs/dep.ln-spectral-old.2.md
