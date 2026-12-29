# eq.net-filter · implication · draft translation

def.net + def.filter + def.topological-convergence ⇒ prop.net-tail-filter-convergence

Equivalence of net convergence and filter convergence

**Net to filter**

Let $(x_{\lambda})_{\lambda \in \Lambda}$ be a net. Put

$$\mathcal{F} := \bigl\{\, A \subseteq X : \exists \lambda_{0},\ \forall \lambda \ge \lambda_{0},\ x_{\lambda} \in A \,\bigr\} ,$$

that is, the family of sets in which the net eventually lies.

**Verification of the filter axioms:** $\emptyset \notin \mathcal{F}$ (the index set is nonempty, so every tail of the net contains values), and $X \in \mathcal{F}$. If the net eventually lies in a set, it also eventually lies in any superset of it.

> continued in proofs/eq.net-filter.en.2.md
