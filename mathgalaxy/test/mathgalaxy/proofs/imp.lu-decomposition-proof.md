# 逐阶消元与分块归纳
`imp.lu-decomposition-proof` · 推出 · strong 边 · 根 `../`

`prop.elementary-action` 初等矩阵如何作用在行与列上 + `prop.det-invertible` 行列式非零与可逆性 + `thm.det-multiplicative` 行列式的乘性 + `thm.det-exists-unique` 行列式的存在唯一性 + `def.matrix-operations` 矩阵的加法与乘法 + `prop.det-laplace` Laplace 展开 + `def.permutation-matrix` 置换矩阵 + `def.triangular-matrix` 三角矩阵 → `thm.lu-decomposition` LU 分解

对阶数归纳，同时证明不换行和允许换行两种存在性。阶数为 $1$ 时取 $L=(1)$、$U=A$。设 $n\ge2$。第一种情形取 $P_0=I$；第二种情形因第一列非零，可换行使首元非零。由 `prop.elementary-action`，换行可用左乘可逆的初等矩阵实现；所用的行交换矩阵及后续合成均是 `def.permutation-matrix` 中定义的置换矩阵。写成

$$P_0A=\begin{pmatrix}a&b^{\mathsf T}\\c&D\end{pmatrix},\quad a\ne0,\qquad S=D-cb^{\mathsf T}/a.$$

> 续见 proofs/imp.lu-decomposition-proof.2.md
