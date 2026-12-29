# imp.sep-to-empty · implication · draft translation

ax.sep + ax.ext ⇒ thm.empty

Separation gives the empty set and Extensionality gives uniqueness

Take any set $a$ (the domain of first-order logic is nonempty, so such an $a$ exists; in ZF the axiom of infinity can also supply one).

Take the formula $\varphi (x) :\equiv ( x \ne x )$, which is contradictory. The separation axiom schema gives the set

$$B = \{ x \in a : x \ne x \}$$

For every $x$, the right-hand side of $x \in B \leftrightarrow ( x \in a \wedge x \ne x )$ is always false, so $B$ has no elements.

Suppose $B'$ likewise has no elements. For every $x$, both $x\in B$ and $x\in B'$ are false, so $x\in B\leftrightarrow x\in B'$. By extensionality, $B=B'$. Denote this unique set by $\emptyset$. ∎

> continued in proofs/imp.sep-to-empty.en.2.md
