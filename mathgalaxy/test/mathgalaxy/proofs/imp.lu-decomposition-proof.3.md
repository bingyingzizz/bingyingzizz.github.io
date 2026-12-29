# 逐阶消元与分块归纳
`imp.lu-decomposition-proof` · 推出 · strong 边 · 根 `../`

`prop.elementary-action` 初等矩阵如何作用在行与列上 + `prop.det-invertible` 行列式非零与可逆性 + `thm.det-multiplicative` 行列式的乘性 + `thm.det-exists-unique` 行列式的存在唯一性 + `def.matrix-operations` 矩阵的加法与乘法 + `prop.det-laplace` Laplace 展开 + `def.permutation-matrix` 置换矩阵 + `def.triangular-matrix` 三角矩阵 → `thm.lu-decomposition` LU 分解

归纳取 $QS=L_SU_S$，不换行时 $Q=I$，否则 $Q$ 是置换矩阵。令 $P=\operatorname{diag}(1,Q)P_0$，则

$$PA=\begin{pmatrix}1&0\\Qc/a&L_S\end{pmatrix}\begin{pmatrix}a&b^{\mathsf T}\\0&U_S\end{pmatrix}.$$

右下块为 $Qcb^{\mathsf T}/a+QS=QD$。第一列中的 $Qc/a$ 说明后续换行也要同步调整已经存下的消元乘数。

> 续见 proofs/imp.lu-decomposition-proof.4.md
