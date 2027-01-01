# imp.coinitial-limit · implication · reviewed translation

thm.cofinal-colimit + def.coinitial-functor + def.cone + def.limit ⇒ thm.coinitial-limit

Apply the cocone bijection for final functors in opposite categories

By `def.coinitial-functor`, $F^{\mathrm{op}}:J^{\mathrm{op}}\to I^{\mathrm{op}}$ is cofinal. Apply `thm.cofinal-colimit` to the diagram $D^{\mathrm{op}}:I^{\mathrm{op}}\to\mathcal C^{\mathrm{op}}$. A cocone in $\mathcal C^{\mathrm{op}}$ over $D^{\mathrm{op}}$ is exactly a cone in $\mathcal C$ over $D$, and $D^{\mathrm{op}}\circ F^{\mathrm{op}}=(D\circ F)^{\mathrm{op}}$, so restriction gives a bijection between the two kinds of cones that preserves vertices and is natural in the vertex.

> continued in proofs/imp.coinitial-limit.en.2.md
