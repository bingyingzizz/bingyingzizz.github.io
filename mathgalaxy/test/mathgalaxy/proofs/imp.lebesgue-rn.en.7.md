# imp.lebesgue-rn · implication · draft translation

Because $B_j$ are pairwise disjoint and $f_j$ vanishes outside $B_j$, $f$ equals $f_j$ on $B_j$.

Then $\nu(E) = \sum_j \nu_j(E) = \sum_j \bigl( \lambda_j(E) + \int_{E \cap B_j} f_j\,d\mu \bigr) = \lambda(E) + \int_E f\,d\mu$. Singularity: $\lambda_j \perp \mu_j$ gives $X = E_j \sqcup F_j$, $\lambda_j(E_j) = 0$ and $\mu_j(F_j) = 0$. Put $F := \bigcup_j (F_j \cap B_j)$, so $\mu(F) = \sum_j \mu(F_j \cap B_j) = \sum_j \mu_j(F_j) = 0$ and $\lambda(F^c) = \sum_j \lambda_j(F^c) = \sum_j \lambda_j(F^c \cap B_j) = \sum_j \lambda_j(E_j \cap B_j) = 0$, hence $\lambda \perp \mu$. $\lambda$ and $f\,d\mu$ are finite on each $B_j$, so $\sigma$-finite.

> continued in proofs/imp.lebesgue-rn.en.8.md
