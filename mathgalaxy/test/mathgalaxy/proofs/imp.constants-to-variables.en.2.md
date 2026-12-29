# imp.constants-to-variables · implication · draft translation

**Avoid name collisions.** Assign each variable of $V_0$ a distinct fresh variable not occurring in $d$, any $\gamma_i$ or $\varphi$, and not belonging to $V_0$. Replace every variable in $d$ belonging to $V_0$ by its corresponding fresh variable to obtain $d'$. This renaming is injective on all variables occurring in $d$, so it preserves free and bound occurrences and is compatible with substitution. It maps logical axioms to axioms of the same kind, preserves both rules and the free-variable condition on generalization, and maps formulas differing only by bound-variable renaming to formulas still differing only in this way. Thus $d'$ remains a derivation. Variables in $V$ do not occur freely in $\gamma_i^c$ o

> continued in proofs/imp.constants-to-variables.en.3.md
