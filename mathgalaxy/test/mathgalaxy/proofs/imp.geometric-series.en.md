# imp.geometric-series · implication · draft translation

def.series + thm.bernoulli + cor.archimedean-epsilon + prop.complex-field + prop.complex-triangle ⇒ thm.geometric-series

The partial sum formula and Bernoulli's inequality $\implies$ summation of a geometric series

**$|q| < 1$.** If $q = 0$, then $s_N = 1$ for every $N$, converging to $1$. Henceforth assume $q \ne 0$ (in which case $q \ne 1$ holds automatically). The partial sums are

$$s_N = \sum_{n=0}^{N} q^{n} = \frac{1 - q^{N+1}}{1 - q}.$$

By multiplicativity of the modulus in `prop.complex-field`, $|q^N|=|q|^N$. It remains to prove $q^{N} \to 0$. Write $1/|q| = 1 + h$ ($h > 0$). Bernoulli's inequality gives $(1 + h)^{N} \ge 1 + Nh$, so

$$|q|^{N} \le \frac{1}{1 + Nh} \le \frac{1}{Nh}.$$

> continued in proofs/imp.geometric-series.en.2.md
