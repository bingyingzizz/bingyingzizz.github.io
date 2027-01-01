# imp.binunion · implication · reviewed translation

ax.pair + ax.union + ax.ext ⇒ thm.binunion

Pairing and Union $\implies$ binary unions exist

Given arbitrary $a$ and $b$:

1. By `ax.pair`, $\{a,b\}$ is a set.
2. By `ax.union`, $\bigcup \{ a, b \}$ is a set, and

$$x \in \bigcup\{ a, b \} \iff \exists Y ( Y \in \{ a, b \} \wedge  x \in Y ) \iff ( x \in a \vee  x \in b )$$

Take $A = \bigcup \{ a, b \}$ as required. Two sets satisfying the same membership criterion have the same elements, so are equal by extensionality; hence $A$ is unique.

If $x\in a$ or $x\in b$, then $x\in A$; thus $a,b$ are both subsets of $A$. Suppose $D$ also has $a,b$ as subsets. Every $x\in A$ belongs to $a$ or $b$, hence belongs to $D$, so $A\subseteq D$. ∎

[Chinese original](./imp.binunion.md)
