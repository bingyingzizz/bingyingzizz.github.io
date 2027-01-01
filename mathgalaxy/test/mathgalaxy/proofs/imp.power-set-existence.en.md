# imp.power-set-existence · implication · reviewed translation

ax.power + ax.ext + thm.empty + prop.subset-laws ⇒ prop.power-set-existence

The power set axiom gives existence and extensionality gives uniqueness

By the power set axiom there is a set $P$ such that for every $A$, $A\in P\iff A\subseteq X$. If $Q$ also satisfies this condition, then for every $A$, $A\in P\iff A\subseteq X\iff A\in Q$, and the axiom of extensionality gives $P=Q$.

$\emptyset$ is a set; see `thm.empty`. By `prop.subset-laws`, $\emptyset\subseteq X$ and $X\subseteq X$, so $\emptyset\in P$ and $X\in P$.

Let $X=\emptyset$. If $A\subseteq\emptyset$, then $\emptyset\subseteq A$ and the mutual inclusion criterion give $A=\emptyset$. Hence $P=\{\emptyset\}$.

[Chinese original](./imp.power-set-existence.md)
