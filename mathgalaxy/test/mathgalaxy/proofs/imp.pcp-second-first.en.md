# imp.pcp-second-first · implication (derived) · draft translation

def.second-countable ⇒ def.first-countable

Obtain a local basis from an at most countable basis

Let $\mathcal{B}$ be an at most countable basis for $X$. Take $x \in X$ and put $\mathcal{B}_{x} := \{\, B \in \mathcal{B} : x \in B \,\}$. It is a subfamily of the basis, hence at most countable, and every member is open.
Given any open set $U$ containing $x$, since $U$ is a union of basis elements there exists a basis element $B$ with $x \in B \subseteq U$, so $B \in \mathcal{B}_{x}$.

Thus $\mathcal{B}_{x}$ is nonempty and gives a local basis at $x$. Enumerating its members as a sequence, allowing repetitions in the finite case, shows $X$ is first countable.

> continued in proofs/imp.pcp-second-first.en.2.md
