# imp.cross-product-laws · implication · draft translation

**Linearity, antisymmetry and orthogonality.** Each term of the coordinate formula is linear in $u$ and in $v$, and exchanging $u,v$ changes the sign of every term. Also $\det(u,v,u)=\det(u,v,v)=0$ because two columns coincide, hence $u\times v$ is orthogonal to $u,v$.

**Length.** The sum of squared coordinates is the sum of the squares of three minors of order two; by `thm.lagrange-identity` this equals $\|u\|^2\|v\|^2-\langle u,v\rangle^2$. This is the determinant of the Gram matrix of $u,v$, and by `prop.gram-determinant` it vanishes precisely when $u,v$ are linearly dependent.

> continued in proofs/imp.cross-product-laws.en.3.md
