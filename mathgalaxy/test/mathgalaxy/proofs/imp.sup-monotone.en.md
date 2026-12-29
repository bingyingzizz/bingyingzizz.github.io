# imp.sup-monotone · implication · draft translation

thm.real-ordered-field + prop.real-sup-approximation ⇒ thm.monotone-convergence

The least upper bound property $\implies$ convergence of bounded monotone sequences

Let $\{x_n\}$ be increasing and bounded above. Set $s := \sup_{n} x_n$; by the least-upper-bound property, this supremum exists because the set is nonempty and bounded above.

We must prove $x_n \to s$.

Given $\varepsilon > 0$,

by `prop.real-sup-approximation`, there is $N$ such that $x_N > s - \varepsilon$.

By monotonicity, whenever $n \ge N$, we have $x_n \ge x_N > s - \varepsilon$;
also $x_n \le s$ always holds.

Thus whenever $n \ge N$, we have $|x_n - s| < \varepsilon$.

The decreasing, bounded-below case follows similarly by taking $\inf$. ∎

> continued in proofs/imp.sup-monotone.en.2.md
