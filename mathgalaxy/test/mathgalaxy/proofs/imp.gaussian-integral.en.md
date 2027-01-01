# imp.gaussian-integral · implication · draft translation

thm.tonelli + prop.nonnegative-improper-lebesgue + prop.integration-substitution + prop.exp-properties + prop.gaussian-first-moment + prop.arctan-half-line-integral ⇒ prop.gaussian-integral

Square the integral, dilate the half-axis, and interchange the order of integration

Write $g(x)=e^{-\pi x^2}>0$ (by `prop.exp-properties`, the real exponential is the square of a nonzero real number and continuous), $J=\int_{(0,\infty)}g\in(0,\infty]$. By `prop.nonnegative-improper-lebesgue`, each nonnegative continuous half-line integral below is the limit of integrals truncated to finite intervals.

**(a) Tonelli.** By `thm.tonelli`: $J^2=\int_0^\infty g(x)\Bigl(\int_0^\infty g(y)\,\mathrm{d}y\Bigr)\mathrm{d}x$.

> continued in proofs/imp.gaussian-integral.en.2.md
