# imp.mixed-partials · implication · draft translation

**First order of differentiation:** Let $\varphi(x) := f(x,\ a_2+k) - f(x,\ a_2)$. Then $\Delta = \varphi(a_1+h) - \varphi(a_1)$. Applying the one-variable mean value theorem to $\varphi$, there exists $\xi \in (a_1, a_1+h)$ such that

$$\Delta = h\,\varphi'(\xi) = h\bigl[ \partial_1 f(\xi,\ a_2+k) - \partial_1 f(\xi,\ a_2) \bigr]$$
Apply the one-variable mean value theorem once more to $y \mapsto \partial_1 f(\xi, y)$; there exists $\eta \in (a_2, a_2+k)$ such that

$$\Delta = h\,k\ \partial_2\partial_1 f(\xi,\ \eta)$$

> continued in proofs/imp.mixed-partials.en.3.md
