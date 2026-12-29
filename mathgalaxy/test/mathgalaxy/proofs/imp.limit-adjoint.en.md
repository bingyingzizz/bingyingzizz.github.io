# imp.limit-adjoint · implication · draft translation

ax.choice + def.adjoint + def.cone + def.limit + thm.lim-functor + prop.adjunction-opposite ⇒ prop.limit-adjoint

Identify the adjunction by the representing property of cones

In the permitted larger universe, choose a limit cone for each diagram. Functoriality of limits gives the functor $R$. Send $g:X\to RD$ to the family of projections $(\pi_i^Dg)_i$. A cone is precisely a natural transformation $\Delta X\to D$, so the universal property of the limit makes this correspondence a bijection. Precomposition clearly preserves the correspondence, and for $\alpha:D\to E$ we have $\pi_i^E R(\alpha)=\alpha_i\pi_i^D$. Hence the bijection is natural in both variables, that is, $\Delta\dashv R$.

> continued in proofs/imp.limit-adjoint.en.2.md
