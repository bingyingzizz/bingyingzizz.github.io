# Yoneda lemma　`lem.yoneda`
English entry · root `../`
[in graph](../#n=lem.yoneda)　·　[Chinese page (authoritative)](./lem.yoneda.md)

## Statement · **reviewed**
Let $\mathcal C$ be locally small, $F : \mathcal{C} \to \mathbf{Set}$ a functor, and $X \in \mathcal{C}$. Write

$$h^{X} = \operatorname{Hom}_{\mathcal{C}}(X, -) : \mathcal{C} \to \mathbf{Set}$$

Then there is a natural bijection

$$\operatorname{Nat}(h^{X}, F) \;\cong\; F(X), \qquad \alpha \mapsto \alpha_{X}(1_{X})$$

The left side consists of all natural transformations from $h^X$ to $F$. Both sides are covariant in $X$ and $F$, and the bijection is natural in both variables. Dually, a presheaf $T$ satisfies $\operatorname{Nat}(h_X,T)\cong T(X)$, where $h_X=\operatorname{Hom}(-,X)$; this formula is contravariant in $X$.

> continued in nodes/lem.yoneda.en.5.md
