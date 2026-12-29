# imp.outer-carath · implication · draft translation

(at each step use $A_{n}$ to split $E \cap B_{n}$, where $B_{n} := \bigcup_{j \le n}A_{j}$ belongs to $\mathcal{M}$ by step 1). Since $B_{n} \in \mathcal{M}$, split $E$ using $B_{n}$, then apply monotonicity ($B_{n}^{c} \supseteq A^{c}$):

$$\mu^*(E) = \mu^*(E\cap B_{n}) + \mu^*(E\cap B_{n}^{c}) \ge \sum_{j\le n}\mu^*(E\cap A_{j}) + \mu^*(E\cap A^{c}).$$

Let $n \to \infty$ and apply countable subadditivity again:

$$\mu^*(E) \ge \sum_{j}\mu^*(E\cap A_{j}) + \mu^*(E\cap A^{c}) \ge \mu^*(E\cap A) + \mu^*(E\cap A^{c}) \ge \mu^*(E),$$

The last step is subadditivity. Hence all inequalities are equalities, in particular

$$\mu^*(E) = \mu^*(E\cap A) + \mu^*(E\cap A^c),$$

> continued in proofs/imp.outer-carath.en.4.md
