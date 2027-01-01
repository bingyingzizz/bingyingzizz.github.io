# imp.power-set-binary-functions · implication · draft translation

**$\chi_S$ is a map.** By `thm.product`, $X\times\{0,1\}$ is a set. Use the separation axiom schema to select all ordered pairs $(x,i)$ satisfying
$$(x\in S\wedge i=1)\vee(x\notin S\wedge i=0)$$
Every $x\in X$ satisfies exactly one of $x\in S$ and $x\notin S$, hence corresponds to precisely one $i$. This is the graph of $\chi_S$.

**The correspondences are inverse.** By the definition of the power set, $S\in\mathcal P(X)$ means precisely $S\subseteq X$. Since $0\ne1$, $\chi_S(x)=1$ if and only if $x\in S$, hence $\chi_S^{-1}(\{1\})=S$.

> continued in proofs/imp.power-set-binary-functions.en.3.md
