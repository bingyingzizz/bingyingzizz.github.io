# imp.ratio-test-eventual · implication · reviewed translation

**1.** Induction on $n\ge N$ gives $u_n\le q^{n-N}u_N=Cq^{n}$, where $C=u_Nq^{-N}>0$. By `thm.geometric-series`, $\sum q^n$ converges. In `thm.series-linearity` take the first series to be $\sum q^n$, its coefficient to be $C$, and the second coefficient to be $0$; this gives convergence of $\sum Cq^n$ (removing the first term of index $0$ merely changes partial sums by a constant). By comparison, $\sum u_n$ converges.

**2.** For $n\ge N$ we have $u_{n+1}\ge u_n$, hence $u_n\ge u_N>0$. The terms do not tend to $0$; by `thm.series-term-zero`, $\sum u_n$ diverges.

> continued in proofs/imp.ratio-test-eventual.en.3.md
