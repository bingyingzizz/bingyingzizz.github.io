# imp.transpose-laws · implication · reviewed translation

def.ring + def.matrix-operations + def.transpose + def.invertible-matrix ⇒ prop.transpose-laws

Compare the first and second indices

Exchanging indices leaves entrywise linear combinations unchanged, and exchanging them twice restores the original indices. For matrix products, use commutativity of the coefficient ring to interchange the two factors in each term, yielding $(AB)_{ji}=\sum_k A_{jk}B_{ki}=\sum_k(B^{\mathsf T})_{ik}(A^{\mathsf T})_{kj}$. Applying the product formula to $A^{-1}A=AA^{-1}=I$ shows that the products of $(A^{-1})^{\mathsf T}$ and $A^{\mathsf T}$ in both orders equal $I$.

[Chinese original](./imp.transpose-laws.md)
