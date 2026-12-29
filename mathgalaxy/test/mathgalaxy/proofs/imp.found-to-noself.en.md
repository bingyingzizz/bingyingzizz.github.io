# imp.found-to-noself · implication · reviewed translation

ax.found + ax.pair ⇒ thm.noself

Apply foundation to the singleton $\{A\}$

By `ax.pair`, taking both components equal to $A$ gives the singleton $\{A\}$. It is nonempty, so foundation gives $x\in\{A\}$ satisfying $x\cap\{A\}=\emptyset$. The only possible $x$ is $A$. If $A\in A$, then $A$ belongs to both $A$ and $\{A\}$, contradicting emptiness of their intersection.

Only the pairing axiom is used here to construct the singleton. For membership cycles of arbitrary finite length, see `prop.membership-descent`.

[Chinese original](./imp.found-to-noself.md)
