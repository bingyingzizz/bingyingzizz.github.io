# imp.derived-charpoly-splits · implication · draft translation

$$\chi_T(x) = (x-\lambda_1)(x-\lambda_2)\cdots(x-\lambda_n), \qquad \lambda_j \in \mathbb{C},$$

Repeated roots are counted with multiplicity. The roots are exactly the eigenvalues of $T$, and their multiplicities are **algebraic multiplicities**. Thus $T$ has exactly $n$ eigenvalues over $\mathbb{C}$, counting multiplicity.

By `prop.char-poly-basic` the next-to-leading coefficient is minus the trace and the constant term is $(-1)^n\det T$. Comparing coefficients in the factorization gives $\sum_j \lambda_j = \operatorname{tr}T$, $\prod_j \lambda_j = \det T$, i.e. trace equals the sum of eigenvalues and determinant equals their product, without solving for the eigenvalues. ∎

> continued in proofs/imp.derived-charpoly-splits.en.3.md
