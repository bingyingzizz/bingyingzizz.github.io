# imp.ring-monotone-sigma · implication · reviewed translation

**From monotone limits to disjoint unions.** Suppose $\mathfrak A$ is a monotone class. For pairwise disjoint members $B_n$, the finite unions $C_n=\bigcup_{j=1}^nB_j$ belong to the ring and increase with the index. Thus $\bigcup_n B_n=\bigcup_n C_n\in\mathfrak A$.

**From disjoint unions to arbitrary countable unions.** Suppose the ring is closed under countable disjoint unions. For any sequence $A_n\in\mathfrak A$, put $B_1=A_1$ and for $n\ge2$ set
$$B_n=A_n\setminus\bigcup_{j<n}A_j.$$
These sets remain in the ring and are pairwise disjoint. Each point in the original union is retained at its first occurrence, so $\bigcup_n A_n=\bigcup_n B_n\in\mathfrak A$.

> continued in proofs/imp.ring-monotone-sigma.en.3.md
