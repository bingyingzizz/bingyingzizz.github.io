# imp.monic-factor-integer · implication · reviewed translation

Now $abf=(ag)(bh)$. If $ab>1$, the fundamental theorem of arithmetic gives a prime $p\mid ab$. Reduce the coefficients modulo $p$. The left side vanishes. The right side is a product of two nonzero polynomials in $\mathbb F_p[x]$, and a polynomial ring over a field has no zero divisors (`prop.polynomial-ring-domain`), so the product is nonzero, a contradiction. Hence $a=b=1$. ∎

We show that the monic rational factors already have integer coefficients. If some prime persists in a denominator, reduction modulo that prime contradicts the absence of zero divisors in the polynomial ring over the residue field.

[Chinese original](./imp.monic-factor-integer.md)
