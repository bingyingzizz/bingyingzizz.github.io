# imp.lazard · implication · reviewed translation

**Passing to a directed set.** Starting from mutually incomparable indices, one for each object, construct round by round a partial order and a functor $D$ to $\mathcal C$, keeping the lower set of every index finite. In each round, for each finite lower-closed subset $B$ of the existing indices and each finite family of constraints
$$a:c\to D(i),\quad b:c\to D(j),\qquad i,j\in B$$
add a new index whose strict lower set is $B$; new indices of the same round are mutually incomparable. Take a cocone over $D|_B$, and require the corresponding two composites from $c$ to the vertex to be equal. Use `ax.choice` to make all these choices simultaneously. For each finite family of constraints, first use filteredness to merge finitely many objects,

> continued in proofs/imp.lazard.en.9.md
