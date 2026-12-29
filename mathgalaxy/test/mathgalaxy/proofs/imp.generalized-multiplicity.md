# 把稳定核和稳定像分开计算特征多项式
`imp.generalized-multiplicity` · 推出 · strong 边 · 根 `../`

`prop.fitting-decomposition` Fitting 分解 + `def.generalized-eigenvector` 广义特征向量 + `prop.nilpotent-criteria` 幂零算子的特征多项式判据 + `prop.char-poly-basic` 特征多项式的系数与根 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `prop.generalized-multiplicity` 广义特征子空间的维数与核的稳定

把底域 $K$ 看成自身上的代数，以数乘作用在 $V$ 上。$N=T-\lambda I$ 与数乘交换，故可用 Fitting 分解。由广义特征子空间的定义，稳定核 $\bigcup_{j\ge1}\ker N^j$ 就是 $G_\lambda$。记稳定像为 $H$，则 $V=G_\lambda\oplus H$，$N$ 在第一项上幂零，在第二项上可逆。两项都对 $N$ 和 $T=N+\lambda I$ 不变。

> 续见 proofs/imp.generalized-multiplicity.2.md
