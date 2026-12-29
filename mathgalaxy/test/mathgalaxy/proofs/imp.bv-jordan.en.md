# imp.bv-jordan · implication · draft translation

lem.variation-monotone + def.bounded-variation ⇒ thm.bv-jordan

Both $T_F \pm F$ are nondecreasing $\implies BV$ Jordan decomposition

For each increment $z$ we have $\max(|\Re z|,|\Im z|)\le |z|\le|\Re z|+|\Im z|$. Summing and taking suprema proves (a).

If $F=G-H$, the sum of absolute increments along any partition is at most $G(x_n)-G(x_0)+H(x_n)-H(x_0)$, hence at most the sum of the oscillations of the two bounded increasing functions. Conversely, for real-valued $F\in BV$ we have $|F(x)|\le |F(0)|+T_F(+\infty)$. By the variation lemma, $(T_F+F)/2$ and $(T_F-F)/2$ are bounded increasing functions with difference $F$.

> continued in proofs/imp.bv-jordan.en.2.md
