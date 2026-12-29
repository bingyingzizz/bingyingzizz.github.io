# 用其余因子消掉其他分量
`imp.primary-decomposition` · 推出 · strong 边 · 根 `../`

`prop.generalized-multiplicity` 广义特征子空间的维数与核的稳定 + `prop.char-poly-basic` 特征多项式的系数与根 → `thm.primary-decomposition` 根子空间分解

在第 $i$ 项上记 $N=T-\lambda_i I$，有 $N^{m_i}=0$。对 $j\ne i$，置 $c=\lambda_i-\lambda_j\ne0$。此时 $T-\lambda_j I=cI+N$，其逆为 $c^{-1}\sum_{k=0}^{m_i-1}(-N/c)^k$，相乘后只余恒等项。因此 $P_i$ 在这一项上可逆，$v_i=0$。这就证明和是直和。各维数之和为特征多项式的次数，即全空间维数，故直和已经穷尽全空间。零维时取空直和。

> 把上述各个逆的有限和作为多项式在整个空间上求值，将对应于每个 $j\ne i$ 的逆多项式算子取 $m_j$ 次幂，再把这些幂的积记为 $Q_i$。于是 $Q_iP_i$ 在第 $i$ 项上是恒等映射，在其余项上为零，正是沿其余各项投影到第 $i$ 项的算子。
