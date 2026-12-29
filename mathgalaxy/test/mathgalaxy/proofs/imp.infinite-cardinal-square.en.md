# imp.infinite-cardinal-square · implication · draft translation

thm.wellordering + prop.initial-ordinal + thm.wellorder-ordinal + thm.ordinal-trichotomy + prop.finite-set-laws + thm.schroder-bernstein ⇒ lem.infinite-cardinal-square

Order first by the larger of the two coordinates

**Reduce to initial ordinals.** Let $X$ be an infinite set. By the well-ordering theorem and `prop.initial-ordinal`, $X$ is equinumerous with an infinite initial ordinal $\kappa$. The bijection $f:X\to\kappa$ gives the bijection $(x,y)\mapsto(f(x),f(y))$, so it suffices to prove that every infinite initial ordinal $\kappa$ is equinumerous with $\kappa\times\kappa$. If there is a counterexample, take the least one $\kappa$.

> continued in proofs/imp.infinite-cardinal-square.en.2.md
