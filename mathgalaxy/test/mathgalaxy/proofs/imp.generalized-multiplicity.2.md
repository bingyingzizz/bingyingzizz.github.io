# 把稳定核和稳定像分开计算特征多项式
`imp.generalized-multiplicity` · 推出 · strong 边 · 根 `../`

`prop.fitting-decomposition` Fitting 分解 + `def.generalized-eigenvector` 广义特征向量 + `prop.nilpotent-criteria` 幂零算子的特征多项式判据 + `prop.char-poly-basic` 特征多项式的系数与根 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `prop.generalized-multiplicity` 广义特征子空间的维数与核的稳定

设 $d=\dim G_\lambda$。因 $\lambda$ 是特征值，$d\ge1$。由幂零算子的特征多项式判据，$N$ 在第一项上的特征多项式为 $x^d$，故 $T$ 在其上的特征多项式为 $(x-\lambda)^d$。若 $H$ 非零，由特征多项式的根判据，$T$ 在 $H$ 上的特征多项式在 $\lambda$ 处非零。按直和取基，由分块三角矩阵的行列式公式，特征多项式是两块的乘积。若 $H=0$，则只取第一块。因此 $m=d$。再用幂零判据知 $N^m$ 在 $G_\lambda$ 上为零，故 $G_\lambda\subseteq\ker N^m$，反向包含由定义成立。
