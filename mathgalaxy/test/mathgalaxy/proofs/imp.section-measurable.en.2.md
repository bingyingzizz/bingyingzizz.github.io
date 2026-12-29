# imp.section-measurable · implication · reviewed translation

- **$\mathcal{R}$ is a $\sigma$-algebra.** Taking sections preserves unions, intersections, and complements; for example $(\bigcup_n E^{(n)})_x = \bigcup_n E^{(n)}_x$ and $(E^c)_x = (E_x)^c$ (the left-hand complement is taken in $X \times Y$, the right-hand one in $Y$).

Thus $\mathcal{R}$ is closed under countable unions and complements.

By `prop.product-sigma-generated`, rectangles generate the whole product measurable structure, so every product-measurable set belongs to $\mathcal R$, proving (a).

**(b)** Let $f$ be a product-measurable function and $B$ any measurable set in the codomain. Then

$$f_x^{-1}(B) = \{y : f(x, y) \in B\} = (f^{-1}(B))_x$$

> continued in proofs/imp.section-measurable.en.3.md
