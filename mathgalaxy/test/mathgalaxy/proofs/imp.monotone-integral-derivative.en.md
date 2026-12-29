# imp.monotone-integral-derivative · implication · draft translation

def.integral-nonneg + lem.fatou + thm.mct + thm.monotone-differentiable ⇒ prop.monotone-integral-derivative

Bounding difference quotients by Fatou’s lemma and then increasing the right endpoint

The function $F$ is increasing, hence Borel measurable, and by `thm.monotone-differentiable` it is differentiable almost everywhere with $F' \ge 0$.

When $x+1/n\le b$, set $f_n(x) := n\bigl(F(x+\tfrac1n) - F(x)\bigr) \ge 0$. At the remaining points set the difference quotient to zero. At differentiability points in the interior of the interval, $f_n(x) \to F'(x)$, so $F'$ is an almost-everywhere limit and is measurable.

> continued in proofs/imp.monotone-integral-derivative.en.2.md
