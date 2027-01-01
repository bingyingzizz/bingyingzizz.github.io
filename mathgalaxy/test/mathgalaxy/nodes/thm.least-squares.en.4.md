# Least Squares　`thm.least-squares`
English entry · root `../`
[in graph](../#n=thm.least-squares)　·　[Chinese page (authoritative)](./thm.least-squares.md)

## Statement · **reviewed**
Suppose $A\in M_{m\times n}(\mathbb K)$ has full column rank, $m\ge n\ge1$, where $\mathbb K=\mathbb R$ or $\mathbb C$, and $b\in\mathbb K^m$. There is a unique vector minimizing $\|Ax-b\|_2$, denoted by $x_0$. It satisfies the normal equations
$$A^{\dagger}Ax_0=A^{\dagger}b.$$
The Gram matrix of the columns, $A^{\dagger}A$, is positive definite, so $x_0=(A^{\dagger}A)^{-1}A^{\dagger}b$. The fitted vector $Ax_0$ is the orthogonal projection of $b$ onto the column space.

> continued in nodes/thm.least-squares.en.5.md
