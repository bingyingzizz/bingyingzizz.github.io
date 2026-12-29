# imp.lagrange-identity-proof · implication · draft translation

prop.gram-coordinates + def.determinant ⇒ thm.lagrange-identity

Lagrange’s identity by expanding squared area in coordinates

By symmetry of the real inner product, expanding the second-order Gram determinant of $u,w$ gives $\|u\|^2\|w\|^2-\langle u,w\rangle^2$. By the coordinate formula for Gram matrices, in the stated orthonormal basis $\langle u,w\rangle=\sum_i u_iw_i$, and the squared norms are sums of coordinate squares. Thus the difference is

$$\sum_{i,j=1}^n(u_i^2w_j^2-u_iw_iu_jw_j)=\sum_{i<j}(u_i^2w_j^2+u_j^2w_i^2-2u_iw_iu_jw_j)=\sum_{i<j}(u_iw_j-u_jw_i)^2.$$

> continued in proofs/imp.lagrange-identity-proof.en.2.md
