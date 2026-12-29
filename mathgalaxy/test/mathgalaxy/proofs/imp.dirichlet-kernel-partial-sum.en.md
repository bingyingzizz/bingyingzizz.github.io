# imp.dirichlet-kernel-partial-sum · implication · draft translation

prop.circle-exponential-orthogonality + prop.complex-exp-polar + prop.exp-properties + prop.riemann-product ⇒ prop.dirichlet-kernel-partial-sum

Telescope the exponential sum and substitute in the periodic integral

By `prop.exp-properties` and `prop.complex-exp-polar`,
$$(e^{it/2}-e^{-it/2})D_N(t)=e^{i(N+1/2)t}-e^{-i(N+1/2)t}.$$
Factor $2i$ from both sides to obtain the sine quotient. If the denominator vanishes, then $e^{it/2}=e^{-it/2}$, so $e^{it}=1$, and each term in the sum is $1$. By `prop.circle-exponential-orthogonality` only zero frequency contributes to the average.

> continued in proofs/imp.dirichlet-kernel-partial-sum.en.2.md
