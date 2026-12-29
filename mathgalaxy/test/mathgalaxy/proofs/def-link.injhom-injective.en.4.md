# def-link.injhom-injective · implication · draft translation

For each bounded below, termwise injective target $T$, precomposition along a quasi-isomorphism gives a bijection on homotopy classes by `prop.quasi-iso-precompose-injective`. If $I$ and $J$ are joined by a zigzag of quasi-isomorphisms, then compose these bijections or their inverses according to the direction of each arrow. This gives a bijection natural in $T$, denoted $D_T:[J,T]\to[I,T]$, with brackets denoting homotopy classes. Take $f=D_J(1_J)$ and $g=D_I^{-1}(1_I)$. Naturality gives $gf=D_I(g)=1_I$, and $D_J(fg)=fD_I(g)=f=D_J(1_J)$, hence $fg=1_J$. Conversely, by `prop.cohomology-on-homotopy`, homotopy inverses induce mutually inverse cohomology maps.

> continued in proofs/def-link.injhom-injective.en.5.md
