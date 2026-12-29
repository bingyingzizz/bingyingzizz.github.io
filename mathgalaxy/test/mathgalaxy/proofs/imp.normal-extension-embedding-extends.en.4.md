# imp.normal-extension-embedding-extends · implication · draft translation

If there is an element $a\in E\setminus M$, then by `def.algebraic-extension` it is algebraic over $F$ and hence over $M$. Let $h$ be the minimal polynomial of $a$ over $M$ and let $g$ be its minimal polynomial over $F$. By `prop.algebraic-minimal-polynomial` these are irreducible over $M$ and $F$, respectively. By `lem.minimal-polynomial-base-change`, the polynomial $h$ divides $g$, so $h^{\tau}$ divides $g^{\tau}=g$. By normality $g$ splits over $E$, so by `thm.poly-ufd` the polynomial $h^{\tau}$ has a root in $E$. Viewing the embedding as an isomorphism onto its image field, we can apply `lem.isomorphism-extension` to extend $\tau$ to $M(a)$, contradicting maximality. Thus $M=E$.

> continued in proofs/imp.normal-extension-embedding-extends.en.5.md
