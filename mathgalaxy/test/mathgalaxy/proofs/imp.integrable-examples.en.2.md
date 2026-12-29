# imp.integrable-examples · implication · reviewed translation

$$U(f, P) - L(f, P) = \sum_i \omega_i \Delta x_i \le \frac{\varepsilon}{b - a} \sum_i \Delta x_i = \varepsilon$$

The oscillation criterion gives integrability.

**2. Monotonicity $\implies$ integrability.** Suppose $f$ is nondecreasing. For the uniform partition $x_i = a + i\,(b - a)/n$, on subinterval $i$ we have $M_i = f(x_i)$ and $m_i = f(x_{i-1})$, so the weighted oscillation sum is

$$U - L = \sum_{i=1}^{n} \bigl( f(x_i) - f(x_{i-1}) \bigr)\frac{b - a}{n} = \bigl( f(b) - f(a) \bigr)\frac{b - a}{n} \xrightarrow{\;n \to \infty\;} 0$$

For a nonincreasing function the oscillation is the left endpoint value minus the right endpoint value, and the sum again telescopes.

> continued in proofs/imp.integrable-examples.en.3.md
