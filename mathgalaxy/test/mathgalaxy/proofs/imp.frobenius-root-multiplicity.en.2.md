# imp.frobenius-root-multiplicity · implication · draft translation

**$h(\gamma)\ne0$.** Comparing coefficients termwise according to `def.formal-derivative` gives $(Yh)'=h+Yh'$ and also $(\gamma h)'=\gamma h'$, so $g'=h+(Y-\gamma)h'$ and $g'(\gamma)=h(\gamma)$. Since $g$ is separable, that is, has no repeated roots in a splitting field, `thm.multiple-root-gcd` gives $\gcd(g,g')=1$. By the Bézout identity in $F[Y]$, there exist $u,v\in F[Y]$ such that $ug+vg'=1$. If $h(\gamma)=0$, then $g(\gamma)=g'(\gamma)=0$, and evaluating the identity in $M$ at $\gamma$ gives $0=1$, a contradiction.

> continued in proofs/imp.frobenius-root-multiplicity.en.3.md
