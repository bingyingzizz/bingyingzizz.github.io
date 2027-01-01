# imp.stone-locally-constant-dense · implication · draft translation

If $S$ is empty, take its unique empty map. Otherwise, given $\varepsilon>0$, by continuity the preimages of open balls $f^{-1}(B(m,\varepsilon/2))$ as $m\in M$ varies form an open cover of $S$. By `prop.stone-clopen-refinement`, take a finite pairwise disjoint nonempty clopen refinement $(C_i)$. For each $i$ choose $m_i\in M$ such that $C_i\subseteq f^{-1}(B(m_i,\varepsilon/2))$, and put $g(x)=m_i$ on $C_i$. The preimage of any subset under $g$ is a union of clopen blocks, so $g$ is continuous into the discrete topology. For every $x\in C_i$ we have $d(f(x),g(x))<\varepsilon/2$, hence

$$\sup_{x\in S}d(f(x),g(x))\le\varepsilon/2<\varepsilon.$$

> continued in proofs/imp.stone-locally-constant-dense.en.3.md
