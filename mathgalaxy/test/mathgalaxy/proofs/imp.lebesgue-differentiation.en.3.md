# imp.lebesgue-differentiation · implication · draft translation

**③ Averages of continuous functions.** If $g$ is continuous, then for **every** $x$ we have $A_r g(x) \to g(x)$ ($r \to 0$). Indeed, the absolute difference between the average and the value at the center is bounded by the supremum of the absolute deviations of $g$ from its center value on the ball centered at $x$, and this supremum tends to zero by continuity.

**④ Bound the difference.** Apply linearity of integration to the real and imaginary parts separately, followed by the absolute value inequality for integrals. For arbitrary $x$,

$$\limsup_{r\to0^{+}} |A_{r}f(x) - f(x)| \le \limsup_{r\to0^{+}}\bigl(|A_{r}(f-g)(x)| + |A_{r}g(x)-g(x)| + |(g-f)(x)|\bigr) \le H(f-g)(x) + |f-g|(x),$$

> continued in proofs/imp.lebesgue-differentiation.en.4.md
