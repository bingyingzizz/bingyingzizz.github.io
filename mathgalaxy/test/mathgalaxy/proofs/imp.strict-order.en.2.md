# imp.strict-order · implication · reviewed translation

**From a strict partial order to a partial order.** After adding all pairs of equal elements, the relation is reflexive. Let $x\preceq y\preceq z$. If equality holds at one of the two places, the conclusion is the relation at the other place; otherwise the transitivity of the strict partial order gives $x\prec z$. If $x\preceq y$ and $y\preceq x$ but $x\ne y$, then $x\prec y\prec x$, and transitivity gives $x\prec x$, a contradiction. So the resulting relation is antisymmetric.

> continued in proofs/imp.strict-order.en.3.md
