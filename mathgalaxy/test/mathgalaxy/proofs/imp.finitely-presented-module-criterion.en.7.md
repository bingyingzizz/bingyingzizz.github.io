# imp.finitely-presented-module-criterion · implication · reviewed translation

**Then take finitely many relations.** By the universal property of the standard free module, choose a surjection $p:F=R^n\to M$ and put $K=\ker p$. Write $K$ as the filtered union of its finitely generated submodules $K_i$. Taking the natural surjections between the quotient modules for the inclusions, we get
$$\varinjlim_i F/K_i\cong M.$$
Indeed, by `prop.quotient-module-construction` and `prop.quotient-module-universal`, a compatible family of maps from the quotient modules to a fixed left module is equivalent to a single map out of $F$ that vanishes on every $K_i$. This says exactly that it vanishes on all of $K$, so it factors uniquely through $p$.

> continued in proofs/imp.finitely-presented-module-criterion.en.8.md
