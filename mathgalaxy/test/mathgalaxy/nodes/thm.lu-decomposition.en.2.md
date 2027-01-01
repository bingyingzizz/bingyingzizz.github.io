# LU Decomposition　`thm.lu-decomposition`
English entry · root `../`
[in graph](../#n=thm.lu-decomposition)　·　[Chinese page (authoritative)](./thm.lu-decomposition.md)

For every invertible matrix $A$, there exists a permutation matrix $P$ such that $PA=LU$, with the triangular factors satisfying the above conditions. Once such a permutation $P$ is fixed, $L,U$ are unique.

## Notes · **reviewed**
For example, $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ is invertible, but its first pivot is zero, so the two rows must first be interchanged. Once $PA=LU$ is fixed, solving $Ax=b$ requires only solving $Ly=Pb$ and then $Ux=y$. The two factors can be reused for a different right-hand side.

> continued in nodes/thm.lu-decomposition.en.3.md
