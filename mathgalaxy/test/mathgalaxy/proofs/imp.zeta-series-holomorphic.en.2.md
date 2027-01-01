# imp.zeta-series-holomorphic · implication · draft translation

On this closed half-plane, $|n^{-s}|\le n^{-1-\delta}$. Also,
$$\log n=\int_1^n\frac{dt}{t}\le\int_1^n t^{\delta/2-1}\,dt\le(2/\delta)n^{\delta/2}$$
so $|(\log n)n^{-s}|\le (2/\delta)n^{-1-\delta/2}$. By `thm.p-series`, both series formed by summing these bounds converge. The Weierstrass M-test therefore gives absolute and uniform convergence of both series. Every compact subset of the open half-plane lies in one of these closed half-planes. The partial sums are entire; the `thm.weierstrass-convergence` now gives holomorphy, and `thm.holomorphic-derivative-convergence` gives the derivative formula.

[Chinese original](./imp.zeta-series-holomorphic.md)
