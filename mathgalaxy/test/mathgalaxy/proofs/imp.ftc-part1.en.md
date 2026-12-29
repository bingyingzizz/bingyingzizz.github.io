# imp.ftc-part1 · implication · reviewed translation

prop.integral-linear + prop.integral-order + def.continuous ⇒ thm.ftc-riemann-part1

Additivity over intervals and a basic estimate $\implies$ the derivative of an integral with variable upper limit

Assume $|f| \le M$.

**(a)** For $x < y$, interval additivity gives $F(y) - F(x) = \int_x^y f$ and the basic estimate gives $|F(y) - F(x)| \le M(y - x)$.

Thus $F$ is Lipschitz and in particular continuous. Given $\varepsilon > 0$ take $\delta = \varepsilon / M$, with the case $M = 0$ immediate.

**(b)** Suppose $f$ is continuous at $x_0$. Given $\varepsilon > 0$, choose $\delta > 0$ such that $|x - x_0| < \delta$ implies $|f(x) - f(x_0)| < \varepsilon$. Then for $0 < h < \delta$

> continued in proofs/imp.ftc-part1.en.2.md
