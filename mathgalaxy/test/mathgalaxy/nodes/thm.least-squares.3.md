# 列满秩最小二乘　`thm.least-squares`　·　续页（第 3 页）
[在星图里打开](../#n=thm.least-squares)　·　第 1 页 [nodes/thm.least-squares.md](./thm.least-squares.md)　·　上一页 [nodes/thm.least-squares.2.md](./thm.least-squares.2.md)

## English abstract · **draft** · machine-drafted, pending author review; Chinese is authoritative（续）
Suppose $A\in M_{m\times n}(\mathbb K)$ has full column rank, $m\ge n\ge1$, where $\mathbb K=\mathbb R$ or $\mathbb C$, and $b\in\mathbb K^m$. There is a unique vector minimizing $\|Ax-b\|_2$, denoted by $x_0$. It satisfies the normal equations
$$A^{\dagger}Ax_0=A^{\dagger}b.$$
The Gram matrix of the columns, $A^{\dagger}A$, is positive definite, so $x_0=(A^{\dagger}A)^{-1}A^{\dagger}b$. The fitted vector $Ax_0$ is the orthogonal projection of $b$ onto the column space.
The normal equations require the residual to be orthogonal to every column. The thin QR deco

> 续见 [nodes/thm.least-squares.4.md](./thm.least-squares.4.md)
