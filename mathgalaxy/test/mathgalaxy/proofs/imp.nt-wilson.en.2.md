# imp.nt-wilson · implication · draft translation

**Forward direction: suppose $p$ is prime.** For $p=2$: $(2-1)!=1\equiv-1\pmod2$. Let $p$ be an odd prime, so $G=(\mathbb{Z}/p\mathbb{Z})^{\times}=\{1,\ldots,p-1\}$ (since $p$ is prime). In the field $\mathbb{F}_p$, the equation $x^2=1$ has at most two roots, namely $[1]$ and $[-1]$, and since $p$ is odd, $[1]\ne[-1]$. Pair the remaining $p-3$ elements by $x\leftrightarrow x^{-1}$ into $(p-3)/2$ pairs of distinct elements ($x=x^{-1}$ means $x^2=1$), each pair having product $1$. Hence
$$(p-1)!\equiv1\cdot(-1)\cdot1^{(p-3)/2}=-1\pmod p.$$

> continued in proofs/imp.nt-wilson.en.3.md
