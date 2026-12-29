# imp.integral-affine-real-line · implication · draft translation

Set $I_N=[b-|a|N,b+|a|N]$. For $H=|h|$ or $h$, use `prop.integration-substitution` to make substitution $u=ax+b$. When $a<0$ interchange the endpoints, obtaining
$$\int_{-N}^NH(ax+b)\,dx=|a|^{-1}\int_{I_N}H(u)\,du.$$
For complex values compute real and imaginary parts separately. On closed intervals the functions are continuous and bounded, so the components satisfy the Riemann integrability criterion for continuous functions, and by `prop.riemann-implies-lebesgue` both sides are Lebesgue integrals. Both sequences of intervals exhaust the real line increasingly. For $|h|$, apply `thm.mct` to obtain the first formula. Thus $|h(ax+b)|$ and $|h(u)|$ give integrable dominating functions on the two sides;

> continued in proofs/imp.integral-affine-real-line.en.3.md
