# imp.det-laplace · implication · draft translation

$$\det A = \sum_{j} a_{ij}\,(-1)^{i+j} \sum_{\tau \in S_{n-1}} \operatorname{sgn}\tau \prod_{m} (A_{ij})_{m,\tau(m)} = \sum_{j} a_{ij} C_{ij}.$$

**Column expansion.** In the permutation sum for the transpose, reindex by inverse permutations. Since $\operatorname{sgn}(\sigma^{-1})=\operatorname{sgn}(\sigma)$ and the coefficient ring is commutative, we obtain $\det A^{\mathsf T}=\det A$. Applying the row expansion just proved to the transpose gives the column expansion of the original matrix.

> continued in proofs/imp.det-laplace.en.4.md
