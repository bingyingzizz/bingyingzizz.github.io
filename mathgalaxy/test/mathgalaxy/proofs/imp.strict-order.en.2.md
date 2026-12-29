# imp.strict-order · implication · draft translation

**From a strict partial order to a partial order.** After adjoining all equality pairs the relation is reflexive. Suppose $x\preceq y\preceq z$. If equality holds in either comparison, the conclusion is the other relation; otherwise the transitivity of the strict partial order gives $x\prec z$. If $x\preceq y$ and $y\preceq x$ but $x\ne y$, then $x\prec y\prec x$. By transitivity, $x\prec x$, a contradiction. Thus the resulting relation is antisymmetric.

> continued in proofs/imp.strict-order.en.3.md
