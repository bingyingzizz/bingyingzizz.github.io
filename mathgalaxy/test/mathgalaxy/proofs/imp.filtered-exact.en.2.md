# imp.filtered-exact · implication · draft translation

Let $I$ be a small filtered category and $X : I \to \mathbf{Set}$. Define a relation on $\coprod_{i} X_{i}$: $x \in X_{i}$ is equivalent to $x' \in X_{j}$ if and only if there exist $\alpha : i \to k$ and $\beta : j \to k$ such that $\alpha x = \beta x'$. Transitivity needs both filteredness conditions: first take a common successor of the two witnessing stages, then coequalize the two parallel arrows from the intermediate object to that successor. Reflexivity follows from identity arrows, symmetry from exchanging the two witnessing arrows. The maps from each stage into the quotient set form a cocone, and any cocone takes the same value on equivalent representatives, so it factors uniquely through the quotient set. Thus the

> continued in proofs/imp.filtered-exact.en.3.md
