# imp.subset-laws · implication · reviewed translation

ax.ext + def.subset + def.empty ⇒ prop.subset-laws

Expand inclusion into implications between membership conditions

For every $x$, $x\in A$ implies itself, hence $A\subseteq A$. If $A\subseteq B\subseteq C$, then $x\in A$ successively implies $x\in B$ and $x\in C$. Mutual inclusion gives $x\in A\iff x\in B$; the axiom of extensionality makes the two sets equal. The reverse implication follows from reflexivity.

The empty set has no elements, so for any set $A$, the condition $x\in\emptyset\to x\in A$ is always true, that is, $\emptyset\subseteq A$.

> continued in proofs/imp.subset-laws.en.2.md
