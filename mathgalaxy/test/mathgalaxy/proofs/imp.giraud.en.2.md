# imp.giraud · implication · draft translation

**(2) $\implies$ (3).** By `def.canonical-topology`, every representable presheaf is a sheaf for the canonical topology. By `lem.yoneda` and (2), $\mathcal T\to\mathbf{Sh}(\mathcal T)$ is fully faithful and essentially surjective, hence an equivalence by `thm.equivalence-criterion`. The full subcategory $\mathcal C$ spanned by the small family of topological generators is small by local smallness. Equip $\mathcal C$ with the topology from `prop.generating-site-comparison`, which gives $\mathbf{Sh}(\mathcal T)\simeq\mathbf{Sh}(\mathcal C)$.

**(3) $\implies$ (4).** Sheaves form a full subcategory of presheaves, and `thm.sheafification` gives a reflection preserving finite limits.

> continued in proofs/imp.giraud.en.3.md
