# imp.derivative-rules · implication · draft translation

Since $f$ is continuous, as $x \to x_0$ we have $f(x) \to f(x_0)$. The extended function $\varepsilon$ is continuous at $y_0$, so continuity of compositions gives $\varepsilon(f(x)) \to 0$. The second factor tends to $f'(x_0)$. Taking limits gives $(g \circ f)'(x_0) = g'(f(x_0))f'(x_0)$.

**Conclusion.**

Let $I$ be a nondegenerate real interval and fix $x_0\in I$. Suppose $f,g:I\to\mathbb R$ are differentiable at $x_0$ and let $c \in \mathbb{R}$. Take the appropriate one-sided derivatives at the endpoints. Then

$$(f \pm g)'(x_0) = f'(x_0) \pm g'(x_0), \qquad (cf)'(x_0) = c\,f'(x_0),$$

$$(fg)'(x_0) = f'(x_0)\,g(x_0) + f(x_0)\,g'(x_0),$$

> continued in proofs/imp.derivative-rules.en.5.md
