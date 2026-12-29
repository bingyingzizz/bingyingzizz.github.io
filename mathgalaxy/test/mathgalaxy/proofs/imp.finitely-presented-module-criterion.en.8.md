# imp.finitely-presented-module-criterion · implication · draft translation

**Now obtain finitely many relations.** By the universal property of the standard free module, choose a surjection $p:F=R^n\to M$ and put $K=\ker p$. Write $K$ as the filtered union of its finitely generated submodules $K_i$. Taking the natural surjections between quotient modules induced by inclusions gives

$$\varinjlim_i F/K_i\cong M.$$

Indeed, by `prop.quotient-module-construction` and `prop.quotient-module-universal`, a compatible family of maps from the quotients to a fixed left module amounts to a single map from $F$ vanishing on every $K_i$. This means precisely that it vanishes on all of $K$ and thus factors uniquely through $p$.

> continued in proofs/imp.finitely-presented-module-criterion.en.9.md
