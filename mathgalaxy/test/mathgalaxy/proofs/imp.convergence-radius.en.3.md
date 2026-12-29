# imp.convergence-radius · implication (derived) · draft translation

**Determining convergence and divergence.** If $0<r<R$, choose $r<s<R$. Then $C=\sup_n |a_n|s^n$ is finite, and $|a_n|r^n\le C(r/s)^n$. By `thm.geometric-series` and `thm.comparison-test`, the series of moduli converges, which is absolute convergence by `def.absolute-convergence`. If $r>R$, then $r\notin B$, and the terms of the original series are unbounded. By `def.series`, partial sums of a convergent series converge, and differences of successive partial sums tend to zero; hence the original series diverges.

> continued in proofs/imp.convergence-radius.en.4.md
