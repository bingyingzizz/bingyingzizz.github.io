# imp.strict-order · implication · draft translation

def.poset + def.rel + def.strict-order + def.total-order ⇒ prop.strict-order

Use antisymmetry to rule out a cycle of strict comparisons

**From a partial order to a strict partial order.** By construction, there is no $x\prec x$. If $x\prec y\prec z$, transitivity gives $x\preceq z$. Suppose $x=z$. Then $x\preceq y$ and $y\preceq x$, so antisymmetry gives $x=y$, contradicting $x\prec y$. Hence $x\prec z$.

> continued in proofs/imp.strict-order.en.2.md
