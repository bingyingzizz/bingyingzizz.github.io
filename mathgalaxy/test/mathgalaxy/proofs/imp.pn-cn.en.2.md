# imp.pn-cn · implication (derived) · draft translation

By the subspace topology, there are closed sets in $X$, say $F, G$, with $A = F \cap H$ and $B = G \cap H$. By `prop.perfectly-normal-zero`, continuous functions $f, g : X \to [0, 1]$ exist with $F = f^{-1}(0)$ and $G = g^{-1}(0)$. Put
$$U=\{x\in H:f(x)<g(x)\},\qquad V=\{x\in H:g(x)<f(x)\}.$$
The function $g-f$ is continuous when restricted to $H$, so $U,V$ are disjoint open sets in $H$. If $x\in A$, then $f(x)=0$. Also $A\cap B=\emptyset$, so $x\notin G$, whence $g(x)>0$, that is, $x\in U$. Likewise $B\subseteq V$.

Therefore $H$ is normal. Since $H$ was an arbitrary subspace, $X$ is completely normal.

> continued in proofs/imp.pn-cn.en.3.md
