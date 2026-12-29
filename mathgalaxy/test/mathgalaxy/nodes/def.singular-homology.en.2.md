# singular homology groups　`def.singular-homology`
English entry · root `../`
[in graph](../#n=def.singular-homology)　·　[Chinese page (authoritative)](./def.singular-homology.md)

$$\partial_{p}\sigma := \sum_{i=0}^{p} (-1)^{i}\,\sigma \circ d_{i},$$

For $p=0$ set $\partial_0=0$. Since $\partial_{p}\partial_{p+1}=0$, the **singular homology group** of $X$ in dimension $p$ is the quotient group

$$H_{p}(X) := \ker\partial_{p}\, \big/\, \operatorname{im}\partial_{p+1}.$$

For boundary square zero and homology maps induced by continuous maps, see `prop.singular-chain-functor`; for the action of homotopic maps, see `thm.homotopy-invariance`.

> continued in nodes/def.singular-homology.en.3.md
