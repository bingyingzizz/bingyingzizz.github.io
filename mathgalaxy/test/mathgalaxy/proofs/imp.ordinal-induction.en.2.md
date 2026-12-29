# imp.ordinal-induction · implication · draft translation

**Part 1.** Assume the condition holds and take an arbitrary ordinal $\alpha$. By `prop.ordinal-successor-limit`, $\alpha+1$ is an ordinal, and membership strictly well-orders it. By `ax.sep`, form
$$S=\{\beta\in\alpha+1:P(\beta)\}.$$
Suppose $\beta\in\alpha+1$, and that all elements of $\alpha+1$ preceding $\beta$ belong to $S$. By `lem.ordinal-elements`, these elements are precisely all $\gamma<\beta$. The hypothesis yields $P(\beta)$, that is, $\beta\in S$. Apply to the well-ordered set $\alpha+1$ the transfinite induction principle in `thm.wellorder-induction` to obtain $S=\alpha+1$. In particular, $P(\alpha)$ holds.

> continued in proofs/imp.ordinal-induction.en.3.md
