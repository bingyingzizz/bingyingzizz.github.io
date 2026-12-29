# Alternating Sum of a Simplicial Object　`prop.simplicial-to-chain`
English entry · root `../`
[in graph](../#n=prop.simplicial-to-chain)　·　[Chinese page (authoritative)](./prop.simplicial-to-chain.md)

## Statement · **reviewed**
Let $K_{\bullet}$ be a **simplicial** or **semisimplicial object** of an additive category $\mathcal{C}$. Write $K_{n} := K_{\bullet}([n])$ and, for $n\ge1$, denote the face maps by $d^{n}_{i} : K_{n} \to K_{n-1}$ for $i = 0, \ldots, n$. Set $K_{-1}=0$ and $d_0=0$. For $n\ge1$ put

$$d_{n} := \sum_{i=0}^{n} (-1)^{i} d^{n}_{i} : K_{n} \longrightarrow K_{n-1}.$$

Then $d_{n-1} \circ d_{n} = 0$, so $K_{\bullet}$ becomes a **chain complex**.

> continued in nodes/prop.simplicial-to-chain.en.3.md
