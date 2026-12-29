# imp.nested-bw · implication · draft translation

lem.nested-intervals + prop.limit-point-sequence ⇒ thm.bolzano-weierstrass

The nested interval theorem $\implies$ Bolzano–Weierstrass

Let $\{x_n\}$ be bounded. Choose $M > 0$ so that $x_n \in [-M, M]$ for every index. Begin the bisection with $I_0 = [-M, M]$.

Inductively, suppose $I_k$ has been constructed and contains infinitely many terms of $\{x_n\}$. Bisect $I_k$ at its midpoint. At least one half contains infinitely many terms (otherwise $I_k$ would contain only finitely many terms); take that half as $I_{k+1}$. Thus

- $I_0 \supseteq I_1 \supseteq \cdots$, each interval is closed, and its length is $2M / 2^{k} \to 0$.

By the nested interval theorem, $\bigcap_k I_k$ contains exactly one point $x$.

> continued in proofs/imp.nested-bw.en.2.md
