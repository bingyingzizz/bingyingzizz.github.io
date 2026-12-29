# representable functor　`def.representable`
English entry · root `../`
[in graph](../#n=def.representable)　·　[Chinese page (authoritative)](./def.representable.md)

## Statement · **reviewed**
Let $\mathcal C$ be locally small and $F : \mathcal{C} \to \mathbf{Set}$ a functor.

**(1) Universal element.** An object $X \in \mathcal{C}$ together with an element $s \in F(X)$ is called **universal** for $F$ if

$$\forall Y \in \mathcal{C},\ \forall t \in F(Y),\ \exists! \, f : X \to Y,\qquad F(f)(s) = t$$

In this case $F$ is also said to be **represented by** $(X, s)$.

**(2) Representability.** If $F \cong \operatorname{Hom}_{\mathcal{C}}(X, -)$, then $F$ is said to be **represented by** $X$, and $X$ is called a **representing object** of $F$.

> continued in nodes/def.representable.en.5.md
