# ana.sup-extension · analogy · reviewed translation

thm.mct ~ def.series

Taking a supremum to handle infinitely many values at once

A series of nonnegative terms is the supremum of its partial sums. If nonnegative measurable functions $f_n$ increase to $f$, the monotone convergence theorem gives $\int f=\sup_n\int f_n$. Both arguments use the existence of suprema in $[0,\infty]$ for increasing sequences of nonnegative numbers.

Interchanging the integral and the supremum requires proof. Monotonicity immediately gives $\sup_n\int f_n\le\int f$. The reverse inequality follows by approximation with simple functions and continuity of measure from below.

> continued in proofs/ana.sup-extension.en.2.md
