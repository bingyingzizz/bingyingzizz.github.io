# imp.nt-newman · implication · draft translation

**Compute the Laplace transform.** Set $s=1+z$ with $\operatorname{Re}z>0$ and write $\sigma=\operatorname{Re}s>1$. By `prop.zeta-log-derivative`, $-\zeta'(s)/\zeta(s)=\sum_{n\ge2}\Lambda(n)n^{-s}$. Substitute $n^{-s}=s\int_n^\infty u^{-s-1}\,\mathrm du$. The sum of the terms for $n\le N$ is
$$s\int_1^\infty\Bigl(\sum_{n\le\min(N,u)}\Lambda(n)\Bigr)u^{-s-1}\,\mathrm du.$$
The absolute value of the integrand is bounded by $\psi(u)u^{-\sigma-1}$, which by $\psi(u)=O(u)$ is integrable on $[1,\infty)$. Let $N\to\infty$. Dominated convergence gives $-\zeta'(s)/\zeta(s)=s\int_1^\infty\psi(u)u^{-s-1}\,\mathrm du$. Substitution of $u=e^t$ now yields


> continued in proofs/imp.nt-newman.en.3.md
