# imp.rearrangement-2 · implication (derived) · reviewed translation

def.series + def.absolute-convergence + thm.comparison-test + thm.series-linearity + def.complex ⇒ thm.rearrangement

Decompose real and imaginary parts separately into positive and negative parts

First suppose $b_n\ge0$. For each $k$ let $J=\max_{1\le j\le k}\sigma(j)$; then $\sum_{j=1}^k b_{\sigma(j)}\le\sum_{j=1}^J b_j$. Taking suprema of partial sums using `def.series` and then comparing in the opposite direction using the inverse permutation gives $\sum b_{\sigma(j)}=\sum b_j$. In particular, taking $b_j=|a_j|$ shows by `def.absolute-convergence` that the rearranged series remains absolutely convergent.

> continued in proofs/imp.rearrangement-2.en.2.md
