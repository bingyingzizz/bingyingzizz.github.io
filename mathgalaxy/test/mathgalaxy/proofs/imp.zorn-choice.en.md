# imp.zorn-choice · implication (derived) · draft translation

lem.zorn + thm.product + ax.power + ax.sep + ax.union + prop.subset-laws ⇒ ax.choice

Derive the axiom of choice using a maximal partial choice function

Let $\{A_i\}_{i \in I}$ be a family of nonempty sets. We seek a choice function for it.

**① All partial choice functions.** The graph of each partial choice function is a subset of $I\times\bigcup_{i\in I}A_i$. Obtain the product using `ax.union` and `thm.product`, then use `ax.power` and `ax.sep` to separate out all partial choice functions, namely functions whose domain is contained in $I$ and whose value at each $i$ in the domain lies in $A_i$:

> continued in proofs/imp.zorn-choice.en.2.md
