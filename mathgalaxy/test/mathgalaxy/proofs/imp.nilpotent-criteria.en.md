# imp.nilpotent-criteria · implication · reviewed translation

def.nilpotent + thm.algebraic-closure-exists + def.determinant + prop.char-poly-basic + thm.cayley-hamilton ⇒ prop.nilpotent-criteria

Test roots in the algebraic closure and then compare coefficients over the base field

Choose an algebraic closure of the base field and regard the matrix of $T$ as a matrix over this extension. The permutation expansion of the determinant involves only sums and products of base-field coefficients, so the characteristic polynomial is unchanged by scalar extension.

If $T^s=0$, the matrix identity still holds over the extension. For a nonzero eigenvector $v$, we have $0=T^sv=\lambda^sv$, hence $\lambda=0$.

> continued in proofs/imp.nilpotent-criteria.en.2.md
