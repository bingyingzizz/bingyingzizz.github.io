# imp.james-banach-alaoglu · implication · draft translation

**Constructing the functional.** By `thm.banach-alaoglu` and `prop.compact-fip`, choose $z$ belonging to the weak-star closure of every $\{g_j:j\ge n\}$. Since $g_j\in C_j$, $z\in K$. Define $P_n=\sum_{i=1}^n b_i(g_i-z)$, $P_0=0$. In the extraction lemma take $v=\sum_{i=1}^n b_i g_i$ and $t=\sum_{i=1}^n b_i$, and substitute respectively $h=z$ and $h=a$; then $\|P_n\|=\|S_n\|$. By `prop.dual-complete`, the dual space is complete. The convex combinations and their weak-star cluster point all lie in the weak-star closed dual unit ball, so $\|g_i-z\|\le2$; since also $b_i\le 2^{-i}$, the norm of a difference of partial sums is bounded by twice the corresponding geometric-series tail. Thus

> continued in proofs/imp.james-banach-alaoglu.en.11.md
