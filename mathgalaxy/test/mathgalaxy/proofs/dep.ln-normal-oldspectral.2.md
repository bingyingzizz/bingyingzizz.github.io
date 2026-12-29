# 正规矩阵可酉对角化 $\iff$ 正规算子可酉对角化
`dep.ln-normal-oldspectral` · 等价 · strong 边 · 根 `../`

`thm.spectral-matrix` 复正规矩阵谱定理 → `cor.spectral-normal` 谱定理（复正规）

在有限维复内积空间中取标准正交基，记 $T$ 的矩阵为 $A$。坐标映射保持内积，故伴随恒等式给出 $[T^{\ast}]=A^{\dagger}$。于是 $T^{\ast}T=TT^{\ast}$ 在该基下就是 $A^{\dagger}A=AA^{\dagger}$。由矩阵版取酉矩阵 $U$，使 $U^{\dagger}AU=\Lambda=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$。由 $AU=U\Lambda$，$U$ 的各列还原到原空间便是标准正交特征基。在该基下伴随的对角元为 $\overline{\lambda_j}$，因此自伴、酉、正交投影分别等价于各 $\lambda_j$ 为实数、模为一、属于 $\{0,1\}$。

> 标准正交坐标保持内积，因此算子取伴随对应矩阵取共轭转置。
