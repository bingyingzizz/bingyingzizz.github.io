# 在复数域上分解并比较系数
`imp.derived-charpoly-splits` · 推出 · strong 边 · 根 `../`

`thm.fundamental-algebra` 代数基本定理 + `prop.char-poly-basic` 特征多项式的系数与根 → `prop.char-poly-splits` 复特征多项式的分解与根的和、积

零维时特征多项式为 $1$，迹为零、行列式为一，分别对应空和与空积。以下设 $V$ 是 $n>0$ 维复向量空间，$A$ 为 $T$ 在一组基下的矩阵。特征多项式 $\chi_T(x)=\det(xI_n-A)$ 是 $\mathbb C[x]$ 中的 $n$ 次首一多项式。

**由代数基本定理。** $\mathbb{C}$ 是代数闭域，$\mathbb{C}[x]$ 中不可约多项式恰好是一次多项式，所以 $\chi_T$ 在 $\mathbb{C}[x]$ 里分解成 $n$ 个一次因子：

$$\chi_T(x) = (x-\lambda_1)(x-\lambda_2)\cdots(x-\lambda_n), \qquad \lambda_j \in \mathbb{C},$$

> 续见 proofs/imp.derived-charpoly-splits.2.md
