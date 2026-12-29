# signed measure　`def.signed-measure`
English entry · root `../`
[in graph](../#n=def.signed-measure)　·　[Chinese page (authoritative)](./def.signed-measure.md)

## Statement · **draft**
Let $(X, \mathcal{M})$ be a measurable space. $\nu : \mathcal{M} \to [-\infty, +\infty]$ is a **signed measure** if and only if

- $\nu(\emptyset) = 0$;
- $\nu$ takes **at most one of $\pm \infty$** (cannot take both $\infty$ and $-\infty$);
- for pairwise disjoint $\{E_j\} \subseteq \mathcal{M}$:

$$\nu( \bigsqcup_j E_j ) = \sum_j \nu(E_j),$$
where the series on the right **converges absolutely** (when $|\nu(\bigsqcup_j E_j)| < \infty$).

> continued in nodes/def.signed-measure.en.5.md
