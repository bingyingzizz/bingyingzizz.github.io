# imp.fermat · implication · draft translation

def.local-extremum + def.derivative + def.function-limit-onesided + prop.limit-order-preservation ⇒ thm.fermat

Definitions of the derivative and local extrema $\implies$ Fermat's lemma

Suppose $x_0$ is an interior point of local maximum. For a minimum reverse the inequalities. By definition there is a $\delta > 0$ such that $|x - x_0| < \delta$ implies $f(x) \le f(x_0)$. Shrink $\delta$ if necessary so that all such $x$ lie in the domain of $f$.

For $0 < h < \delta$ we have $f(x_0 + h) - f(x_0) \le 0$, so the difference quotient is $\le 0$. For $-\delta < h < 0$ its numerator is $\le 0$ and its denominator is $< 0$, so the quotient is $\ge 0$.

> continued in proofs/imp.fermat.en.2.md
