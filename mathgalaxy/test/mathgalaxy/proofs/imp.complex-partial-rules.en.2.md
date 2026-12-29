# imp.complex-partial-rules · implication · reviewed translation

**(1) Coordinates.** $z = x + iy$ gives $z_x = 1$ and $z_y = i$, hence $\partial z/\partial z = \frac{1}{2}(1 - i \cdot i) = \frac{1}{2}(1 + 1) = 1$, $\partial z/\partial \bar z = \frac{1}{2}(1 + i \cdot i) = 0$;

$\bar z = x - iy$ gives $\bar z_x = 1$ and $\bar z_y = -i$, similarly giving $\partial \bar z/\partial \bar z = 1$ and $\partial \bar z/\partial z = 0$.

**(5) Composition.** Let $w = f(z)$. By real differentiability of $g$,

$$g(w_0 + \Delta w) - g(w_0) = \frac{\partial g}{\partial w}\,\Delta w + \frac{\partial g}{\partial \bar w}\,\overline{\Delta w} + o(\Delta w).$$

> continued in proofs/imp.complex-partial-rules.en.3.md
