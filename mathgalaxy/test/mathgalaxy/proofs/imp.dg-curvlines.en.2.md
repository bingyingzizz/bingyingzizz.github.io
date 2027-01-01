# imp.dg-curvlines · implication · reviewed translation

Let $g,h$ be the matrices of the two fundamental forms in the basis $r_u,r_v$. By `prop.surface-curvature-coordinates`, the matrix of the shape operator is $g^{-1}h$. For a nonzero column vector $a=(\dot u,\dot v)^{\mathsf T}$, the tangent vector of the curve points in a principal direction if and only if there is $k$ with $ha=kga$. Since $g$ is positive definite, $ga\ne0$, so such a $k$ exists if and only if $ga$ and $ha$ are collinear. Expanding the determinant,
$$0=\det(ga,ha)=(E\dot u+F\dot v)(M\dot u+N\dot v)
 -(F\dot u+G\dot v)(L\dot u+M\dot v),$$
which is the differential equation of the lines of curvature.

> continued in proofs/imp.dg-curvlines.en.3.md
