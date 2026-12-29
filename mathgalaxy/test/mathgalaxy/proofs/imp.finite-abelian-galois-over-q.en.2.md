# imp.finite-abelian-galois-over-q · implication · draft translation

By `prop.finite-abelian-unit-quotient`, choose a positive integer $N$ and a surjective homomorphism $u:(\mathbb Z/N\mathbb Z)^\times\twoheadrightarrow A$. Choose a primitive $N$th root of unity $\zeta_N$, and set $L=\mathbb Q(\zeta_N)$. By `cor.cyclotomic-galois-group`, $L/\mathbb Q$ is finite Galois, and there is an isomorphism
$$\theta:(\mathbb Z/N\mathbb Z)^\times\xrightarrow{\sim}\operatorname{Gal}(L/\mathbb Q),\qquad [a]\mapsto(\zeta_N\mapsto\zeta_N^a).$$
Hence $\pi=u\circ\theta^{-1}$ is a surjective homomorphism from this Galois group to $A$. By `prop.galois-quotient-realization`, the required subfield is $E=L^{\ker\pi}$. When $N=1$ we have $L=E=\mathbb Q$, which cov

> continued in proofs/imp.finite-abelian-galois-over-q.en.3.md
