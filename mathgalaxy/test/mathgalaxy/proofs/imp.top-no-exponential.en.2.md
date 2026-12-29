# imp.top-no-exponential · implication · draft translation

Since $\{1\}$ is open and evaluation is continuous at $(\mathbb Q,0)$, by `def.product-topology` there exist, in $E$, an open neighborhood of the point $\mathbb Q$, denoted $\mathcal W$, and an open neighborhood of the rational $0$, denoted $V$ such that each $U\in\mathcal W$ contains $V$.

**Construct a continuous family violating the requirement.** Choose $\delta>0$ with $(-\delta,\delta)\cap\mathbb Q\subseteq V$, then an irrational $0<a<\delta$, for example a sufficiently large integer $m$ gives $a=\sqrt2/m$. Define
$$U_n=\{q\in\mathbb Q:|q-a|>1/n\},\qquad n\ge1.$$
These open sets increase with union $\mathbb Q$, but none contains $V$ since $V$ contains rationals arbitrarily close to $a$.

> continued in proofs/imp.top-no-exponential.en.3.md
