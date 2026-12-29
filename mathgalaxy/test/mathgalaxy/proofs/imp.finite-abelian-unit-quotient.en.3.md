# imp.finite-abelian-unit-quotient · implication · draft translation

By `thm.crt`, the residue-class ring has a direct-product decomposition. An element of a direct product is invertible exactly when each coordinate is invertible, because inverses can be taken coordinatewise. Hence
$$(\mathbb Z/N\mathbb Z)^\times\cong\prod_i(\mathbb Z/p_i\mathbb Z)^\times.$$
By `thm.primitive-root-exists`, the $i$-th unit group has a generator of order $p_i-1$, denoted $g_i$. By `prop.cyclic-model`, the exponent of $g_i^k$ is uniquely determined by the element modulo $p_i-1$. Since $n_i\mid p_i-1$, the map $g_i^k\mapsto[k]_{n_i}$ is well-defined; addition of exponents gives a homomorphism, and $g_i$ maps to the generator $[1]_{n_i}$. Taking the direct product of

> continued in proofs/imp.finite-abelian-unit-quotient.en.4.md
