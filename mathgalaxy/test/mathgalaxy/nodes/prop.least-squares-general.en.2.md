# Least squares, orthogonal projection and normal equations for real or complex matrices of arbitrary rank　`prop.least-squares-general`
English entry · root `../`
[in graph](../#n=prop.least-squares-general)　·　[Chinese page (authoritative)](./prop.least-squares-general.md)

## Statement · **reviewed**
Let $A\in M_{m\times n}(\mathbb K)$, $m,n\ge1$, where $\mathbb K=\mathbb R$ or $\mathbb C$, and $b\in\mathbb K^m$. Write $U=\operatorname{Col}(A)$ for the column space. Full column rank is not assumed. There always exists a vector minimizing $\|Ax-b\|_2$. For a vector $x$, the following three conditions are equivalent: it is a least-squares solution; it satisfies $Ax=P_Ub$; it satisfies
$$A^{\dagger}Ax=A^{\dagger}b$$
Here $P_U$ is the orthogonal projection onto $U$, and the last ident

> continued in nodes/prop.least-squares-general.en.3.md
