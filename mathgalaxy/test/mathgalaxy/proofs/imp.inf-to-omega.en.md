# imp.inf-to-omega · implication · draft translation

def.omega + ax.inf + ax.sep + ax.ext ⇒ thm.omega

Infinity and Separation $\implies \omega$ exists

1. By `ax.inf` choose an inductive set $I$. Call $J \subseteq I$ **inductive** if $\emptyset \in J$ and $\forall x (x \in J \to x \cup \{x\} \in J)$.
2. **The power set axiom is not needed:** formulas in `ax.sep` already allow quantification over sets, so the intersection can be formed directly as a subset of $I$, without first constructing $\mathcal{P}(I)$ or the family of inductive subsets. Set

$$\omega=\{x\in I:\forall J\,[(J\subseteq I\land\emptyset\in J\land(\forall y\in J,\ y\cup\{y\}\in J))\implies x\in J]\}$$

Thus $\omega$ is the intersection of all the inductive subsets.

> continued in proofs/imp.inf-to-omega.en.2.md
