# 逐阶消元与分块归纳
`imp.lu-decomposition-proof` · 推出 · strong 边 · 根 `../`

`prop.elementary-action` 初等矩阵如何作用在行与列上 + `prop.det-invertible` 行列式非零与可逆性 + `thm.det-multiplicative` 行列式的乘性 + `thm.det-exists-unique` 行列式的存在唯一性 + `def.matrix-operations` 矩阵的加法与乘法 + `prop.det-laplace` Laplace 展开 + `def.permutation-matrix` 置换矩阵 + `def.triangular-matrix` 三角矩阵 → `thm.lu-decomposition` LU 分解

从第 $i+1$ 行减去第一行的 $c_i/a$ 倍，得到首列下方全零、右下块为 $S$ 的上块三角矩阵。这些初等行变换都是倍加，由转置不变性可将列的交错多重线性用于行，故这些变换保持行列式。按改变的行线性展开后，多出的一项含有两个相同行。由 `prop.det-invertible` 及 `prop.det-laplace` 沿首列展开，得 $\det(P_0A)=a\det S\ne0$。不换行时对左上角各子块作同样运算，得到 $\Delta_{k+1}(A)=a\Delta_k(S)$，故 $S$ 的顺序主子式也全非零。

> 续见 proofs/imp.lu-decomposition-proof.3.md
