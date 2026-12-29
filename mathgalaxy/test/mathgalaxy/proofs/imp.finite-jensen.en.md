# imp.finite-jensen · implication · draft translation

def.convex-function + def.interval + thm.induction ⇒ thm.finite-jensen

Induction by combining the first several points

Induct on the number of points $n$. For $n=1$ the weight is one and equality holds. Suppose $n\ge2$ and the result holds for $n-1$ points. Set $t=\lambda_n$.

If $t=1$, all other weights vanish and both sides equal $f(x_n)$.

If $t<1$, dividing the first $n-1$ weights by $1-t$ gives nonnegative weights summing to one. By induction $y=\sum_{i<n}\lambda_i x_i/(1-t)\in I$ and $(1-t)f(y)\le\sum_{i<n}\lambda_i f(x_i)$. Since $I$ is an interval, $\sum_{i=1}^n\lambda_ix_i=(1-t)y+tx_n\in I$. By convexity,

$$f((1-t)y+tx_n)\le(1-t)f(y)+tf(x_n)\le\sum_{i=1}^n\lambda_i f(x_i).$$

∎

> continued in proofs/imp.finite-jensen.en.2.md
