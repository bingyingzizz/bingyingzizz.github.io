# imp.uniform-compact · implication · draft translation

thm.metric-compact-equiv + def.uniform-continuity + def.metric-continuity + cor.heine-borel ⇒ thm.uniform-continuity-compact

Two sequences whose mutual distance tends to zero and a common subsequential limit

Argue by contradiction. Suppose $f$ is continuous on the compact metric space $X$ but is not uniformly continuous. Then there exists $\varepsilon_0 > 0$ such that, for every $\delta > 0$, there are two points at distance less than $\delta$ whose images are at least $\varepsilon_0$ apart.

That is, for each $n$ one can choose two points in $X$ satisfying both conditions:

$$d(x_n, x_n') < \frac{1}{n}, \qquad \rho(f(x_n), f(x_n')) \ge \varepsilon_0$$

> continued in proofs/imp.uniform-compact.en.2.md
