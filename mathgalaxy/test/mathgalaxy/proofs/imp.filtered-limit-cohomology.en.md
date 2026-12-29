# imp.filtered-limit-cohomology · implication · draft translation

prop.chaus-cech-eq-h + prop.cech-as-colim + def.chaus + thm.tykhonov + def.cofiltered-category + prop.filtered-finite-cocones ⇒ prop.filtered-limit-cohomology

The Čech complex of a constant presheaf depends only on the nerve of the cover

Write $P_{Y}$ for the presheaf on a space $Y$ with value $A$ on nonempty opens and $0$ on the empty set. Its sheafification is the constant sheaf $A$, so by `prop.chaus-cech-eq-h` (presheaf version), $H^{n}(Y, A) \cong \check{H}^{n}(Y, P_{Y})$. The right side is the filtered colimit of Čech cohomology on finite open covers by `prop.cech-as-colim` and compactness. The complex for each cover depends only on its nerve.

> continued in proofs/imp.filtered-limit-cohomology.en.2.md
