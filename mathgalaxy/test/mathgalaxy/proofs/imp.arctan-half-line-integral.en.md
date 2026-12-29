# imp.arctan-half-line-integral · implication · draft translation

prop.inverse-trig-derivatives + thm.ftc-riemann-part2 + prop.trig-principal-intervals + prop.nonnegative-improper-lebesgue ⇒ prop.arctan-half-line-integral

Arctangent-type half-line integral

By `prop.inverse-trig-derivatives` the integrand has primitive $\arctan$ on the real line. By `thm.ftc-riemann-part2`,
$$\int_0^R\frac{dt}{1+t^2}=\arctan R-\arctan 0=\arctan R.$$
By `prop.trig-principal-intervals`, $\arctan R<\pi/2$, and for every $0<\varepsilon<\pi/2$, whenever $R>\tan(\pi/2-\varepsilon)$, $\arctan R>\pi/2-\varepsilon$. Hence the limit is $\pi/2$, and by `prop.nonnegative-improper-lebesgue` this is also the Lebesgue integral.

[Chinese original](./imp.arctan-half-line-integral.md)
