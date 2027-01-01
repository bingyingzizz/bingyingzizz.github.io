# 列满秩最小二乘　`thm.least-squares`　·　续页（第 3 页）
[在星图里打开](../#n=thm.least-squares)　·　第 1 页 [nodes/thm.least-squares.md](./thm.least-squares.md)　·　上一页 [nodes/thm.least-squares.2.md](./thm.least-squares.2.md)

## 陈述（续）
设 $A\in M_{m\times n}(\mathbb K)$ 列满秩，$m\ge n\ge1$，$\mathbb K=\mathbb R$ 或 $\mathbb C$，$b\in\mathbb K^m$。使 $\|Ax-b\|_2$ 最小的向量 $x_0$ 唯一。它满足法方程
$$A^{\dagger}Ax_0=A^{\dagger}b.$$
列向量的 Gram 矩阵 $A^{\dagger}A$ 正定，因而 $x_0=(A^{\dagger}A)^{-1}A^{\dagger}b$。拟合向量 $Ax_0$ 是 $b$ 到列空间的正交投影。

> 续见 [nodes/thm.least-squares.4.md](./thm.least-squares.4.md)
