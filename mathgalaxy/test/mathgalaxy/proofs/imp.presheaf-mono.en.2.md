# imp.presheaf-mono · implication · reviewed translation

If $\varphi$ is epic, take the pushout $P=T'\sqcup_T T'$ and write its two structure maps as $j_1,j_2:T'\to P$. By $j_1\varphi=j_2\varphi$ and right cancellability, $j_1=j_2$. Colimits of presheaves are computed objectwise. Thus $P(X)$ is obtained from the disjoint union of two copies of $T'(X)$ by identifying the two copies of each $\varphi_X(t)$. If $u\in T'(X)$ is not in the image, its two copies are not identified, hence $(j_1)_X(u)\ne(j_2)_X(u)$, a contradiction.

A typical use of Yoneda is to **turn a question about elements into one about arrows by viewing elements as arrows from $h_{X}$ to $T$**.

[Chinese original](./imp.presheaf-mono.md)
