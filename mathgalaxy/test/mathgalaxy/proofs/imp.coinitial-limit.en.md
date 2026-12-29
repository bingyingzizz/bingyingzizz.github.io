# imp.coinitial-limit · implication · draft translation

thm.cofinal-colimit + def.coinitial-functor + def.cone + def.limit ⇒ thm.coinitial-limit

Apply the cocone bijection for final functors in opposite categories

By `def.coinitial-functor`, $F^{\mathrm{op}}:J^{\mathrm{op}}\to I^{\mathrm{op}}$ is final. For the diagram $D^{\mathrm{op}}:I^{\mathrm{op}}\to\mathcal C^{\mathrm{op}}$, apply `thm.cofinal-colimit`. In $\mathcal C^{\mathrm{op}}$ a cocone over $D^{\mathrm{op}}$ is, in $\mathcal C$, a cone over $D$, and $D^{\mathrm{op}}\circ F^{\mathrm{op}}=(D\circ F)^{\mathrm{op}}$. Thus restriction induces a bijection between the two kinds of cones, preserving their vertices and natural in the vertex.

> continued in proofs/imp.coinitial-limit.en.2.md
