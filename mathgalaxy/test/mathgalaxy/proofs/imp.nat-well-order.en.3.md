# imp.nat-well-order · implication · draft translation

**The least nonzero limit ordinal.** The set $\omega$ contains $0$. If $n\in\omega$, then $n\in S(n)\in\omega$, so $\omega$ has no greatest element and is a limit ordinal. Conversely, let $\lambda$ be a nonzero limit ordinal. By transitivity of ordinals, the least element of $\lambda$ can only be $0$. By `prop.ordinal-successor-limit`, every $x\in\lambda$ satisfies $x+1\in\lambda$. Thus $\lambda$ is inductive, and by the minimality in `thm.omega` we have $\omega\subseteq\lambda$.

> continued in proofs/imp.nat-well-order.en.4.md
