# imp.det-multiplicative · implication · draft translation

Every alternating $n$-linear function is a scalar multiple of $\det$: if $D(I) \ne 0$, then $D / D(I)$ is normalized and equals $\det$ by uniqueness. If $D(I) = 0$, then $D + \det$ is normalized, so uniqueness again gives $D = 0$. Therefore $D(B) = D(I)\det B$, that is, $\det(AB) = \det A \cdot \det B$.

**Transposition.** $\det A^{\mathsf{T}} = \sum_{\sigma} \operatorname{sgn}\sigma \prod_i a_{\sigma(i), i} = \sum_{\sigma} \operatorname{sgn}\sigma^{-1} \prod_k a_{k, \sigma^{-1}(k)} = \det A$.

**Scalar multiplication.** Applying linearity successively to the $n$ columns gives $\det(cA) = c^{n}\det A$.

> continued in proofs/imp.det-multiplicative.en.3.md
