# imp.linear-ode-system · implication · draft translation

`prop.weierstrass-m-test` and `thm.uniform-limit-continuous`, $X=\sum_{j\ge0}P_j$ converges uniformly and is continuous. Since $A$ is bounded on $J$, uniform convergence is retained after left multiplication by $A$. Use `thm.uniform-limit-integral` to integrate term by term, obtaining
$$X(s)=X_0+\int_{s_0}^s A(t)X(t)\,\mathrm dt.$$
By `thm.ftc-riemann-part1`, $X'=AX$. At an endpoint the one-sided difference quotient of the integral is the average of the continuous integrand over a shrinking interval, tending to the endpoint value. The right-hand side is continuous, so $X\in C^1$.

> continued in proofs/imp.linear-ode-system.en.4.md
