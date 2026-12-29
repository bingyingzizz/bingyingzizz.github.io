# imp.kan-extension-adjoint · implication · draft translation

If $p^{-1}$ has a left adjoint $p_{!}$, by part 1 of `prop.adjunction-universal-arrows` the unit components $\eta_F$ give universal arrows, so the left Kan extension of each $F$ exists. Conversely, suppose left Kan extensions always exist. The collection of all functors $\mathcal C\to\mathcal D$ need not form a small set, so use choice in a larger universe containing the functors and extensions to choose one for each $F$. If a family of extensions has already been given, use it directly. By part 2 of the same proposition, these extensions uniquely assemble into a functor $p_{!}$ making $\eta$ natural, and $p_{!}\dashv p^{-1}$.

> continued in proofs/imp.kan-extension-adjoint.en.3.md
