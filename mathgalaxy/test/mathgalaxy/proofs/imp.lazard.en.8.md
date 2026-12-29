# imp.lazard · implication · draft translation

**Passage to a directed set.** Start with mutually incomparable indices, one for every object, and construct a partial order and functor $D$ to $\mathcal C$ in rounds, keeping every index's lower set finite. In each round, for every finite lower-closed subset $B$ of existing indices and each finite family of constraints
$$a:c\to D(i),\quad b:c\to D(j),\qquad i,j\in B$$
add a new index whose strict lower set is $B$, with new indices in the same round incomparable. Take a cocone over $D|_B$ requiring the two corresponding composites from $c$ to its vertex to agree. Use `ax.choice` to make these choices simultaneously. For each finite family of constraints, first use filteredness to combine finitely many objects, then successively coequalize th

> continued in proofs/imp.lazard.en.9.md
