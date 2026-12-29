# simplicial map　`def.simplicial-map`
English entry · root `../`
[in graph](../#n=def.simplicial-map)　·　[Chinese page (authoritative)](./def.simplicial-map.md)

> English: **draft** · machine-drafted, pending author review; the Chinese page is authoritative.

layer 23 · definition · cluster Homology Groups (`topology.homology`) · Topology

## Statement · **draft**
Let $K, L$ be simplicial complexes. A map $f : V(K) \to V(L)$ is a **simplicial map** if

$$\sigma \in K \ \implies \ f(\sigma) \in L.$$

(The map $f$ need not be injective on each simplex; its image $f(\sigma)$ may have lower dimension than $\sigma$.) On geometric realizations the simplicial map is uniquely determined by linear extension:

$$|f|\left(\sum_{v} t_{v} v\right) := \sum_{v} t_{v} f(v),$$

> continued in nodes/def.simplicial-map.en.2.md
