# imp.nt-chebyshev · implication · draft translation

**Upper bound.** By `lem.primorial-bound`, $\theta(x)\le x\log4$. Now count primes. The number of primes at most $\sqrt x$ cannot exceed $\sqrt{x}$. Each prime with $\sqrt{x} < p \le x$ satisfies $\log p \ge \tfrac12\log x$, so the number of such $p$ is at most $2(\theta(x)-\theta(\sqrt{x}))/\log x$. Thus for real $x\ge2$,
$$\pi(x) \le \sqrt{x} + \frac{2\theta(x)}{\log x} \le \sqrt{x} + \frac{4x\log 2}{\log x}.$$
For $x\ge16$ we have $\log x\le\sqrt x$, so $\sqrt x\le x/\log x$, and hence $\pi(x)\le(1+4\log2)x/\log x<6x/\log x$.

> continued in proofs/imp.nt-chebyshev.en.5.md
