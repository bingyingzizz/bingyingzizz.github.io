# imp.singular-minmax · implication · draft translation

thm.courant-fischer + thm.svd ⇒ cor.singular-minmax

Apply the minimax principle to the squared norm

By singular value decomposition, the first $\min(m,n)$ eigenvalues of $A^{\dagger}A$, in order, are $\sigma_i^2$, and any remaining eigenvalues are zero. Apply the Courant–Fischer principle to $A^{\dagger}A$, whose Rayleigh quotient is exactly $\|Ax\|^2/\|x\|^2$. Since the square root is increasing on the nonnegative reals, it passes through the relevant minimum and maximum operations, yielding the formula.

[Chinese original](./imp.singular-minmax.md)
