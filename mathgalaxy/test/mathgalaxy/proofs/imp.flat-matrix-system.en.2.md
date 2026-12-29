# imp.flat-matrix-system · implication · draft translation

**Construction on a rectangle.** Prescribe an initial value at a point of an open rectangle whose closure is compact and contained in $U$. First solve $\partial_1F=FB_1$ along the horizontal line through that point, and then solve $\partial_2F=FB_2$ along each vertical line. Here $B_i$ is $C^1$, and the required facts about ordinary differential equations can be seen directly. For $P'=PB$, use the Frobenius norm and its submultiplicativity from `prop.matrix-norm-basic`. Let $P_0$ be the initial value, independent of time. Define recursively $P_{\ell+1}(t)=\int_{t_0}^t P_\ell(s)B(s)\,\mathrm ds$, and set $P=\sum_{\ell\ge0}P_\ell$.

> continued in proofs/imp.flat-matrix-system.en.3.md
