# imp.pn-cn · implication (derived) · draft translation

By the definition of the subspace topology, the ambient space $X$ has closed sets $F, G$ with $A = F \cap H$ and $B = G \cap H$. By `prop.perfectly-normal-zero` there are continuous functions $f, g : X \to [0, 1]$ satisfying $F = f^{-1}(0)$ and $G = g^{-1}(0)$. Put
$$U=\{x\in H:f(x)<g(x)\},\qquad V=\{x\in H:g(x)<f(x)\}.$$
The restriction of $g-f$ to $H$ is continuous, so $U,V$ are disjoint open sets in $H$. If $x\in A$, then $f(x)=0$. Furthermore $A\cap B=\emptyset$, so $x\notin G$, hence $g(x)>0$, i.e. $x\in U$. Similarly $B\subseteq V$.

Therefore $H$ is normal. Since $H$ is an arbitrary subspace, $X$ is completely normal.

> continued in proofs/imp.pn-cn.en.3.md
