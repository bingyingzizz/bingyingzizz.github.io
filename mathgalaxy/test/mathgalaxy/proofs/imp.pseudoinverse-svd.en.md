# imp.pseudoinverse-svd · implication · draft translation

def.pseudoinverse + thm.svd + prop.conjugate-transpose-laws ⇒ prop.pseudoinverse-svd

Construction by diagonalization and uniqueness using self-adjoint products

Write the singular value decomposition $A=U\Sigma V^{\dagger}$ and put $B=V\Sigma^+U^{\dagger}$. Then $AB$ and $BA$ are obtained, respectively, by unitary similarity transformations using $U$ and $V$ of real diagonal matrices with entries only zero or one, so both are self-adjoint. Multiplying the individual diagonal entries gives $\Sigma\Sigma^+\Sigma=\Sigma$ and $\Sigma^+\Sigma\Sigma^+=\Sigma^+$, hence $ABA=A$ and $BAB=B$, including the case of the zero matrix.

> continued in proofs/imp.pseudoinverse-svd.en.2.md
