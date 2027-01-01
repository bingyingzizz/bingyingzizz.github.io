# imp.complex-taylor · implication · reviewed translation

**Geometric series.** Since $\zeta$ lies on the circle and $z$ lies inside, we have $\left| \dfrac{z - a}{\zeta - a} \right| = \dfrac{|z - a|}{\rho} =: q < 1$, a bound which is independent of $\zeta$. Put $u=(z-a)/(\zeta-a)$. By $(1-u)\sum_{j=0}^N u^j=1-u^{N+1}$, the remainder $u^{N+1}/(1-u)$ has modulus at most $q^{N+1}/(1-q)$, which tends to zero. Thus

$$\frac{1}{\zeta - z} = \frac{1}{(\zeta - a) - (z - a)} = \frac{1}{\zeta - a}\cdot\frac{1}{1 - \frac{z - a}{\zeta - a}} = \sum_{n=0}^{\infty} \frac{(z - a)^n}{(\zeta - a)^{n+1}},$$

and the series on the right **converges uniformly** for $\zeta \in \partial B(a, \rho)$, with majorant $\sum q^n/\rho$.

> continued in proofs/imp.complex-taylor.en.3.md
