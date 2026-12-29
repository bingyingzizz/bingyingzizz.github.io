# imp.stone-clopen-refinement · implication · draft translation

**Clopen basis.** By `thm.stone-profinite`, write $S=\varprojlim_{i\in I}S_i$ where $I$ is directed, each $S_i$ is finite discrete and $\pi_i:S\to S_i$ is a projection. Suppose $s\in U$ and $U$ is open. By the definition of product topology there is a finite index set $T\subseteq I$ such that every $t\in S$ satisfying $\pi_i(t)=\pi_i(s)$ ($i\in T$) lies in $U$. Choose $j$ an upper bound of $T$. The transition maps send coordinate $j$ to all coordinates in $T$, so
$$s\in\pi_j^{-1}(\pi_j(s))\subseteq U.$$
Singletons in $S_j$ are clopen, hence these fibers are clopen and form a basis of the topology of $S$.

> continued in proofs/imp.stone-clopen-refinement.en.3.md
