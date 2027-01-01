# imp.uniform-compact · implication · draft translation

thm.metric-compact-equiv + def.uniform-continuity + def.metric-continuity + cor.heine-borel ⇒ thm.uniform-continuity-compact

Two sequences whose mutual distance tends to zero and a common subsequential limit

Argue by contradiction. Suppose $f$ is continuous on a compact metric space $X$, but not uniformly continuous. Then some $\varepsilon_0 > 0$ has the property that for every $\delta > 0$ we can find two points whose distance is less than $\delta$ but whose function values differ by at least $\varepsilon_0$.

That is, for each $n$ we can choose within $X$ two points satisfying both conditions:

$$d(x_n, x_n') < \frac{1}{n}, \qquad \rho(f(x_n), f(x_n')) \ge \varepsilon_0$$

> continued in proofs/imp.uniform-compact.en.2.md
