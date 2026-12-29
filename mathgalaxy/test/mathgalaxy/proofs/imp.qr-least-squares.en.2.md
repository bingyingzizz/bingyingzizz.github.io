# imp.qr-least-squares · implication (derived) · draft translation

By the Pythagorean theorem, $\|b-Ax\|_2^2=\|b-Ax_0\|_2^2+\|A(x-x_0)\|_2^2$. Full column rank ensures that the second term is zero exactly when $x=x_0$. Also $A^{\dagger}A=R^{\dagger}R$, whose quadratic form on a nonzero $x$ is $\|Rx\|_2^2>0$. Hence the Gram matrix is positive definite. The conjugate transpose of $R$ is lower triangular with nonzero diagonal entries, and forward substitution shows it too is invertible; their product is therefore invertible. Multiplying the back-substitution equation on the left by $R^{\dagger}$ gives the normal equations, and multiplying on the left by $(A^{\dagger}A)^{-1}$ yields the explicit solution.

[Chinese original](./imp.qr-least-squares.md)
