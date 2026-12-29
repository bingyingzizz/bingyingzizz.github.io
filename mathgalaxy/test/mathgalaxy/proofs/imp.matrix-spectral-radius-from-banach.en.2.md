# imp.matrix-spectral-radius-from-banach · implication (derived) · draft translation

Use the same vector norm on the domain and codomain to induce the matrix norm $p$. By `prop.matrix-spectrum-comparison`, the matrix space with norm $p$ is a unital complex Banach algebra whose spectral radius is the matrix spectral radius. Applying `thm.banach-spectral-radius` therefore gives similarity invariance, $\rho(A)\le p(A)$, $\lim_{k\to\infty}p(A^k)^{1/k}=\rho(A)$, and the equivalence of $A^k\to0$ and $\rho(A)<1$.
Let $N$ be any vector norm on the matrix space, with no submultiplicativity assumption. By `thm.norm-equiv-finite-dim` there are positive constants independent of $k$, denoted by $c,C$, such that
$$c\,p(A^k)\le N(A^k)\le C\,p(A^k).$$
Taking $k$-th roo

> continued in proofs/imp.matrix-spectral-radius-from-banach.en.3.md
