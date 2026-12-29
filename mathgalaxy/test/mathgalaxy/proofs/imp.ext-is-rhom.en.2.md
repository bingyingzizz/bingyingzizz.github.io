# imp.ext-is-rhom · implication · draft translation

Take an abelian category with enough injectives. By `thm.k-plus-injectives`, let $K^\bullet\to I^\bullet$ be a bounded below injective resolution. Place $M$ in degree zero. By invertibility of quasi-isomorphisms in the derived category and the comparison theorem for bounded below complexes of injectives,
$$\operatorname{Ext}^n(M,K^\bullet)=\operatorname{Hom}_D(M,I^\bullet[n])\cong\operatorname{Hom}_{\mathbf K}(M,I^\bullet[n]).$$
By `prop.derived-category-additive`, localization preserves addition of morphisms, so this is a group isomorphism. A chain map is determined by $u:M\to I^n$, subject to $d^nu=0$. Two maps are homotopic exactly when their difference is $d^{n-1}v$, where $v:M\to I^{n-1}$; the sign arising from the s

> continued in proofs/imp.ext-is-rhom.en.3.md
