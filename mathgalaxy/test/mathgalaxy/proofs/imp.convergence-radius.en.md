# imp.convergence-radius · implication (derived) · draft translation

def.power-series + prop.complex-field + thm.nth-root + def.limsup-liminf + thm.bernoulli + thm.comparison-test + thm.geometric-series + def.series + def.absolute-convergence ⇒ thm.convergence-radius

Determining the radius of bounded terms first, then comparing with a geometric series

Write $L=\limsup_{n\to\infty}\sqrt[n]{|a_n|}$, $R=1/L$, and put
$$B=\{s>0:\sup_{n\ge0}|a_n|s^n<\infty\}.$$
By `def.power-series` and `prop.complex-field`, when $r=|x-x_0|>0$, the modulus of term $n$ is $|a_n|r^n$. When $r=0$, only the constant term may be nonzero, so absolute convergence always holds.

> continued in proofs/imp.convergence-radius.en.2.md
