# imp.nt-mobius-inversion · implication · draft translation

def.dirichlet-convolution + thm.mu-sum + prop.dirichlet-convolution-laws ⇒ thm.mobius-inversion

Inversion by reversing the sums so that only $n/m=1$ survives in the inner sum

In the notation of `def.dirichlet-convolution`, the left-hand identity is $g=\mathbf1*f$ and the right-hand identity is $f=\mu*g$. By associativity from `prop.dirichlet-convolution-laws` and the identity in `thm.mu-sum`, convolution with $\mathbf1$ and convolution with $\mu$ are inverse operations. Here is the term-by-term verification.

Suppose $g(n) = \sum_{d \mid n} f(d)$ for every $n$. We must prove $f(n) = \sum_{d\mid n}\mu(d)g(n/d)$.

Substitution gives

> continued in proofs/imp.nt-mobius-inversion.en.2.md
