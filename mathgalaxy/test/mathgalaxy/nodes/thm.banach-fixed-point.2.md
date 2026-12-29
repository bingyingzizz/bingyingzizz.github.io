# 压缩映射原理　`thm.banach-fixed-point`　·　续页（第 2 页）
[在星图里打开](../#n=thm.banach-fixed-point)　·　第 1 页 [nodes/thm.banach-fixed-point.md](./thm.banach-fixed-point.md)

## 陈述（续）
设 $(X, d)$ 是**非空**的**完备**度量空间，$T : X \to X$ 是以 $q < 1$ 为系数的压缩映射。则

- $T$ 有**唯一**不动点 $x^{\ast} \in X$（即 $Tx^{\ast} = x^{\ast}$）；
- 对**任意**初值 $x_0 \in X$，迭代列 $x_{k+1} := T x_k$ 收敛到 $x^{\ast}$；
- 并有先验误差估计与后验误差估计，前者对 $k\ge0$ 成立，后者要求 $k\ge1$。约定 $q^0=1$。

$$d(x_k, x^{\ast}) \le \frac{q^{k}}{1 - q}\, d(x_0, x_1), \qquad d(x_k, x^{\ast}) \le \frac{q}{1 - q}\, d(x_k, x_{k-1})$$

> 续见 [nodes/thm.banach-fixed-point.3.md](./thm.banach-fixed-point.3.md)
