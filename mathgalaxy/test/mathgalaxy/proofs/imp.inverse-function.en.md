# imp.inverse-function · implication · draft translation

thm.banach-fixed-point + thm.mean-value-multi + thm.chain-rule-multi + cor.linear-full-rank + prop.adjugate-identity + prop.complete-subspace + thm.real-complete-metric ⇒ thm.inverse-function

The contraction mapping principle $\implies$ the finite-dimensional inverse function theorem

Write $A := Df(a)$ and $b := f(a)$.

**Step one: reduce to $a = 0$, $b = 0$, and $Df(0) = I$.** Set $\widetilde f(x) := A^{-1}\bigl( f(a + x) - b \bigr)$.
Then $\widetilde f(0) = 0$ and $D\widetilde f(0) = A^{-1}A = I$, and local invertibility and regularity of the inverse for $f$ are equivalent to those for $\widetilde f$.
Henceforth assume $a = 0$, $f(0) = 0$, and $Df(0) = I$.

> continued in proofs/imp.inverse-function.en.2.md
