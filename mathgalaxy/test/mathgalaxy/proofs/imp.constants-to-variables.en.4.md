# imp.constants-to-variables · implication · draft translation

**Replace constants back.** Variables of $V_0$ now never occur in $d'$. For $x\in V_0$ replace $c_x$ in $d'$ by $x$. Replace each remaining constant in $d'$ belonging to $C$ by an unused fresh variable. Write $\psi^*$ and $t^*$ for the substitution results. Inserted variables do not occur in $d'$, hence are not bound by any quantifier therein and no capture occurs; they also differ from variable $y$ in $d'$. Thus replacement preserves connectives and quantifiers. When $t$ is free for $y$ in $\psi$, $t^*$ is free for $y$ in $\psi^*$ as well, and
$$(\psi[t/y])^*=\psi^*[t^*/y].$$

> continued in proofs/imp.constants-to-variables.en.5.md
