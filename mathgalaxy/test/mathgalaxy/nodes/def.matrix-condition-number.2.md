# 矩阵条件数　`def.matrix-condition-number`　·　续页（第 2 页）
[在星图里打开](../#n=def.matrix-condition-number)　·　第 1 页 [nodes/def.matrix-condition-number.md](./def.matrix-condition-number.md)

## 陈述（续）
设 $n\ge1$，$A$ 是 $n$ 阶实或复方阵。对定义域和值域采用同一个向量范数，矩阵采用对应的从属范数。如果 $A$ 可逆，其**矩阵条件数**定义为
$$\kappa(A)=\|A\|\|A^{-1}\|.$$
如果 $A$ 不可逆，约定 $\kappa(A)=+\infty$。

对 $m\ge n\ge1$ 的实或复 $m\times n$ 矩阵，定义欧氏范数下的**谱条件数**为
$$\kappa_2(A)=\begin{cases}\|A\|_2\|A^+\|_2,&\operatorname{rank}A=n,\\+\infty,&\operatorname{rank}A<n.\end{cases}$$
这里 $A^+$ 是 Moore–Penrose 伪逆。

> 续见 [nodes/def.matrix-condition-number.3.md](./def.matrix-condition-number.3.md)
