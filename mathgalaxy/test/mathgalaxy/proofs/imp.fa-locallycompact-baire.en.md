# imp.fa-locallycompact-baire · implication · draft translation

prop.lch-compact-neighborhood-base + prop.hausdorff-compact-closed + prop.compact-fip + def.dependent-choice + def.interior ⇒ thm.locally-compact-baire

Replacing nested balls by a chain of compact neighborhoods

Let $O_n$ be dense open sets in a locally compact Hausdorff space $X$, and take any nonempty open set $U$. Put $U_0=U$. If $U_{n-1}$ has already been chosen nonempty and open, choose a point in $U_{n-1}\cap O_n$, say $x_n$. By the existence of a compact neighborhood basis, this intersection contains a compact neighborhood of $x_n$, denoted $K_n$. Let $U_n=\operatorname{int}K_n$. Then
$$x_n\in U_n\subseteq K_n\subseteq U_{n-1}\cap O_n.$$

> continued in proofs/imp.fa-locallycompact-baire.en.2.md
