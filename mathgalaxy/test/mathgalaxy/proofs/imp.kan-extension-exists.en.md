# imp.kan-extension-exists · implication · draft translation

def.kan-extension + def.comma-category + def.limit + ax.choice ⇒ prop.kan-extension-exists

Taking a colimit over a comma category

**Proof.** (Assume all comma categories $p\downarrow X'$ are small and $\mathcal{D}$ has all small colimits; write $\pi_{X'} : p\downarrow X' \to \mathcal{C}$, and let $(X, f) \mapsto X$ be the forgetful functor.)
**(i) Construct the value of $p_{!}F$ on objects.** For each $X' \in \mathcal{C}'$, by `def.comma-category` the objects of the comma category $p \downarrow X'$ are $(X, f : p(X) \to X')$ ($X \in \mathcal{C}$), and a morphism $(X, f) \to (Y, f')$ is an $u : X \to Y$ in $\mathcal{C}$ such that $f' \circ p(u) = f$.

> continued in proofs/imp.kan-extension-exists.en.2.md
