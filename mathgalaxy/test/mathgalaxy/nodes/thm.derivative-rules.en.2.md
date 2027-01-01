# rules for differentiation　`thm.derivative-rules`
English entry · root `../`
[in graph](../#n=thm.derivative-rules)　·　[Chinese page (authoritative)](./thm.derivative-rules.md)

$$\left(\frac{f}{g}\right)'(x_0) = \frac{f'(x_0)\,g(x_0) - f(x_0)\,g'(x_0)}{g(x_0)^{2}} \quad (g(x_0) \ne 0),$$

For a composition, let $J$ also be a nondegenerate real interval. Suppose $f:I\to J$ is differentiable at $x_0$ and $g:J\to\mathbb R$ is differentiable at $f(x_0)$. Then

$$(g \circ f)'(x_0) = g'(f(x_0))\,f'(x_0).$$

## Notes · **reviewed**
In the chain rule, when $f(x)=f(x_0)$, splitting the difference quotient of the composition directly into two difference quotients gives a zero denominator. The proof avoids this by extending the outer difference quotient to the base point.

> continued in nodes/thm.derivative-rules.en.3.md
