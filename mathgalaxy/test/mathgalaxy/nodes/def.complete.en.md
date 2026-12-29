# complete　`def.complete`
English entry · root `../`
[in graph](../#n=def.complete)　·　[Chinese page (authoritative)](./def.complete.md)

> English: **draft** · machine-drafted, pending author review; the Chinese page is authoritative.
> fields: statement draft · notes reviewed · name derived

layer 21 · definition · cluster Metric Spaces (`topology.metric`) · Topology

## Statement · **draft**
Let $(X, d)$ be a metric space. A sequence in $X$, denoted $\{x_{n}\}$, is a **Cauchy sequence** if and only if

$$\forall\varepsilon > 0, \exists N : m, n \ge N \implies d(x_m, x_n) < \varepsilon$$

The space $X$ is **complete** if and only if every Cauchy sequence in $X$ converges in $X$:

$$\{x_n\}\ \text{Cauchy} \implies \exists x \in X : x_n \to x$$

> continued in nodes/def.complete.en.2.md
