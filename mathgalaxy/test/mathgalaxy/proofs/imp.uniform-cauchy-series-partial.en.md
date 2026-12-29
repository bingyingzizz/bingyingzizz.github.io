# imp.uniform-cauchy-series-partial · implication (derived) · draft translation

prop.uniform-cauchy-criterion ⇒ thm.uniform-cauchy-series

Applying the criterion for sequences of functions directly to the partial sums

Put $S_n=\sum_{j=1}^n u_j$. By `prop.uniform-cauchy-criterion`, the partial sums converge uniformly if and only if they form a uniformly Cauchy sequence. Interchanging the indices only changes the sign of the difference, which is zero for equal indices. Thus it suffices to check $n>m$. Substituting $S_n-S_m=\sum_{j=m+1}^n u_j$ gives the result.

[Chinese original](./imp.uniform-cauchy-series-partial.md)
