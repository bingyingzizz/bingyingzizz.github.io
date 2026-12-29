# imp.dg-curvlines · implication · draft translation

Let $g,h$ be the matrices of the two fundamental forms in the basis $r_u,r_v$. By `prop.surface-curvature-coordinates`, the shape operator matrix is $g^{-1}h$. For a nonzero column vector $a=(\dot u,\dot v)^{\mathsf T}$, the tangent vector to a curve is in a principal direction if and only if there exists $k$ such that $ha=kga$. Since $g$ is positive definite, $ga\ne0$, so such a $k$ exists precisely when $ga$ and $ha$ are collinear. Expanding the determinant,
$$0=\det(ga,ha)=(E\dot u+F\dot v)(M\dot u+N\dot v)
 -(F\dot u+G\dot v)(L\dot u+M\dot v),$$
gives the differential equation of the lines of curvature.

If $F=M=0$, then $g^{-1}h$ is diagonal with diagonal entries $L/E,N/G$. Both coordinate directions are principal.

> continued in proofs/imp.dg-curvlines.en.3.md
