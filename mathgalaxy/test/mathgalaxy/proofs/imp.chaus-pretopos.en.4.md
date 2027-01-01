# imp.chaus-pretopos · implication · reviewed translation

**Finite coproducts.** Iterating `prop.coproduct-chaus` and taking the empty space as initial object shows that a finite coproduct is the topological disjoint union. The summand inclusions are monomorphisms, and the fiber product of distinct summands is empty. Given a family $S_i\to B$ and any $T\to B$, put $P=(\coprod_i S_i)\times_B T$. Pull back each summand along the projection $P\to\coprod_i S_i$. They are disjoint clopen subspaces which cover $P$, namely $S_i\times_B T$.
The canonical map
$$\coprod_i(S_i\times_B T)\longrightarrow P$$
is thus a homeomorphism; its inverse restricts on each piece to the corresponding summand inclusion, and is continuous because the pieces are open. When the index set is emp

> continued in proofs/imp.chaus-pretopos.en.5.md
