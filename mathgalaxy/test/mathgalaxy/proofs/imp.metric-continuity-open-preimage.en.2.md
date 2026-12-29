# imp.metric-continuity-open-preimage · implication · draft translation

**Pointwise continuity implies open inverse images.** Suppose $f : (X,d) \to (Y,\rho)$ satisfies the $\varepsilon$-$\delta$ condition at every point, $V \subseteq Y$ is open, and $x_0 \in f^{-1}(V)$. By `prop.metric-ball-basis` there exists $\varepsilon > 0$ such that $B_Y(f(x_0), \varepsilon) \subseteq V$. The pointwise condition supplies $\delta > 0$ such that $f(B_X(x_0, \delta)) \subseteq B_Y(f(x_0), \varepsilon)$, hence $B_X(x_0, \delta) \subseteq f^{-1}(V)$. As $x_0$ ranges over the points in the inverse image, $f^{-1}(V)$ is a union of open balls and is open in $X$. This is precisely the condition of `def.continuous-map`.

> continued in proofs/imp.metric-continuity-open-preimage.en.3.md
