# imp.finite-power-set-count · implication · draft translation

**Cardinality of a disjoint union.** First prove that if $F,G$ are disjoint and respectively have exactly $m,k$ elements, then $F\cup G$ has exactly $m+k$ elements. Induct on $k$. When $k=0$, $G=\emptyset$, and the conclusion holds. Assume the conclusion holds for $k$ and $G$ has exactly $k+1$ elements. Since $k+1=k\cup\{k\}$, choose a bijection $G\to k+1$ and let $g\in G$ correspond to $k$. Then $G\setminus\{g\}$ has exactly $k$ elements. The induction hypothesis yields a bijection $F\cup(G\setminus\{g\})\to m+k$. Sending $g$ to $m+k$ then gives a bijection from $F\cup G$ to $(m+k)\cup\{m+k\}=m+(k+1)$.

> continued in proofs/imp.finite-power-set-count.en.3.md
