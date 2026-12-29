# imp.ratio-geometric-comparison · implication · draft translation

thm.geometric-series + thm.comparison-test + thm.series-term-zero + thm.p-series ⇒ thm.ratio-test

Direct comparison of tails with a geometric series

If $q<1$, take $q<r<1$. From some $N$ onward, $a_{n+1}\le r a_n$, and induction gives $a_n\le a_Nr^{n-N}$. By `thm.geometric-series`, the partial sums on the right starting at $N$ converge to $a_N/(1-r)$; by `thm.comparison-test`, the original series converges.

If $q>1$, including $q=+\infty$, then from some $N$ onward $a_{n+1}>a_n$, so $a_n\ge a_N>0$. By `thm.series-term-zero` the original series diverges.

> continued in proofs/imp.ratio-geometric-comparison.en.2.md
