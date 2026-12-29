# imp.mixed-partials · implication · draft translation

thm.mvt + def.partial-derivative ⇒ thm.mixed-partials

Two applications of the one-variable mean value theorem $\implies$ equality of mixed partial derivatives

Reduce to $n = 2$: it suffices to prove $\partial_1\partial_2 f(a) = \partial_2\partial_1 f(a)$, where $a = (a_1, a_2)$. Choose positive $h, k$ so that the small rectangle $[a_1, a_1+h] \times [a_2, a_2+k]$ lies in the neighborhood of the hypothesis. Define the **second-order difference**

$$\Delta(h, k) := f(a_1+h,\ a_2+k) - f(a_1+h,\ a_2) - f(a_1,\ a_2+k) + f(a_1,\ a_2)$$

> continued in proofs/imp.mixed-partials.en.2.md
