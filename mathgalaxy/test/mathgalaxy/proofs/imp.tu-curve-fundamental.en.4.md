# imp.tu-curve-fundamental · implication · draft translation

**Reconstruct the curve.** The function $T$ is continuous, so by `prop.integrable-examples` it can be integrated componentwise. Put
$$\gamma(s)=p+\int_{s_0}^sT(t)\,\mathrm dt.$$
By `thm.ftc-riemann-part1`, $\gamma'=T$, with one-sided difference quotients at included endpoints. Thus $\gamma''=\kappa N$. Since $\kappa>0$, $N$ is indeed the principal normal, and the third row $B'=-\tau N$ yields the specified torsion. If $\kappa\in C^1$, by $N\in C^1$ we obtain $\gamma''\in C^1$. Conversely, if $\gamma\in C^3$, then $\gamma''$ is nonzero, so $\kappa=\lVert\gamma''\rVert\in C^1$.

> continued in proofs/imp.tu-curve-fundamental.en.5.md
