# imp.nt-newman · implication · draft translation

**Return to counting primes.** By `lem.psi-theta-asymptotic`, $\psi(x)\sim x$ is equivalent to $\theta(x)\sim x$. By `lem.theta-pi-equivalence` the latter is equivalent to $\pi(x)\sim x/\log x$. Thus all three asymptotic formulas hold.

**The $n$th prime.** Suppose $\pi(x)\sim x/\log x$. Substituting $x=p_n$ gives $n\sim p_n/\log p_n$, and taking logarithms yields $\log n\sim\log p_n$, so $p_n\sim n\log n$. Conversely, if the last formula holds, then $p_{n+1}/p_n\to1$. Set $n=\pi(x)$. From $p_n\le x<p_{n+1}$ we get $x\sim n\log n$, so $\log x\sim\log n$ and hence $\pi(x)\sim x/\log x$. ∎

[Chinese original](./imp.nt-newman.md)
