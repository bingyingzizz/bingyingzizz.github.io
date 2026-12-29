# imp.mixed-partials · implication · draft translation

**Second order of differentiation:** Symmetrically, setting $\psi(y) := f(a_1+h, y) - f(a_1, y)$, one obtains $\xi' \in (a_1, a_1+h)$ and $\eta' \in (a_2, a_2+k)$ such that

$$\Delta = h\,k\ \partial_1\partial_2 f(\xi',\ \eta')$$

**Take the limit:** Dividing both equations by $hk \ne 0$ yields
$$\partial_2\partial_1 f(\xi, \eta) = \partial_1\partial_2 f(\xi', \eta')$$
Let $h, k \to 0$. Then $\xi, \xi' \to a_1$ and $\eta, \eta' \to a_2$, and by continuity of the two mixed partials **at $a$**, the two sides tend to $\partial_2\partial_1 f(a)$ and $\partial_1\partial_2 f(a)$, respectively, so they are equal. ∎

> continued in proofs/imp.mixed-partials.en.4.md
