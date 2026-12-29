# imp.reflective-limits · implication · draft translation

**Colimits.** Write the colimit structure maps as $u_j:D^\prime_j\to X$. By `def.adjoint` and `def.limit`, for $C'\in\mathcal{C}'$,
$$\operatorname{Hom}_{\mathcal{C}'}(FX,C')\cong\operatorname{Hom}_{\mathcal{C}}(X,iC')\cong\varprojlim_j\operatorname{Hom}_{\mathcal{C}}(D'_j,iC')=\varprojlim_j\operatorname{Hom}_{\mathcal{C}'}(D'_j,C'),$$
where the limit is taken over the opposite indexing category. By `prop.adjunction-triangles`, the composite bijection sends $a:FX\to C^\prime$ to the cocone $(i(a)\eta_Xu_j)_j$. Since the subcategory is full, each component is a morphism in the subcategory as well. The correspondence is natural in $C'$, so $FX$ is a colimit.

> continued in proofs/imp.reflective-limits.en.3.md
