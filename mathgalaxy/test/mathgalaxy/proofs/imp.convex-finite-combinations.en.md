# imp.convex-finite-combinations · implication · reviewed translation

def.convex-set + def.convex-combination ⇒ prop.convex-finite-combinations

Separate the last term and normalize the other weights

Suppose $C$ is convex. Induct on the number $n$ of terms in a convex combination. A single term must have weight one. Assume the result for $n-1$ terms and take $x_1,\ldots,x_n\in C$ with nonnegative real weights $\lambda_i$ summing to one. Write $t=\lambda_n$.

If $t=1$, all other weights vanish and the result is $x_n$. If $t<1$, the first $n-1$ weights sum to $1-t>0$, so the induction hypothesis gives
$$y=\sum_{i=1}^{n-1}\frac{\lambda_i}{1-t}x_i\in C.$$
The original point is $(1-t)y+tx_n$, which belongs to $C$ by convexity.

> continued in proofs/imp.convex-finite-combinations.en.2.md
