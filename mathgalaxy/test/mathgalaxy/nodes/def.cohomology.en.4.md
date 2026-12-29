# Homology and cohomology of complexes　`def.cohomology`
English entry · root `../`
[in graph](../#n=def.cohomology)　·　[Chinese page (authoritative)](./def.cohomology.md)

## Statement · **draft**
Let $\mathcal A$ be an abelian category and $K$ a cochain complex in $\mathcal A$. Its degree-$n$ **cohomology** object is

$$H^{n}(K) \;:=\; Z^{n}(K) \big/ B^{n}(K) \;=\; \ker d^{n} \big/ \operatorname{im} d^{n-1}$$

where $Z^n(K)=\ker d^n$ is the object of cocycles and $B^n(K)=\operatorname{im}d^{n-1}$ the object of coboundaries. By $d^2=0$, $B^n(K)\subseteq Z^n(K)$; the quotient object is the cokernel of this inclusion.

For a chain complex $C$, its degree-$n$ **homology** object is $H_n(C)=\ker d_n/\operatorname{im}d_{n+1}$. Set $K^j=C_{-j}$; then $H_n(C)=H^{-n}(K)$.

> continued in nodes/def.cohomology.en.5.md
