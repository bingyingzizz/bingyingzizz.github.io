# eq.net-filter · implication · draft translation

def.net + def.filter + def.topological-convergence ⇒ prop.net-tail-filter-convergence

Equivalence of net convergence and filter convergence

**From a net to a filter**

Let $(x_{\lambda})_{\lambda \in \Lambda}$ be a net. Define

$$\mathcal{F} := \bigl\{\, A \subseteq X : \exists \lambda_{0},\ \forall \lambda \ge \lambda_{0},\ x_{\lambda} \in A \,\bigr\} ,$$

the family of all sets that eventually contain the net.

**Filter axioms:** $\emptyset \notin \mathcal{F}$ (since the index set is nonempty, every tail has a value), and $X \in \mathcal{F}$. Eventual membership in a set implies eventual membership in every superset.

> continued in proofs/eq.net-filter.en.2.md
