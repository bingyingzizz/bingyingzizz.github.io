# imp.measure-props · implication · reviewed translation

**(c) Continuity from below.** Suppose $E_{1} \subseteq E_{2} \subseteq \cdots$.

Put $A_{1} = E_{1}$ and $A_{j} = E_{j} \setminus E_{j-1}$ for $j \ge 2$. Then the sets $A_{j}$ are pairwise disjoint and $\bigcup A_{j} = \bigcup E_{j}$.

By countable additivity,

$$\mu(\bigcup_j E_j) = \sum_j \mu(A_j) = \lim_{n\to\infty} \sum_{j=1}^{n} \mu(A_j) = \lim_{n\to\infty} \mu(E_n)$$

**(d) Continuity from above.** Suppose $E_{1} \supseteq E_{2} \supseteq \cdots$ and $\mu (E_{1}) < \infty$.

Put $F_{j} = E_{1} \setminus E_{j}$. Then $F_{1} \subseteq F_{2} \subseteq \cdots$ and $\bigcup F_{j} = E_{1} \setminus \bigcap E_{j}$.

By (c) and (a),

> continued in proofs/imp.measure-props.en.3.md
