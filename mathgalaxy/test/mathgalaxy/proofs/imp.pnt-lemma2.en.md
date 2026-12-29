# imp.pnt-lemma2 · implication · draft translation

lem.psi-theta-sum + lem.primorial-bound ⇒ lem.psi-theta-asymptotic

Bounding the remaining tail for $k\ge2$ by $O(\sqrt{x}\log x)$

By `lem.psi-theta-sum`, $\psi(x)-\theta(x)=\sum_{k\ge2}\theta(x^{1/k})$. All terms are nonnegative, and a nonzero term requires $x^{1/k}\ge2$, or equivalently $k\le\log_2x$. Thus there are at most $\log_2x$ nonzero terms. Moreover, $\theta$ is nondecreasing, and $x^{1/k}\le\sqrt x$. By `lem.primorial-bound` we have $\theta(\sqrt x)\le\sqrt x\log4$, so for $x\ge1$,
$$0\le\psi(x)-\theta(x)\le(\log_2x)\,\theta(\sqrt x)\le2\sqrt x\log x=o(x).$$

> continued in proofs/imp.pnt-lemma2.en.2.md
