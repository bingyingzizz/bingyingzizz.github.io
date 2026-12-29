# imp.det-invertible · implication · draft translation

thm.det-multiplicative + prop.matrix-invertibility + thm.det-exists-unique ⇒ prop.det-invertible

Determine the determinant of a singular matrix from relations among its columns

If $A$ is invertible, multiplicativity of the determinant gives $\det A\det(A^{-1})=1$. Conversely, if $A$ is not invertible, the rank and kernel criteria for square matrices show that its columns are linearly dependent. Take a nontrivial relation and select a column whose coefficient is nonzero. Solve for that column as a linear combination of the others. Multilinearity in this column gives terms that all contain two identical columns, hence vanish by alternation. If the column is zero, linearity in that argument gives zero directly.

[Chinese original](./imp.det-invertible.md)
