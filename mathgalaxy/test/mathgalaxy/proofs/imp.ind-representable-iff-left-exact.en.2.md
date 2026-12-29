# imp.ind-representable-iff-left-exact · implication · draft translation

**(2) implies (1).** By `thm.density`, $T\cong\varinjlim_{(X,x)\in\mathcal C/T}h_X$, and the indexing category $\mathcal C/T$ is small. By (2) it is also filtered, so $T$ is a small filtered colimit of representable presheaves.
**(1) implies (3).** Applying `prop.representable-preserves-limits` in $\mathcal C^{\mathrm{op}}$ shows that each $h_X=\operatorname{Hom}_{\mathcal C}(-,X)$ sends finite colimits of $\mathcal C$ to limits in sets. By `thm.presheaf-limits-colimits`, colimits of presheaves are computed objectwise, and by `prop.filtered-exact` filtered colimits of sets commute with finite limits, so $T$ has the same property.
**(3) implies (2).** The initial object 

> continued in proofs/imp.ind-representable-iff-left-exact.en.3.md
