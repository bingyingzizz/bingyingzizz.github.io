# imp.filtered-limit-cohomology · implication · reviewed translation

prop.chaus-cech-eq-h + prop.cech-as-colim + def.chaus + thm.tykhonov + def.cofiltered-category + prop.filtered-finite-cocones ⇒ prop.filtered-limit-cohomology

The Čech complex of a constant presheaf depends only on the nerve of the cover

Write $P_{Y}$ for the presheaf on a space $Y$ taking the value $A$ on nonempty open sets and $0$ on the empty set. Its sheafification is the constant sheaf $A$, so by `prop.chaus-cech-eq-h` (presheaf case), $H^{n}(Y, A) \cong \check{H}^{n}(Y, P_{Y})$. The right-hand side is the filtered colimit of the Čech cohomology of finite open covers (`prop.cech-as-colim` and compactness), and the complex of each cover depends only on its nerve.

> continued in proofs/imp.filtered-limit-cohomology.en.2.md
