# 首列由正平方根确定，余块递归分解
`imp.cholesky-positive` · 推出 · strong 边 · 根 `../`

`prop.positive-factor` 正定矩阵的分解与内积刻画 → `prop.cholesky-positive` Cholesky 分解

若存在这样的 $L$，则 $L^{\dagger}$ 是对角元非零的上三角矩阵，对任意右端项都能从末行起逐行回代得到唯一解，故可逆，由正定矩阵的分解刻画得正定。反之，一阶时取正平方根。对高阶矩阵写
$$A=\begin{pmatrix}a&b^{\dagger}\\ b&C\end{pmatrix}.$$
代入第一坐标向量知 $a>0$。对非零 $y$，把 $(-b^{\dagger}y/a,y)$ 代入 $x^{\dagger}Ax$，得 $y^{\dagger}(C-bb^{\dagger}/a)y>0$。由归纳假设写 $C-bb^{\dagger}/a=MM^{\dagger}$。于是
$$L=\begin{pmatrix}\sqrt a&0\\b/\sqrt a&M\end{pmatrix}$$
满足要求。反过来，比较 $LL^{\dagger}$ 的第一列，正对角条件强制 $L$ 的第一列如上，剩余块由归纳唯一。
