# imp.pnt-lemma3 · implication · draft translation

def.prime-counting + thm.ftc-riemann-part2 + prop.integral-linear ⇒ lem.abel-theta-pi

Partial summation over primes with unit and logarithmic weights

Let $A(t)=\sum_{p\le t}a_p$, with the sum over primes. For $f\in C^1[2,x]$, the fundamental theorem of calculus gives $f(p)=f(x)-\int_p^x f'(t)\,\mathrm dt$. Substitute this into the finite sum and combine the integrals by linearity and additivity over intervals. At each integration point $t$, the coefficients present sum to $A(t)$, so
$$\sum_{p\le x}a_pf(p)=A(x)f(x)-\int_2^x A(t)f'(t)\,\mathrm dt.$$

> continued in proofs/imp.pnt-lemma3.en.2.md
