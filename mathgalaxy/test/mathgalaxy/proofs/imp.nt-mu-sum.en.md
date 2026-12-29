# imp.nt-mu-sum · implication · draft translation

thm.binomial + def.dirichlet-convolution + def.multiplicative-function + def.mobius-function + thm.fundamental-arithmetic + prop.binomial-coefficient-laws ⇒ thm.mu-sum

$\sum_{d\mid n}\mu(d) = [n=1]$ by the binomial theorem

Coprime integers have disjoint sets of prime factors. If either is divisible by a prime square, both the value at their product and the product of their values are zero. If both are squarefree, the numbers of distinct prime factors add, so the signs multiply. Thus $\mu$ is multiplicative, but $\mu(4)=0\ne\mu(2)^2$. By the definition of convolution, the required sum is $(\mu*\mathbf1)(n)$.

For $n = 1$ there is only the divisor $d = 1$, so the sum is $1$.

> continued in proofs/imp.nt-mu-sum.en.2.md
