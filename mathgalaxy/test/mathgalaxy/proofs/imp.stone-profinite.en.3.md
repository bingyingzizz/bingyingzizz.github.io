# imp.stone-profinite · implication · draft translation

It is injective. Distinct points $x,y$ have distinct connected components, so by `prop.component-clopen` there is a clopen $K$ containing $x$ but not $y$. The two-piece partition $\{K,S\setminus K\}$ distinguishes them.

It is surjective. Given a compatible family, any finitely many partitions admit a common refinement; its selected nonempty piece is contained in the intersection of the selected pieces. These pieces form a family of closed sets with the finite intersection property. By `prop.compact-fip` they have a common point, whose image is the given family.

> continued in proofs/imp.stone-profinite.en.4.md
