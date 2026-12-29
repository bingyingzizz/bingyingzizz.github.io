# imp.hartogs-zorn · implication (derived) · draft translation

(with the convention $S(\emptyset ) = P$). Note that "$C$ has an upper bound" and "$S(C) \ne \emptyset$" are different conditions: $S$ requires a **strict** upper bound.

**③ Transfinite recursion.** Let $\kappa$ be the Hartogs ordinal of $P$. For each $\alpha<\kappa$ and any function with domain $\alpha$, denoted $g$, put $C_g=P\cap\operatorname{ran}(g)$.

If $S(C_g)$ is nonempty, put $G(g)=\varphi(S(C_g))$; otherwise put $G(g)=\varphi(P)$. By `thm.recursion-wellorder`, there exists $p:\kappa\to P$ satisfying $p(\alpha)=G(p\upharpoonright\alpha)$.

> continued in proofs/imp.hartogs-zorn.en.3.md
