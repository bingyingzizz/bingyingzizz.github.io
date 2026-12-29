# imp.nbv-density-derivative · implication · draft translation

By `thm.rn-complex`, we have $\mu_F=\lambda+f\,m$, where $\lambda\perp m$. The absolutely continuous part is finite, so $f\in L^1(m)$. By `prop.total-variation-basics`, the total variation of a complex measure is a finite positive measure. A finite positive Borel measure on the real line is regular, so the original complex measure is regular. Take $h>0$. The left and right difference quotients are $\mu_F((x-h,x])/h$ and $\mu_F((x,x+h])/h$, respectively. Set $r=2h$. Both families of intervals are contained in $B(x,r)$, have one quarter of the ball's length, and thus shrink nicely. By the measure differentiation theorem they both converge almost everywhere to $f(x)$, so $F'=f$ almost everywhere.

> continued in proofs/imp.nbv-density-derivative.en.3.md
