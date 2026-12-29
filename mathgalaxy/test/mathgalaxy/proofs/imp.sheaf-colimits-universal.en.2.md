# imp.sheaf-colimits-universal · implication · draft translation

**1. Universality of colimits.** In sets, pullback along $f : Y' \to Y$ preserves colimits. Indeed, $\mathbf{Set}/Y$ is equivalent to the category of families of sets indexed by $Y$, colimits are computed fiberwise, and pullback simply reindexes the family. Thus for a diagram of sheaves $D \to Y$ and a map $Y' \to Y$ there is an isomorphism of presheaves $(\varinjlim^{\mathrm{P}} D) \times_{Y} Y' \cong \varinjlim^{\mathrm{P}}(D \times_{Y} Y')$. Apply $a$ to both sides. By left exactness the left side becomes $(\varinjlim D) \times_{Y} Y'$, and the right side becomes $\varinjlim(D \times_{Y} Y')$. $\blacksquare$

[Chinese original](./imp.sheaf-colimits-universal.md)
