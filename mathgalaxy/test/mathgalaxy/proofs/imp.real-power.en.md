# imp.real-power · implication · draft translation

thm.nth-root + lem.archimedean + thm.real-ordered-field + prop.power-rules + def.real-power + cor.archimedean-epsilon + prop.nonnegative-power-monotone ⇒ prop.real-power-laws

First Take Common Denominators, Then Approximate a Real Exponent from Below

**Well-definedness of rational exponents.** Suppose $m/n = m'/n'$ ($n, n' \ge 1$); then $mn' = m'n$. First compare the two powers using the laws of integer exponents.

$$(a^{m})^{n'} = a^{mn'} = a^{m'n} = (a^{m'})^{n}.$$

By the uniqueness statement in `thm.nth-root` (both sides are positive), $\sqrt[nn']{(a^{m})^{n'}} = \sqrt[nn']{(a^{m'})^{n}}$, i.e. $\sqrt[n]{a^{m}} = \sqrt[n']{a^{m'}}$. Thus $a^{r}$ depends only on $r$.

> continued in proofs/imp.real-power.en.2.md
