# imp.jordan · implication · draft translation

thm.hahn-decomposition + def.signed-measure + def.positive-negative-null + def.mutually-singular ⇒ thm.jordan-decomposition

Restrict to the two Hahn decomposition pieces, then compare decompositions

Take a Hahn decomposition $X = P \sqcup  N$ of $\nu$ (with $P$ positive and $N$ negative). Define

$$\nu^+(E) := \nu(E \cap P), \quad  \nu^-(E) := -\nu(E \cap N)$$

**Positive measures and finiteness.** Both vanish on the empty set. For pairwise disjoint measurable sets $E_j$,

$$\nu^+(\bigsqcup_j E_j)=\nu(\bigsqcup_j(E_j \cap P))=\sum_j\nu(E_j \cap P)=\sum_j\nu^+(E_j).$$

> continued in proofs/imp.jordan.en.2.md
