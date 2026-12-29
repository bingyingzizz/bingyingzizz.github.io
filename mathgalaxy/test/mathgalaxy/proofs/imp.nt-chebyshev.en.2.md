# imp.nt-chebyshev · implication · draft translation

**Lower bound.** For an integer $n \ge 1$ let $N := \binom{2n}{n}$. In the sum $\sum_{k=0}^{2n}\binom{2n}{k} = 4^{n}$, the coefficient $\binom{2n}{n}$ is the largest term: the ratio of successive terms is $(2n-k)/(k+1)$, which exceeds one for $k<n$ and is less than one thereafter. Thus
$$\frac{4^{n}}{2n+1} \le N \le 4^{n}.$$
On the other hand, all prime factors of $N$ divide $(2n)!$ and hence are at most $2n$. By `lem.central-binomial-valuation`, each prime $p$ satisfies $p^{\operatorname{ord}_p(N)} \le 2n$. By the fundamental theorem of arithmetic, multiplying the prime-power contributions over all primes up to this bound gives
$$N = \prod_{p \le 2n} p^{\operatorname{ord}_p(N)} \le (2n)^{\pi(2n)}.$$
Combine this wit

> continued in proofs/imp.nt-chebyshev.en.3.md
