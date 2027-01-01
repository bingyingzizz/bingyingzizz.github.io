# imp.derivative-monotone · implication · draft translation

thm.mvt + prop.differentiable-implies-continuous + def.derivative + prop.limit-order-preservation ⇒ prop.derivative-monotone

Lagrange's mean value theorem $\implies$ (a sign condition on the derivative $\implies$ monotonicity)

In $I$ take any pair $x < y$. Differentiability implies that $f$ is continuous on $[x,y]$. By the mean value theorem there exists $\xi \in (x, y)$ such that

$$f(y) - f(x) = f'(\xi)\,(y - x).$$

Thus $f' \ge 0$ everywhere implies $f(x) \le f(y)$, and $f' \le 0$ everywhere implies $f(x) \ge f(y)$. If $f'$ is everywhere positive or everywhere negative, the corresponding inequality is strict.

> continued in proofs/imp.derivative-monotone.en.2.md
