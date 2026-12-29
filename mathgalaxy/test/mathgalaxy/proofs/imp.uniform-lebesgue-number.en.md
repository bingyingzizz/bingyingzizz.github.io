# imp.uniform-lebesgue-number · implication (derived) · draft translation

lem.lebesgue-number + def.metric-continuity + def.uniform-continuity + cor.heine-borel ⇒ thm.uniform-continuity-compact

Choosing a uniform scale from an open cover

Given $\varepsilon>0$, continuity ensures that every $x\in X$ has an open neighbourhood $U_x$ in which $\rho(f(y),f(x))<\varepsilon/2$. For the cover $\{U_x:x\in X\}$, apply `lem.lebesgue-number` to obtain $\delta>0$.

If $d(y,z)<\delta$, the diameter of the set $\{y,z\}$ is less than $\delta$, so $y,z$ belong to a common $U_x$. Hence
$$\rho(f(y),f(z))\le \rho(f(y),f(x))+\rho(f(x),f(z))<\varepsilon.$$
This $\delta$ was fixed before choosing $y,z$.

> continued in proofs/imp.uniform-lebesgue-number.en.2.md
