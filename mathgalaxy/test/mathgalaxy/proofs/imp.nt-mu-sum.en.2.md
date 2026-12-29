# imp.nt-mu-sum · implication · draft translation

For $n > 1$, the fundamental theorem of arithmetic gives the unique factorization $n = p_{1}^{e_{1}}\cdots p_{r}^{e_{r}}$ with $r \ge 1$. We have $\mu(d) \ne 0$ only when $d$ is a product of **distinct** primes, so

$$\sum_{d \mid n}\mu(d) = \sum_{S \subseteq \{1,\cdots,r\}} (-1)^{\#S} = \sum_{k=0}^{r}\binom{r}{k}(-1)^{k} = (1-1)^{r} = 0 .$$

Alternatively, fix a prime factor $p_1$. Among the squarefree divisors not divisible by $p_1$, pair each $d$ with $p_1d$. The two contributions in each pair are opposites.

[Chinese original](./imp.nt-mu-sum.md)
