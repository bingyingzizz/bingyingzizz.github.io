# imp.wellorder-ordinal · implication · draft translation

thm.recursion-wellorder + ax.repl + thm.noself + thm.ordinal-trichotomy + lem.wellorder-initial-segment ⇒ thm.wellorder-ordinal

Recursion theorem and Replacement $\implies$ every well-ordered set has a unique order type

Let $(W, \preceq )$ be a well-ordered set.

**1. Construct the function.** By the **recursion theorem**, using $G(f) = \operatorname{ran}\, f$ (the range of all preceding values), obtain a unique $F$ defined on $W$ such that

$$F(w) = \{ F(v) : v \prec w \}, \qquad \forall w \in W$$

Each $F(w)$ is a set: by the **replacement schema**, $\{ F(v) : v \prec w \}$ is the image of a set.

**2. $F$ preserves the order.** If $v \prec w$, then $F(v) \in \{ F(u) : u \prec w \} = F(w)$.

> continued in proofs/imp.wellorder-ordinal.en.2.md
