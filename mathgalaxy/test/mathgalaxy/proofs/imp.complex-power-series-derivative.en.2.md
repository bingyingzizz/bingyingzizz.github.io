# imp.complex-power-series-derivative · implication · draft translation

Take $0<|h|<r-|w|$ and put $v=w+h$; then $|v|<r$. Applying the difference-of-powers factorization twice for $n\ge2$ yields
$$\frac{v^n-w^n}{h}-nw^{n-1}=\sum_{k=1}^{n-1}w^{n-1-k}\sum_{j=0}^{k-1}v^j w^{k-1-j}h.$$
The right side has $n(n-1)/2$ terms. By multiplicativity of modulus, each term has modulus at most $r^{n-2}|h|$. The difference-quotient errors of the constant and linear terms are zero. Apply the triangle inequality for modulus to finite partial sums, then fix $h$ and let the truncation index tend to infinity. Since both terms in the numerator and the derivative series converge, and the change in modulus is bounded by the modulus of the difference, we obtain


> continued in proofs/imp.complex-power-series-derivative.en.3.md
