# simplicial object　`def.simplicial`
English entry · root `../`
[in graph](../#n=def.simplicial)　·　[Chinese page (authoritative)](./def.simplicial.md)

## Statement · **draft**
Let $\Delta$ be `def.simplex-category`. A **simplicial object** in $\mathcal C$ is a functor (equivalently, a contravariant functor on the simplex category)
$$X:\Delta^{\mathrm{op}}\longrightarrow\mathcal C.$$
Write $X_n=X([n])$. The order-preserving injection omitting the $i$-th point, denoted $\delta^i$, and the order-preserving surjection $\sigma^i$ identifying two adjacent points give, respectively, the face maps and degeneracy maps
$$d_i=X(\delta^i):X_n\to X_{n-1},\qquad s_i=X(\sigma^i):X_n\to X_{n+1}.$$
The former require $n\ge1$, the latter allow $n=0$, and both have $0\le i\le n$. For their composition identiti

> continued in nodes/def.simplicial.en.3.md
