# imp.integrable-examples · implication · reviewed translation

thm.riemann-criterion + thm.uniform-continuity-compact + lem.archimedean + prop.archimedean-ordered-field-rational-density ⇒ prop.integrable-examples

The oscillation criterion and uniform continuity $\implies$ three examples of integrability

**1. Continuity $\implies$ integrability.** Suppose $f$ is continuous on $[a, b]$.

By the Heine–Cantor theorem, $f$ is **uniformly continuous** on $[a, b]$. Given $\varepsilon > 0$ choose $\delta > 0$ such that $|x - y| < \delta$ implies $|f(x) - f(y)| < \dfrac{\varepsilon}{b - a}$.

Choose a partition $P$ with $\|P\| < \delta$. On each subinterval $\omega_i \le \dfrac{\varepsilon}{b - a}$, so

> continued in proofs/imp.integrable-examples.en.2.md
