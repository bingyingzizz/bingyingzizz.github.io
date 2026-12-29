# def-link.recursion-wellordering · implication (derived) · reviewed translation

thm.recursion-wellorder + thm.hartogs + ax.choice ⇒ thm.wellordering

Unfolding a choice function into a well-ordering by transfinite recursion

If $X=\emptyset$, the empty relation is a well-order. Suppose $X\ne\emptyset$. By choice, take a choice function $c$ on $\mathcal P(X)\setminus\{\emptyset\}$, so that for every nonempty subset $A\subseteq X$ we have $c(A)\in A$. Let $\kappa := \aleph(X)$ be the Hartogs ordinal of $X$ (`thm.hartogs` says that $\kappa$ does not inject into $X$).

> continued in proofs/def-link.recursion-wellordering.en.2.md
