# imp.completeness-cycle · implication · draft translation

def.ordered-field + def.bound + def.abs ⇒ thm.completeness-equivalent

From suprema to bisection and back to suprema via Cauchy completeness

(1) implies (2). Take the supremum $s$ of the terms. Given any $\varepsilon>0$, some term is greater than $s-\varepsilon$, and all subsequent terms lie in $(s-\varepsilon,s]$.

(2) implies (3). The left endpoints are nondecreasing and bounded above, hence have a limit. The difference of the endpoints tends to zero, so the right endpoints have the same limit. Fix any interval. All subsequent endpoints lie in it, so their common limit belongs to it. The distance between any two common points is at most the length of every interval, hence they coincide.

> continued in proofs/imp.completeness-cycle.en.2.md
