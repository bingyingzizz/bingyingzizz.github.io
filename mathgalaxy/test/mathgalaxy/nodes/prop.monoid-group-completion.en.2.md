# Group completion of a monoid and its universal property　`prop.monoid-group-completion`
English entry · root `../`
[in graph](../#n=prop.monoid-group-completion)　·　[Chinese page (authoritative)](./prop.monoid-group-completion.md)

## Statement · **reviewed**
Let $U:\mathbf{Grp}\to\mathbf{Mon}$ view groups as monoids, keeping the underlying map on morphisms. For each monoid $M$, there is a group $G(M)$ and monoid homomorphism $\eta_M:M\to U(G(M))$ such that for every group $H$ and monoid homomorphism $f:M\to U(H)$, there is a unique group homomorphism $\bar f:G(M)\to H$ with
$$U(\bar f)\circ\eta_M=f.$$
Call $G(M)$ the **group completion** of $M$. This assignment extends uniquely to a functor $G:\mathbf{Mon}\to\mathbf{Grp}$ with the $\eta_M$ forming a natural transformation,

> continued in nodes/prop.monoid-group-completion.en.3.md
