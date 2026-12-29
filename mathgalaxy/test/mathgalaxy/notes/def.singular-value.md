# 奇异值　`def.singular-value`　·　说明
根 `../`

由 $x^{\dagger}A^{\dagger}Ax=\|Ax\|^2\ge0$ 知 $A^{\dagger}A$ 半正定，故特征值非负，见 `prop.positive-spectrum`。正特征值按重数恰有 $\operatorname{rank}A$ 个，不超过 $p$，因此没有列入的 $\lambda_{p+1},\ldots,\lambda_n$ 都为零。改用 $AA^{\dagger}$ 得到同一列奇异值。后两点见 `thm.svd`。

方阵的奇异值一般不是特征值的绝对值。例如 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 的特征值全为零，而 $A^{\dagger}A=\operatorname{diag}(0,1)$，奇异值为 $1,0$。
