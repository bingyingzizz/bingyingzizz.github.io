# imp.constants-to-variables · implication · draft translation

**Replacing the constants.** Now no variable in $V_0$ occurs in $d'$. For $x\in V_0$, in $d'$ replace $c_x$ by $x$. Replace every remaining constant in $d'$ belonging to $C$ by its own previously unused fresh variable. Denote the results of the replacement by $\psi^*$ and $t^*$. None of the inserted variables occurs in $d'$, so no quantifier there binds one and no capture takes place. They are also distinct from the variable in $d'$ denoted $y$. Hence connectives and quantifiers are preserved. If $t$ is freely substitutable in $\psi$ for $y$, then $t^*$ is also freely substitutable in $\psi^*$ for $y$, with
$$(\psi[t/y])^*=\psi^*[t^*/y].$$

> continued in proofs/imp.constants-to-variables.en.5.md
