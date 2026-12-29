# axiom of choice　`ax.choice`
English entry · root `../`
[in graph](../#n=ax.choice)　·　[Chinese page (authoritative)](./ax.choice.md)

Let $\operatorname{dom}$ denote the domain of a relation. It must also be explicitly required that $f$ be a function, written $\operatorname{Fun}(f)$. The assertion is that there exists a function $f$, with $\operatorname{dom} f = F$, such that each $X \in F$ satisfies $f(X) \in X$:

$\forall F [ ( \forall X \in F, X \ne \emptyset ) \to \exists f ( \operatorname{Fun}(f) \wedge \operatorname{dom} f = F \wedge  \forall X \in F, f(X) \in X ) ]$

See `prop.choice-forms` for equivalent formulations involving indexed families, Cartesian products, and pairwise disjoint families.

The choice function of the empty family is the empty function.

> continued in nodes/ax.choice.en.5.md
