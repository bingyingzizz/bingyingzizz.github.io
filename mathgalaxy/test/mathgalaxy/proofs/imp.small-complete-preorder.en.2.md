# imp.small-complete-preorder · implication · draft translation

For each subset $S\subseteq M$, the universal property of products gives a unique $h_S:X\to P$ such that when $m\in S$, $p_mh_S=f$, and when $m\notin S$, $p_mh_S=g$. If $S\ne T$, choose $m$ belonging to exactly one of them. Then $p_mh_S\ne p_mh_T$, so $h_S\ne h_T$. Hence $S\mapsto h_S$ is an injection from the power set $\mathcal P(M)$ into $M$. Send $h_S$ back to $S$ and send all other elements of $M$ to $\emptyset$. This gives a surjection $M\to\mathcal P(M)$, contradicting `thm.cantor`. Thus there is at most one morphism between any two objects.

> continued in proofs/imp.small-complete-preorder.en.3.md
