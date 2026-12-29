# 最小二乘　`prop.least-squares-general`　·　续页（第 2 页）
[在星图里打开](../#n=prop.least-squares-general)　·　第 1 页 [nodes/prop.least-squares-general.md](./prop.least-squares-general.md)

## 陈述（续）
设 $A\in M_{m\times n}(\mathbb K)$，$m,n\ge1$，$\mathbb K=\mathbb R$ 或 $\mathbb C$，$b\in\mathbb K^m$，记列空间 $U=\operatorname{Col}(A)$。不要求列满秩。使 $\|Ax-b\|_2$ 最小的向量总存在，且向量 $x$ 是最小二乘解、满足 $Ax=P_Ub$、满足
$$A^{\dagger}Ax=A^{\dagger}b$$
这三个条件彼此等价。
其中 $P_U$ 是到 $U$ 的正交投影，末式称为**法方程**。拟合向量 $P_Ub$ 唯一；若取任一最小二乘解 $x_0$，全部解为
$$x_0+\ker A=\{x_0+v:Av=0\}.$$
解向量唯一当且仅当 $A$ 列满秩。

> 续见 [nodes/prop.least-squares-general.3.md](./prop.least-squares-general.3.md)
