# 特征多项式　`def.char-poly`　·　续页（第 2 页）
[在星图里打开](../#n=def.char-poly)　·　第 1 页 [nodes/def.char-poly.md](./def.char-poly.md)

## 陈述（续）
设 $V$ 是域 $K$ 上的向量空间，$T : V \to V$ 线性、$\dim V = n < \infty$。当 $n>0$ 时，任取一组有序基把 $T$ 写成矩阵 $A$，定义

$$\chi_T(x) := \det(x\,I_n - A) \in K[x]$$

这称为 $T$ 的**特征多项式**。零维时约定 $\chi_T=1$。对方阵 $A$ 也记 $\chi_A(x)=\det(xI-A)$。若 $\lambda\in K$ 是 $\chi_T$ 的根，则它作为根的重数称为它的**代数重数**。这些根恰是 $T$ 的特征值，见 `prop.char-poly-basic`。

> 续见 [nodes/def.char-poly.3.md](./def.char-poly.3.md)
