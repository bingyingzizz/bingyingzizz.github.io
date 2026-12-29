# Hermite 矩阵与对称矩阵　`def.hermitian-matrix`　·　说明
根 `../`

把 $A$ 看作标准内积空间上的线性映射 $x\mapsto Ax$。由 $\langle Ax,y\rangle=\langle x,A^{\dagger}y\rangle$（见 `prop.conjugate-transpose-laws`），$A^{\dagger}=A$ 恰好表示这个映射自伴。

实对称矩阵对应实二次型 $q(x)=x^{\mathsf T}Ax$。复数域上，Hermite 矩阵对应 Hermite 型，判定正定性时检验每个非零向量是否满足 $x^{\dagger} Ax>0$。

复对称只要求 $A^{\mathsf T}=A$。例如 $[i]$ 是复对称矩阵，但特征值不是实数。反过来，即使复对称矩阵的谱全实，它也未必是 Hermite 矩阵。例如 $\begin{pmatrix}i&1\\1&-i\end{pmatrix}$ 的平方为零，却不等于自身的共轭转置。
