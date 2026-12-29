# imp.sylvester · implication · reviewed translation

prop.positive-spectrum + prop.char-poly-splits + prop.det-invertible + thm.det-exists-unique + prop.det-laplace ⇒ thm.sylvester-criterion

Complete the square successively using the leading principal minors

If $A$ is positive definite, take any principal submatrix; padding a vector with zeros in the unselected coordinates shows that the restriction is still positive definite. By the spectral criterion for positive definiteness, all its eigenvalues are positive. By the eigenvalue product formula its determinant is their product (a real matrix may also be regarded as complex), so every principal minor is positive, in particular each $D_k>0$.

> continued in proofs/imp.sylvester.en.2.md
