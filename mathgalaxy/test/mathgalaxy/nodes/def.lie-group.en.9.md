# Lie Group　`def.lie-group`
English entry · root `../`
[in graph](../#n=def.lie-group)　·　[Chinese page (authoritative)](./def.lie-group.md)

**Why $\operatorname{O}(n)$ is a manifold:** Let $F$ map all real matrices of order $n$ into the space of real symmetric matrices. The orthogonal group is the zero set of $F(A) = A^{\mathsf{T}}A - I$; $\mathrm{d}F_{A}(B) = A^{\mathsf{T}}B + B^{\mathsf{T}}A$ is surjective on $F^{-1}(0)$ (given symmetric $S$, take $B = AS/2$), so by `thm.regular-level-set`, $\dim = n^{2} - n(n+1)/2 = n(n-1)/2$.

Products and inverses of orthogonal matrices remain orthogonal. $\operatorname{O}(n)$ is an embedded submanifold, and multiplication and inversion of $\operatorname{GL}(n,\mathbb{R})$ restrict to smooth maps on it, so it is a Lie group.

> continued in nodes/def.lie-group.en.10.md
