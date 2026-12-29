# Transfinite induction on ordinals: zero, successor, and limit steps　`thm.ordinal-induction`
English entry · root `../`
[in graph](../#n=thm.ordinal-induction)　·　[Chinese page (authoritative)](./thm.ordinal-induction.md)

1. Suppose that for every ordinal $\alpha$, if all $\beta<\alpha$ satisfy $P$, then $P(\alpha)$ holds. Then every ordinal satisfies $P$.
2. If the following three conditions hold, then every ordinal satisfies $P$:
   - $P(0)$ holds.
   - For every ordinal $\alpha$, $P(\alpha)$ implies $P(\alpha+1)$.
   - For every limit ordinal $\lambda$, if all $\alpha<\lambda$ satisfy $P$, then $P(\lambda)$ holds.

When an ordinal $\kappa$ is fixed, if the preceding conditions are verified only for ordinals not exceeding $\kappa$, then all ordinals not exceeding $\kappa$ satisfy $P$.

> continued in nodes/thm.ordinal-induction.en.3.md
