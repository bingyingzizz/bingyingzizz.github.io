# imp.group-hom-laws · implication · reviewed translation

def.group-hom + prop.group-basic + def.group-power + thm.induction + prop.bijection-inverse ⇒ prop.group-hom-laws

Cancelling an idempotent and inducting on the exponent

From $f(e_G)^2=f(e_G)e_H$, cancellation gives $f(e_G)=e_H$. The identity $f(x)f(x^{-1})=f(x^{-1})f(x)=e_H$ and uniqueness of inverses show that inverses are preserved. This already proves the assertion for the zeroth power. If it holds for $m\ge0$, then $f(x^{m+1})=f(x^m)f(x)=f(x)^{m+1}$. Induction gives the result for all nonnegative integers. Applying it to $x^{-1}$ and using preservation of inverses gives the negative case.

> continued in proofs/imp.group-hom-laws.en.2.md
