# 算子版谱定理 $\iff$ 矩阵版谱定理（实对称）
`dep.ln-spectral-old` · 等价 · strong 边 · 根 `../`

`thm.spectral-matrix-real` 实对称矩阵谱定理 → `thm.spectral-theorem` 谱定理（实对称）

设 $V$ 有限维实内积空间、$T$ 自伴。取标准正交基把 $T$ 写成实对称矩阵 $A$；矩阵版给正交 $Q$ 使 $Q^{\mathsf{T}}AQ = \Lambda$。$Q$ 的列是 $V$ 的一组标准正交基，且 $AQ = Q\Lambda$ 说明第 $i$ 列是特征值 $\lambda_i$ 的特征向量 —— 这就是谱定理要的特征基。把特征值相同的列归在一起，恰好张成各个特征子空间，因为按这组基展开的向量满足 $Tx=\lambda x$ 时，只有特征值为 $\lambda$ 的系数可以非零。于是 $V$ 是两两正交的特征子空间的直和。特征多项式为 $\prod_i(x-\lambda_i)$，各 $\lambda_i$ 都是实数。

> 在实内积空间的标准正交基下，自伴算子对应实对称矩阵，正交算子对应正交矩阵。
