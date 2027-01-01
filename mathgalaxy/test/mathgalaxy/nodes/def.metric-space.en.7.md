# metric space　`def.metric-space`
English entry · root `../`
[in graph](../#n=def.metric-space)　·　[Chinese page (authoritative)](./def.metric-space.md)

- **Nondegeneracy:** $d(x, y) = 0 \iff x = y$
- **Symmetry:** $d(x, y) = d(y, x)$
- **Triangle inequality:** $d(x, z) \le d(x, y) + d(y, z)$

For a radius $r>0$, the metric $d$ defines the **open ball** $B(x, r) = \{ y \in X : d(x, y) < r \}$, and we declare $U \subseteq X$ to be open $\iff U$ is a union of open balls (the empty set is the union of zero balls). This equips $X$ with a topology.

Given $\varepsilon > 0$, call $D \subseteq X$ an **$\varepsilon$-net** if $\forall x \in X, \exists y \in D : d(x, y) < \varepsilon$.

> continued in nodes/def.metric-space.en.8.md
