# imp.riemann-lebesgue-l1 · implication · draft translation

def.fourier-transform-l1 + thm.dct + thm.approximation-L1 + prop.integral-abs-ineq ⇒ thm.riemann-lebesgue-l1

Bounded-interval step approximation and a uniform frequency error bound

By `def.fourier-transform-l1`, $|\hat f(\xi)|\le\|f\|_1$. If $\xi_j\to\xi$, the integrands converge pointwise and are dominated by $|f|$, so `thm.dct` gives $\hat f(\xi_j)\to\hat f(\xi)$.

For the indicator of a bounded interval, when $\xi\ne0$,

$$\int_a^b e^{-2\pi ix\xi}\,dx=\frac{e^{-2\pi ia\xi}-e^{-2\pi ib\xi}}{2\pi i\xi},\qquad \left|\int_a^b e^{-2\pi ix\xi}\,dx\right|\le\frac1{\pi|\xi|}.$$

> continued in proofs/imp.riemann-lebesgue-l1.en.2.md
