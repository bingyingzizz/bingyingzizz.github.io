# imp.uniform-lebesgue-number · implication (derived) · draft translation

lem.lebesgue-number + def.metric-continuity + def.uniform-continuity + cor.heine-borel ⇒ thm.uniform-continuity-compact

Choosing a uniform scale from an open cover

Fix $\varepsilon>0$. By continuity, each $x\in X$ has an open neighborhood $U_x$ on which $\rho(f(y),f(x))<\varepsilon/2$. Apply to the cover $\{U_x:x\in X\}$ the result `lem.lebesgue-number` to obtain $\delta>0$.

If $d(y,z)<\delta$, the two-point set $\{y,z\}$ has diameter less than $\delta$. Thus $y,z$ both belong to some $U_x$. Consequently,
$$\rho(f(y),f(z))\le \rho(f(y),f(x))+\rho(f(x),f(z))<\varepsilon.$$
This $\delta$ was fixed before choosing $y,z$.

> continued in proofs/imp.uniform-lebesgue-number.en.2.md
