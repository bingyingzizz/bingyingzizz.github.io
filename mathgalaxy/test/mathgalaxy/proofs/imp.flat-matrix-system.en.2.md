# imp.flat-matrix-system · implication · draft translation

**Construction on a rectangle.** On an open rectangle whose closure is compact and contained in $U$, prescribe an initial value at one point. First solve $\partial_1F=FB_1$ along the horizontal line through that point, then solve $\partial_2F=FB_2$ along each vertical line. Here $B_i$ is $C^1$, and the facts about ordinary differential equations that are needed can be seen directly. For $P'=PB$ take the Frobenius norm and use its submultiplicativity from `prop.matrix-norm-basic`. Let $P_0$ equal the initial value, constant in time, define recursively $P_{\ell+1}(t)=\int_{t_0}^t P_\ell(s)B(s)\,\mathrm ds$, and let $P=\sum_{\ell\ge0}P_\ell$.

> continued in proofs/imp.flat-matrix-system.en.3.md
