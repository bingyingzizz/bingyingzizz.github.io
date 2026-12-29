# imp.fa-lincont-bounded · implication · draft translation

def.bounded-operator + def.metric-continuity + def.lipschitz + def.linear-map ⇒ thm.linear-continuous-bounded

Translating to zero and scaling increments to obtain a uniform bound

If $\|u(x)\|\le C\|x\|$, then $\|u(x)-u(y)\|=\|u(x-y)\|\le C\|x-y\|$, so $u$ is a Lipschitz map. Conversely, if the Lipschitz condition is known, the last estimate in the same formula also holds. Fix $y$ and let $x\to y$. The right-hand side tends to zero, so $u$ is continuous everywhere, in particular at some point.

If $u$ is continuous at $x_0$, let $h\to0$. Then $u(h)=u(x_0+h)-u(x_0)\to0$. Hence it is continuous at zero.

> continued in proofs/imp.fa-lincont-bounded.en.2.md
