# imp.family-intersection · implication · reviewed translation

ax.sep + ax.ext + def.union-inter + def.subset ⇒ prop.family-intersection

Separate the common elements within one member

**Existence.** Since $\mathcal A$ is nonempty, choose $A_0\in\mathcal A$. The separation axiom schema gives the set $C=\{x\in A_0:\forall A\in\mathcal A,\ x\in A\}$. Every element belonging to all members already belongs to $A_0$, so for each $x$,
$$x\in C\iff\forall A\in\mathcal A,\ x\in A.$$
This is exactly the membership condition for the intersection.

**Uniqueness.** Sets satisfying the same membership condition have the same elements and are equal by extensionality. In particular, the resulting intersection is independent of the initial choice of member $A_0$.

> continued in proofs/imp.family-intersection.en.2.md
