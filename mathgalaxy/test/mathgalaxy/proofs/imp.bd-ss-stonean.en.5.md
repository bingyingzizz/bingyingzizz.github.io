# imp.bd-ss-stonean · implication · draft translation

Apply `ex.bd-ss` in the slice. For any condensed set $X$, slice morphisms from $X\times S\to S$ to $I^q\times S\to S$ are equivalent to morphisms $X\times S\to I^q$ in the original topos. Taking these isomorphisms termwise and then taking sheaf cohomology gives

$$H^q_{\mathcal T/S}(j_S^{-1}X,j_S^{-1}N)\cong H^q_{\mathcal T}(X\times S,N).$$

Set $X=M^{s_{p,i}}$ to obtain the first page.

For the abutment, use `prop.ext-is-rhom` to compute ordinary Ext on the injective resolution above, then the adjunction, followed by `prop.slice-shriek-projection` and `lem.ext-stonean-section`:

> continued in proofs/imp.bd-ss-stonean.en.6.md
