# universe　`def.universe`
English entry · root `../`
[in graph](../#n=def.universe)　·　[Chinese page (authoritative)](./def.universe.md)

> English: **draft** · machine-drafted, pending author review; the Chinese page is authoritative.

layer 2 · definition · cluster Categories and Diagrams (`cat.basic`) · Category Theory

## Statement · **draft**
A set $U$ is a **universe** if it is closed under the following basic set-theoretic constructions:

1. (Transitivity) $x \in u \in U \implies x \in U$;
2. $x, y \in U \implies \{ x, y \} \in U$;
3. $x \in U \implies \mathcal{P}(x) \in U$;
4. For every $p \in U$ and every $f : p \to U$, $\bigcup_{t \in p} f(t) \in U$.

Sets belonging to $U$ are called $U$-small. When using natural numbers as small indices, additionally require $\mathbb N\in U$.

> continued in nodes/def.universe.en.2.md
