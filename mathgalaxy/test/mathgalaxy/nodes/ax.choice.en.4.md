# axiom of choice　`ax.choice`
English entry · root `../`
[in graph](../#n=ax.choice)　·　[Chinese page (authoritative)](./ax.choice.md)

$\operatorname{dom}$ denotes the domain of a relation. Here it must also be required explicitly that $f$ is a function, written $\operatorname{Fun}(f)$. The assertion is “there is a function $f$ with $\operatorname{dom} f = F$ such that $f(X) \in X$ for every $X \in F$”:

$\forall F [ ( \forall X \in F, X \ne \emptyset ) \to \exists f ( \operatorname{Fun}(f) \wedge \operatorname{dom} f = F \wedge  \forall X \in F, f(X) \in X ) ]$

For equivalent formulations with indexed families, Cartesian products and pairwise disjoint families, see `prop.choice-forms`.

The choice function of the empty family is the empty function.

> continued in nodes/ax.choice.en.5.md
