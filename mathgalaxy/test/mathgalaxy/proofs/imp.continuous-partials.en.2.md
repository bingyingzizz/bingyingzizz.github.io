# imp.continuous-partials · implication · draft translation

Set $\varepsilon(h)=\max_{i,j}|\partial_j f_i(\xi_{ij})-\partial_j f_i(a)|$. Every intermediate point has distance from $a$ at most $\|h\|$, so $\varepsilon(h)\to0$. Summing along the segments and subtracting the linear term $\sum_j h_j\partial_j f_i(a)$, the error in each component is at most $\varepsilon(h)\sum_j|h_j|\le n\varepsilon(h)\|h\|$, hence the vector error is $o(\|h\|)$.

[Chinese original](./imp.continuous-partials.md)
