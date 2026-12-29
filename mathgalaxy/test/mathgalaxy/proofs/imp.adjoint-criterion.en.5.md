# imp.adjoint-criterion · implication · draft translation

For $h : W \to Y$ and $g : Y \to Z$, $T_{g h} = \alpha_{Z}\circ(g h\circ-)\circ\alpha_{W}^{-1} = \bigl(\alpha_{Z}\circ(g\circ-)\circ\alpha_{Y}^{-1}\bigr)\circ\bigl(\alpha_{Y}\circ(h\circ-)\circ\alpha_{W}^{-1}\bigr) = T_{g}\circ T_{h}$ (the intervening $\alpha_{Y}^{-1}\alpha_{Y}$ cancel). That is, $G(g h)\circ- = (G(g)\circ-)\circ(G(h)\circ-) = (G(g)G(h))\circ-$; uniqueness in the Yoneda bijection gives $G(g \circ h) = G(g) \circ G(h)$.

**$\alpha$ is natural.** The definition of $G$ itself makes the following square commute (use $g \circ -$ on the left and $G(g) \circ -$ on the right; commutativity is precisely the definition of $T_{g}=G(g)\circ-$):

> continued in proofs/imp.adjoint-criterion.en.6.md
