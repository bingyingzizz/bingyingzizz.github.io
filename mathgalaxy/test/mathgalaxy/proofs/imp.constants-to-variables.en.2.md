# imp.constants-to-variables · implication · draft translation

**Avoiding collisions of names.** Assign every variable in $V_0$ a distinct fresh variable, none occurring in $d$, the various $\gamma_i$, or $\varphi$, and none belonging to $V_0$. Uniformly substitute the corresponding fresh variables for the variables in $d$ belonging to $V_0$, obtaining $d'$. This renaming is injective on all variables occurring in $d$, so it preserves free and bound occurrences and is compatible with substitution. It maps a logical axiom to an axiom of the same kind, preserves both inference rules and the free-variable condition of generalization, and takes formulas differing only by bound-variable renaming to formulas of that same relation. Hence $d'$ is still a derivation. None of the vari

> continued in proofs/imp.constants-to-variables.en.3.md
