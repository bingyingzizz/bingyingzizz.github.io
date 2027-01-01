# imp.zeta-log-derivative · implication · draft translation

**The logarithm of a single factor.** For $|w|<1$ put $B(w)=\sum_{k\ge1}w^k/k$. On each disk $|w|\le r<1$ the terms are bounded in modulus by $r^k$. The geometric series converges, so the Weierstrass M-test gives uniform convergence, and by `thm.holomorphic-derivative-convergence` termwise differentiation yields $B'(w)=\sum_{k\ge0}w^k=1/(1-w)$. Thus $(1-w)e^{B(w)}$ has derivative zero. Evaluating at $w=0$ shows that it is identically $1$, or $e^{B(w)}=(1-w)^{-1}$.

> continued in proofs/imp.zeta-log-derivative.en.3.md
