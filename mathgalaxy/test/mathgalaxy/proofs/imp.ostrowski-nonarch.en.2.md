# imp.ostrowski-nonarch · implication · draft translation

If every prime has absolute value $1$, then by the fundamental theorem of arithmetic, every nonzero integer has absolute value $1$. Taking quotients then gives the trivial absolute value. Hence some prime $p$ satisfies $0<|p|<1$.

Suppose $p\nmid m$, where $m$ is an arbitrary integer. Since $p$ is prime, $\gcd(p,m)=1$. By Bézout's identity choose integers $u,v$ such that $up+vm=1$; then
$$1=|up+vm|\le\max\{|u||p|,|v||m|\}\le\max\{|p|,|m|\}\le1.$$
Since $|p|<1$, necessarily $|m|=1$. In particular, every other prime has absolute value $1$.

> continued in proofs/imp.ostrowski-nonarch.en.3.md
