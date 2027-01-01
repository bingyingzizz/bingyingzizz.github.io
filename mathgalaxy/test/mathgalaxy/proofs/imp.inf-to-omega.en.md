# imp.inf-to-omega · implication · reviewed translation

def.omega + ax.inf + ax.sep + ax.ext ⇒ thm.omega

Infinity and Separation $\implies \omega$ exists

1. Take an inductive set $I$ by `ax.inf`. Call $J \subseteq I$ **inductive** if $\emptyset \in J$ and $\forall x (x \in J \to x \cup \{x\} \in J)$.
2. **The power set axiom is not needed.** The formula in `ax.sep` already permits quantification over sets, so one can extract the intersection directly from $I$, without first constructing the power set $\mathcal{P}(I)$ or the family of inductive subsets. Define

$$\omega=\{x\in I:\forall J\,[(J\subseteq I\land\emptyset\in J\land(\forall y\in J,\ y\cup\{y\}\in J))\implies x\in J]\}$$

Thus $\omega$ is the intersection of all inductive subsets.

> continued in proofs/imp.inf-to-omega.en.2.md
