# imp.constants-to-variables · implication · draft translation

def.provability + def.substitution ⇒ lem.constants-to-variables

First avoid variable-name collisions, then replace the constants back with variables throughout the derivation

Take a derivation from $\Gamma^c$ to $\varphi^c$, say $d$. When checking its lines, include any finitely many formulas obtained by renaming bound variables in $d$ as well. Thus $d$ contains finitely many symbols and calls on finitely many premises $\gamma_1^c,\ldots,\gamma_m^c$. Let $V_0\subseteq V$ be the finite set of variables $x$ satisfying one of the following conditions: $x$ occurs free in some $\gamma_i$ or in $\varphi$, or $c_x$ occurs in $d$.

> continued in proofs/imp.constants-to-variables.en.2.md
