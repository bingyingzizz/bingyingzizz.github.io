# imp.measure-props · implication · reviewed translation

def.measure ⇒ prop.measure-basic

Measure axioms $\implies$ monotonicity, countable subadditivity, continuity from below, and continuity from above when the first set has finite measure

Let $\mu$ be a measure.

**(a) Monotonicity.** Suppose $E \subseteq F$. Then $F = E \cup (F \setminus E)$ is a disjoint union, so $\mu (F) = \mu (E) + \mu (F \setminus E) \ge \mu (E)$ by nonnegativity.

**(b) Subadditivity.** Put $F_{j} = E_{j} \setminus (E_{1} \cup \cdots \cup E_{j-1})$. The sets $F_{j}$ are pairwise disjoint, $\bigcup F_{j} = \bigcup E_{j}$ and $F_{j} \subseteq E_{j}$. By countable additivity and (a),

$$\mu(\bigcup_j E_j) = \mu(\bigcup_j F_j) = \sum_j \mu(F_j) \le \sum_j \mu(E_j)$$

> continued in proofs/imp.measure-props.en.2.md
