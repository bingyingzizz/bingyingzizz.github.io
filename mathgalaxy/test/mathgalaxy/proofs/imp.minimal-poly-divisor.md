# 先证整除，再把零化关系作用于特征向量
`imp.minimal-poly-divisor` · 推出 · strong 边 · 根 `../`

`thm.cayley-hamilton` Cayley–Hamilton 定理 + `prop.operator-minimal-polynomial` 算子极小多项式的存在唯一性与整除判据 + `prop.char-poly-basic` 特征多项式的系数与根 → `thm.minimal-poly-divisor` 极小多项式整除特征多项式

由 Cayley–Hamilton 定理和算子极小多项式的整除判据，$\mu_T\mid\chi_T$。特征多项式首一且次数为 $n$，故得到次数界。整除关系在任意扩域中仍成立，所以 $\mu_T$ 的根都是 $\chi_T$ 的根。

反过来，取矩阵 $A$ 表示 $T$，在含根 $\lambda$ 的扩域上看同一矩阵。行列式的置换公式仍给出原来的特征多项式。由特征多项式的根判据，存在特征向量 $v$ 满足 $Av=\lambda v$。矩阵等式 $\mu_T(A)=0$ 扩域后仍成立，故 $0=\mu_T(A)v=\mu_T(\lambda)v$，从而 $\mu_T(\lambda)=0$。

> 整除关系给出根集的一侧包含，反向则把零化关系作用到扩域后的特征向量上。
