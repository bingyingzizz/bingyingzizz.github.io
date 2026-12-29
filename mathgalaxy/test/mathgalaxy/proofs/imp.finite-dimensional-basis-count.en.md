# imp.finite-dimensional-basis-count · implication · draft translation

thm.steinitz + def.vector-space-dimension + prop.vector-scalar-laws ⇒ prop.finite-dimensional-basis-count

Apply Steinitz exchange with a basis

By the definition of dimension, choose a basis of $V$ with $n$ vectors and arrange it in any order as a list $E$. It is linearly independent and spans $V$.

**Linearly independent lists.** Let $S$ be a linearly independent list of $k$ vectors. Applying the Steinitz exchange lemma to $S$ and the spanning list $E$ gives $k\le n$. If $k=n$, the exchange removes all vectors of $E$ and inserts $S$. The resulting list is precisely $S$ and still spans $V$. Thus $S$ is an ordered basis.

> continued in proofs/imp.finite-dimensional-basis-count.en.2.md
