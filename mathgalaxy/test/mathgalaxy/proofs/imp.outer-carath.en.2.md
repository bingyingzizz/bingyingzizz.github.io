# imp.outer-carath · implication · draft translation

$$\mu^*(E) = \mu^*(E\cap A) + \mu^*(E\cap A^c) = \mu^*(E\cap A\cap B) + \mu^*(E\cap A\cap B^c) + \mu^*(E\cap A^c\cap B) + \mu^*(E\cap A^c\cap B^c)$$

The first three terms on the right together $\ge \mu^{*}(E\cap (A\cup B))$ (subadditivity), and the last $= \mu^{*}(E\cap (A\cup B)^{c})$. The reverse inequality holds automatically by subadditivity, so $A \cup B \in \mathcal{M}$.

**2. $\mathcal{M}$ is a $\sigma$-algebra.** Let $A_{j} \in \mathcal{M}$ be pairwise disjoint, $A = \bigcup A_{j}$. For any $E$ induction gives

$$\mu^*(E \cap \bigcup_{j\le n} A_j) = \sum_{j\le n} \mu^*(E \cap A_j)$$

> continued in proofs/imp.outer-carath.en.3.md
