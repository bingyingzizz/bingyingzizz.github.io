# imp.hartogs-zorn · implication (derived) · draft translation

ax.choice + thm.hartogs + thm.recursion-wellorder ⇒ lem.zorn

Building a chain recursively with a choice function and bounding its length by the Hartogs ordinal

Suppose every chain in the partially ordered set $(P,\preceq)$ has an upper bound. Taking an upper bound of the empty chain gives $P\ne\emptyset$.

**① One choice function:** By `ax.choice`, there is a choice function on $\mathcal{P}(P) \setminus \{\emptyset \}$, denoted $\varphi$, so $\varphi (A) \in A$ holds for every nonempty $A \subseteq P$. The whole proof makes this choice only once.

**② Strict upper bounds of a chain:** For any subset $C\subseteq P$, write

$$S(C) = \{ p \in P : \forall c \in C, p \succ  c \}$$

> continued in proofs/imp.hartogs-zorn.en.2.md
