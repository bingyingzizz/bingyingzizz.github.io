# imp.finite-dimensional-basis-count · implication · draft translation

**Spanning lists.** Let $T$ be a spanning list of $m$ vectors. Applying the Steinitz exchange lemma to the linearly independent list $E$ and to $T$ gives $n\le m$. Suppose $m=n$. If $T$ is linearly dependent, choose a nontrivial relation and a nonzero coefficient in it. By `prop.vector-scalar-laws`, multiplying by the inverse of this coefficient expresses the vector at that position as a linear combination of the vectors at the other positions. After deleting that position, the remaining $n-1$ vectors still span $V$, contradicting the fact that a spanning list has at least $n$ vectors. Thus $T$ is linearly independent and is an ordered basis.

**Conclusion.**

> continued in proofs/imp.finite-dimensional-basis-count.en.3.md
