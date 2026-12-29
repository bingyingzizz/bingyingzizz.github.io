# imp.orbit-coset-bijection · implication · draft translation

prop.stabilizer-subgroup + def.orbit + lem.left-coset-action + def.equivariant-map ⇒ prop.orbit-coset-bijection

Compare the conditions for equality of cosets and equality of image points

Since a stabilizer is a subgroup, we may take left cosets $gG_x=\{gk:k\in G_x\}$. If $gG_x=hG_x$, then $g\in hG_x$, i.e. $h^{-1}g\in G_x$. Conversely, if $k=h^{-1}g\in G_x$, then $kG_x=G_x$, because left multiplication by $k$ on that subgroup has inverse left multiplication by $k^{-1}$. Hence $gG_x=hkG_x=hG_x$.

> continued in proofs/imp.orbit-coset-bijection.en.2.md
