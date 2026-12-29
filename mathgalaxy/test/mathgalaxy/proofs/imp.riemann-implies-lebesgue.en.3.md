# imp.riemann-implies-lebesgue · implication · reviewed translation

Suppose $a<b$ and take any partition $P$. On each closed subinterval take the infimum and supremum of $f$, and use these two sets of constants to define step functions $\varphi,\psi$, respectively. Assign each common endpoint to just one of its two adjacent pieces. Then $\varphi\le f\le\psi$ everywhere. Summing the values weighted by the lengths of the pieces gives the lower and upper sums as the respective Lebesgue integrals of the two step functions. By monotonicity of integration,
$$L(f,P)\le\int_{[a,b]} f\,\mathrm dm\le U(f,P).$$
Take the supremum on the left and the infimum on the right. By the Darboux criterion both equal the Riemann integral, so the two integrals agree. If $a=b$, both are zero.

> continued in proofs/imp.riemann-implies-lebesgue.en.4.md
