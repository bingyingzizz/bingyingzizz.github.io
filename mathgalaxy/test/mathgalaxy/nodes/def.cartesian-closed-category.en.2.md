# cartesian closed category　`def.cartesian-closed-category`
English entry · root `../`
[in graph](../#n=def.cartesian-closed-category)　·　[Chinese page (authoritative)](./def.cartesian-closed-category.md)

Equivalently, $\mathcal C$ has finite products, and for each pair of objects $X,Y$ there exists an exponential object $Y^X$, equipped with an evaluation morphism $\mathrm{ev}:Y^X\times X\to Y$ such that
$$\operatorname{Hom}_{\mathcal C}(Z,Y^X)\longrightarrow\operatorname{Hom}_{\mathcal C}(Z\times X,Y),\qquad h\longmapsto\mathrm{ev}\circ(h\times1_X)$$
is a bijection for every object $Z$. Its inverse is called **currying**. For the equivalence of these definitions, see `prop.exponential-adjunction`.

> continued in nodes/def.cartesian-closed-category.en.3.md
