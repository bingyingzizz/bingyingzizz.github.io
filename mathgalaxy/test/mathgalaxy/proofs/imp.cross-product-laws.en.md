# imp.cross-product-laws · implication · draft translation

def.cross-product + prop.det-laplace + thm.det-multiplicative + thm.lagrange-identity + prop.gram-determinant + def.orthogonality + prop.orthonormal-coordinates + prop.unitary-matrix-criteria ⇒ prop.cross-product-laws

Expand the determinant along the third column and deduce the remaining identities

**Determinant characterization.** By `prop.det-laplace`, expansion along the third column gives:
$$\det(u,v,w)=(u_2v_3-u_3v_2)w_1+(u_3v_1-u_1v_3)w_2+(u_1v_2-u_2v_1)w_3=\langle u\times v,w\rangle.$$
If a vector $z$ also satisfies $\langle z,w\rangle=\det(u,v,w)$ for every $w$, then $z-u\times v$ is orthogonal to every vector, in particular to itself, so it is zero.

> continued in proofs/imp.cross-product-laws.en.2.md
