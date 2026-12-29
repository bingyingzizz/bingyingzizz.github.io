# imp.mvt · implication · draft translation

thm.rolle + prop.continuous-arithmetic + thm.derivative-rules + def.derivative ⇒ thm.mvt

Rolle's theorem $\implies$ Lagrange's mean value theorem

Set

$$g(x) := f(x) - \frac{f(b) - f(a)}{b - a}\,(x - a)$$

This subtracts from $f$ the rise of the secant line relative to the left endpoint. By the arithmetic of continuous functions, $g$ is continuous on $[a,b]$. The difference quotient of $x\mapsto x-a$ is always one. By the differentiation rules, $g$ is differentiable on $(a,b)$ with $g'(x)=f'(x)-(f(b)-f(a))/(b-a)$. Also,

$$g(a) = f(a), \qquad g(b) = f(b) - (f(b) - f(a)) = f(a)$$

Thus $g(a) = g(b)$. By Rolle's theorem there exists $\xi \in (a, b)$ such that $g'(\xi) = 0$, or equivalently,

$$f'(\xi) = \frac{f(b) - f(a)}{b - a}$$

> continued in proofs/imp.mvt.en.2.md
