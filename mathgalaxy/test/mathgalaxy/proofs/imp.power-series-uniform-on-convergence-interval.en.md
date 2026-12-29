# imp.power-series-uniform-on-convergence-interval · implication · draft translation

thm.convergence-radius + thm.uniform-abel-dirichlet + def.power-series + def.uniform-convergence ⇒ thm.power-series-uniform-on-convergence-interval

Apply an Abel-type estimate at the endpoint

For the series in `def.power-series` centered at $x_0$, denote the radius of convergence by $R$. If $R=0$, then $I=\{x_0\}$ and $[a,b]$ must be a singleton, so convergence at that point suffices. Now suppose $R>0$.

By the radius of convergence theorem, $I$ contains every point satisfying $|x-x_0|<R$ and no point satisfying $|x-x_0|>R$. Thus $I$ is an interval containing the center $x_0$, possibly degenerating to a point in the general case.

> continued in proofs/imp.power-series-uniform-on-convergence-interval.en.2.md
