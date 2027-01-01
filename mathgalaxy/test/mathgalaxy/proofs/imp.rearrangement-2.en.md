# imp.rearrangement-2 · implication (derived) · draft translation

def.series + def.absolute-convergence + thm.comparison-test + thm.series-linearity + def.complex + prop.nonnegative-series-finite-subsum ⇒ thm.rearrangement

Decompose real and imaginary parts separately into positive and negative parts

First suppose $b_n\ge0$. By `prop.nonnegative-series-finite-subsum`, the sum of a nonnegative series is unchanged by any permutation, so $\sum b_{\sigma(j)}=\sum b_j$. In particular, taking $b_j=|a_j|$ shows by `def.absolute-convergence` that the rearranged series remains absolutely convergent.

> continued in proofs/imp.rearrangement-2.en.2.md
