# 测度　`def.measure`　·　续页（第 3 页）
[在星图里打开](../#n=def.measure)　·　第 1 页 [nodes/def.measure.md](./def.measure.md)　·　上一页 [nodes/def.measure.2.md](./def.measure.2.md)

## English abstract · **draft** · machine-drafted, pending author review; Chinese is authoritative（续）
Let $\mathcal{M}$ be a $\sigma$-algebra on $X$. A function $\mu : \mathcal{M} \to [0, +\infty]$ is a **measure** if and only if

- **(i)** $\mu(\emptyset) = 0$
- **(ii) Countable additivity:** if $\{E_{j}\}$ is a sequence of pairwise disjoint sets in $\mathcal{M}$, then

$$\mu( \bigcup_{j=1}^{\infty} E_j ) = \sum_{j=1}^{\infty} \mu(E_j)$$

$(X, \mathcal{M}, \mu )$ is called a **measure space**.
The terms in countable additivity are nonnegative, so summation never encounters $\infty-\infty$. Allowing positive infinity accommodates Lebesgue measure of the whole real line.

> 续见 [nodes/def.measure.4.md](./def.measure.4.md)
