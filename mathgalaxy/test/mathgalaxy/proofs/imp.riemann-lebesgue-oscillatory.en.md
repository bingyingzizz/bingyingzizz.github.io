# imp.riemann-lebesgue-oscillatory · implication · reviewed translation

def.riemann-integrable + def.riemann-sum + thm.riemann-criterion ⇒ thm.riemann-lebesgue

Approximation by step functions

It suffices to treat real-valued $f$, since for complex values one separates real and imaginary parts.

**1. Step functions.** Let $\psi = \sum_{k} c_{k}\,\mathbf{1}_{(x_{k-1}, x_{k}]}$. Direct computation gives

$$\int_{a}^{b} \psi(x)\,e^{i\lambda x}dx = \sum_{k} c_{k}\,\frac{e^{i\lambda x_{k}} - e^{i\lambda x_{k-1}}}{i\lambda} ,$$

with modulus bounded by $\frac{2\sum_{k}|c_{k}|}{|\lambda|} \to 0$.

> continued in proofs/imp.riemann-lebesgue-oscillatory.en.2.md
