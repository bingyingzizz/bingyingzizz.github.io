# Group homology $H_n(G,M)$　`def.group-homology`
English entry · root `../`
[in graph](../#n=def.group-homology)　·　[Chinese page (authoritative)](./def.group-homology.md)

## Statement · **reviewed**
Let $R$ be a commutative unital ring, $G$ a group, and $M$ a left $R[G]$-module. For integers $n\ge0$, **group homology** is defined as the left derived functors of the coinvariant functor:
$$H_n(G,M):=L_n(-)_G(M).$$
That is, take a projective resolution of $M$, denoted by $P_\bullet\to M$, and set $H_n(G,M)=H_n((P_\bullet)_G)$ (omitting the augmentation). By the natural isomorphism of `prop.coinvariants-tensor` and the balanced calculation of `prop.tor-balanced`, it can also be expressed as $\operatorname{Tor}_n^{R[G]}(R,M)$, where $R$ is the trivial right module.

> continued in nodes/def.group-homology.en.3.md
