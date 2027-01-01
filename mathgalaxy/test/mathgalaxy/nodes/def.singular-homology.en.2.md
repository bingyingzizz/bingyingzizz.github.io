# singular homology groups　`def.singular-homology`
English entry · root `../`
[in graph](../#n=def.singular-homology)　·　[Chinese page (authoritative)](./def.singular-homology.md)

It need not be injective or embedded; self-intersections are allowed, and even all of $\Delta^{p}$ may map to one point. The free abelian group on singular $p$-simplices is denoted $S_{p}(X)$ (**singular chain group**). Face maps define the boundary operator:

$$\partial_{p}\sigma := \sum_{i=0}^{p} (-1)^{i}\,\sigma \circ d_{i},$$

For $p=0$ set $\partial_0=0$. Since $\partial_{p}\partial_{p+1}=0$, the **singular homology group** of $X$ in dimension $p$ is the quotient group

$$H_{p}(X) := \ker\partial_{p}\, \big/\, \operatorname{im}\partial_{p+1}.$$

> continued in nodes/def.singular-homology.en.3.md
