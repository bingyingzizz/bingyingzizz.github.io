# Ordinary Hom complex　`def.hom-complex`
English entry · root `../`
[in graph](../#n=def.hom-complex)　·　[Chinese page (authoritative)](./def.hom-complex.md)

## Statement · **draft**
Let $\mathcal A$ be a locally small additive category and $K^\bullet,L^\bullet$ cochain complexes. The **ordinary Hom complex** is a complex valued in abelian groups, with degree $n$ consisting of all families of component maps of degree $n$:
$$\operatorname{Hom}_{\mathrm{ord}}^n(K^\bullet,L^\bullet)=\prod_{p\in\mathbb Z}\operatorname{Hom}_{\mathcal A}(K^p,L^{p+n}).$$
For $f=(f^p)_p$, the differential $\partial$ from degree $n$ to degree $n+1$ is given by
$$(\partial f)^p=d_L^{p+n}\circ f^p-(-1)^n f^{p+1}\circ d_K^p.$$

> continued in nodes/def.hom-complex.en.3.md
