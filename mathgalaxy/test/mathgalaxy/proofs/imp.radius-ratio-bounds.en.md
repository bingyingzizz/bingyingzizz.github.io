# imp.radius-ratio-bounds · implication · draft translation

thm.convergence-radius + thm.comparison-test + thm.geometric-series + def.power-series + def.limsup-liminf + prop.complex-field + thm.series-term-zero + thm.absolute-implies-convergent ⇒ thm.radius-ratio-bounds

Compare with a geometric series

Write $q_n=|a_n/a_{n+1}|$. Suppose $0<r<\liminf q_n$. If the limit inferior $\liminf q_n$ is zero, the lower bound is immediate. Eventually $q_n\ge r$, or equivalently $|a_{n+1}|r^{n+1}\le|a_n|r^n$, so $|a_n|r^n$ is bounded. Thus for $|x-x_0|<r$ the modulus of the general term is at most a constant times $(|x-x_0|/r)^n$. Comparison with a geometric series gives absolute convergence and hence convergence, so $R\ge r$.

> continued in proofs/imp.radius-ratio-bounds.en.2.md
