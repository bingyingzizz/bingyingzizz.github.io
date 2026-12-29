# imp.linear-ode-system · implication · draft translation

**Uniqueness on compact subintervals.** Every $C^1$ solution satisfies the integral equation above by `thm.ftc-riemann-part2`. The difference of two solutions $D$ therefore satisfies $D(s)=\int_{s_0}^sA(t)D(t)\,\mathrm dt$, and iterating gives
$$|D(s)|\le\max_J|D|\,\frac{L^j|s-s_0|^j}{j!}.$$
The right-hand side is a constant times the general term of a convergent series; letting $j\to\infty$ gives $D=0$.

**Entire interval.** Every point of $I$ belongs with $s_0$ to some such compact subinterval. The intersection of two such subintervals is still an interval containing $s_0$, so by uniqueness the solutions agree on their overlap. They glue to the unique solution on $I$.

[Chinese original](./imp.linear-ode-system.md)
