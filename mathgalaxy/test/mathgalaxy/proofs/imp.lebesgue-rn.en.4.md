# imp.lebesgue-rn · implication · draft translation

**③ Claim that $\lambda := \nu - f\,d\mu$ is singular with respect to $\mu$.** $\lambda(E) := \nu(E) - \int_E f\,d\mu \ge 0$ is a finite measure (by $f \in \mathcal{F}$). Suppose instead $\lambda \not\perp \mu$. The **lemma** (`lem.singular-or-lower-bound`) gives $\varepsilon > 0$ and $E \in \mathcal{M}$, $\mu(E) > 0$ such that $\lambda \ge \varepsilon\mu$ on measurable subsets of $E$, i.e. for every $B \in \mathcal{M}$,

$$\int_B (f + \varepsilon\chi_E)\,d\mu \le \int_B f\,d\mu + \lambda(B \cap E) \le \nu(B)$$

> continued in proofs/imp.lebesgue-rn.en.5.md
