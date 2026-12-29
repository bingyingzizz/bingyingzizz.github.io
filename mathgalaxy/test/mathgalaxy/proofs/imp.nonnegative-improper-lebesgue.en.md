# imp.nonnegative-improper-lebesgue · implication · draft translation

prop.integrable-examples + prop.riemann-implies-lebesgue + thm.mct + def.improper-integral ⇒ prop.nonnegative-improper-lebesgue

Integrate a nonnegative continuous function over a half-line

A continuous function on a finite closed interval is Riemann integrable, and by `prop.riemann-implies-lebesgue` both integrals agree. On the half-line take $f_n=f\mathbf1_{[0,n]}$, so $0\le f_n\uparrow f$. By `thm.mct` obtain the equality along positive integer cutoffs. For a real number $R$ squeeze it between adjacent integers; by nonnegativity the corresponding integrals are squeezed too, so the limits agree. Finally apply `def.improper-integral`.

[Chinese original](./imp.nonnegative-improper-lebesgue.md)
