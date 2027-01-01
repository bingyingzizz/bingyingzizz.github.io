# imp.riemann-lebesgue-l1-specialization · implication · draft translation

If $a=b$, the integral is identically zero. If $a<b$, apply `prop.riemann-implies-lebesgue` separately to the real and imaginary parts of the given Riemann-integrable function and extend by zero outside the interval to obtain an element $F$ of $L^1(\mathbb R)$. The exponential is continuous and bounded, and `prop.riemann-product`, `prop.integrable-examples` and `prop.integral-linear` give Riemann integrability of products and their real and imaginary parts; the two integrals agree. With the normalization,

$$\int_a^b f(x)e^{i\lambda x}\,dx=\widehat F(-\lambda/(2\pi)).$$

> continued in proofs/imp.riemann-lebesgue-l1-specialization.en.3.md
