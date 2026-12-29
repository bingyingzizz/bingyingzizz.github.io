# imp.constants-to-variables · implication · draft translation

def.provability + def.substitution ⇒ lem.constants-to-variables

First avoid variable-name collisions, then replace constants throughout the derivation

Take a derivation $d$ from $\Gamma^c$ to $\varphi^c$. If formulas obtained by renaming bound variables are used when checking lines, include those finitely many formulas in $d$ for processing together. Then $d$ contains only finitely many symbols and cites only finitely many premises $\gamma_1^c,\ldots,\gamma_m^c$. Let $V_0\subseteq V$ be the finite set of variables $x$ satisfying at least one of: $x$ occurs freely in some $\gamma_i$ or $\varphi$, or $c_x$ occurs in $d$.

> continued in proofs/imp.constants-to-variables.en.2.md
