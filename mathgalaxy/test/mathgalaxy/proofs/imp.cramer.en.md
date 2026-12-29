# imp.cramer · implication · draft translation

prop.adjugate-identity + prop.det-laplace ⇒ thm.cramer

Expand along the column replaced by the right-hand side

Since $\det A$ is nonzero, the classical adjugate identity shows that $A$ is invertible, so the unique solution is $x=A^{-1}b$. Its component at position $j$ is

$$x_j=\frac{\sum_i C_{ij}b_i}{\det A}.$$

Replacing column $j$ with $b$ leaves the cofactors at positions in that column unchanged, because this column is deleted in computing them. By Laplace expansion, the numerator is exactly $\det A_j$.

[Chinese original](./imp.cramer.md)
