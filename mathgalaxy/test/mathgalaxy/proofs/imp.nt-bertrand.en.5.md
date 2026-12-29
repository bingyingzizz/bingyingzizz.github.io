# imp.nt-bertrand · implication · draft translation

- $p \le \sqrt{2n}$: there are at most $\sqrt{2n}$ such primes. By the first assertion of the lemma each contributes $p^{\operatorname{ord}_p(N)} \le 2n$, giving a total contribution $\le (2n)^{\sqrt{2n}}$.
- $\sqrt{2n} < p \le 2n/3$: by the second assertion each satisfies $\operatorname{ord}_p(N) \le 1$, so by `lem.primorial-bound` their total contribution is $\le \prod_{p\le 2n/3}p < 4^{2n/3}$.

> continued in proofs/imp.nt-bertrand.en.6.md
