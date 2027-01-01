# imp.moderate-decrease-integrable · implication · reviewed translation

On any finite closed interval the real part, imaginary part, and modulus of $f$ are continuous and bounded by $A$, so each is Riemann integrable. For $|x|\ge1$, $|f(x)|\le A/x^2$. Using `thm.ftc-riemann-part2` and the primitive $-A/x$, the integral of this bound over $[1,R]$ and $[-R,-1]$ is $A(1-1/R)$ in both intervals. By `prop.improper-comparison`, the improper integrals of $|f|$ converge at each tail. Apply the absolute convergence criterion separately to the real and imaginary parts to obtain the one-sided integrals. Since both one-sided integrals have limits, the symmetric truncations converge to their sum. ∎

[Chinese original](./imp.moderate-decrease-integrable.md)
