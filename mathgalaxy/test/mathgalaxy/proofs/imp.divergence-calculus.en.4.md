# imp.divergence-calculus · implication · draft translation

**Expression via the connection.** In the positive-dimensional case use the coordinate formula for the Levi-Civita connection in `prop.levi-civita-christoffel-formula`. By the symmetry of the inverse metric matrix, the first and third terms in the sum cancel, so $\sum_i\Gamma^i_{ij}=\frac12\sum_{i,\ell}g^{i\ell}\partial_jg_{i\ell}$. Differentiating the determinant of $G=(g_{i\ell})$ row by row using multilinearity, each term is the corresponding cofactor times $\partial_jg_{i\ell}$; by the classical adjugate identity $\operatorname{adj}G=(\det G)G^{-1}$, one gets $\partial_j\det G=(\det G)\sum_{i,\ell}g^{i\ell}\partial_jg_{i\ell}$. Hence $w^{-1}\partial_jw=\sum_i\Gamma^i_{ij}$. Taking

> continued in proofs/imp.divergence-calculus.en.5.md
