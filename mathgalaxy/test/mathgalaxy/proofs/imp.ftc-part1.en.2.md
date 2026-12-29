# imp.ftc-part1 · implication · reviewed translation

$$\frac{F(x_0 + h) - F(x_0)}{h} - f(x_0) = \frac{1}{h}\int_{x_0}^{x_0 + h} \bigl( f - f(x_0) \bigr)$$

Here we used interval additivity and linearity to separate out $\int_{x_0}^{x_0+h} f(x_0) = h f(x_0)$. By the basic estimate the absolute value of the right side is $\le \frac{1}{h} \cdot \varepsilon \cdot h = \varepsilon$.

The same argument works for $h < 0$ since the negative denominator $h$ and the reversed integration limits cancel the two signs.

Hence $F'(x_0) = f(x_0)$.

∎

Given integrability, part (b) requires continuity of $f$ only at the point of differentiation. The difference quotient estimate involves integrals only near that point.

[Chinese original](./imp.ftc-part1.md)
