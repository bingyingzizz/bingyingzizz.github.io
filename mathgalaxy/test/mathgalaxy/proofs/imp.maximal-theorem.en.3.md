# imp.maximal-theorem · implication · draft translation

**Summation using disjointness.** Since the balls are disjoint, the sum of their indicator functions is at most one. Apply `thm.termwise-integration` (padding the finite sum with zeros) and `prop.nonnegative-integral-order` to the nonnegative functions restricted to the balls to obtain

$$c<3^n\sum_j m(B_j)<\frac{3^n}{\alpha}\sum_j\int_{B_j}|f|\,\mathrm dy\le\frac{3^n}{\alpha}\|f\|_1.$$

The right-hand side is finite and independent of $c$, so $m(E_\alpha)$ cannot be infinite. Taking the supremum over all such $c$ gives $m(E_\alpha)\le3^n\|f\|_1/\alpha$.

> continued in proofs/imp.maximal-theorem.en.4.md
