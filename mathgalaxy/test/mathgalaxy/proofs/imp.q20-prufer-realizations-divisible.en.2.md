# imp.q20-prufer-realizations-divisible · implication · reviewed translation

**Prüfer $p$-group**: $\mathbb{Z}[1/p]/\mathbb{Z} = \varinjlim_{k}\mathbb{Z}/p^{k}$, the embedding at stage $k$ is $[a]\mapsto a/p^k+\mathbb Z$; the transition maps given by multiplication by $p$ preserve this fraction, and the union of the images of all stages is the entire group. A compatible family of homomorphisms defines values on each stage. Compatibility ensures agreement on overlaps, giving a unique homomorphism on the full group and establishing the colimit property. By `prop.roots-of-unity-cyclic` take a primitive $p$-th root of unity $z_1$, and use `thm.fundamental-algebra` to choose $z_{k+1}^p=z_k$ recursively. If $z_k$ has order $p^k$, $z_{k+1}$ has $p^{k+1}$-th

> continued in proofs/imp.q20-prufer-realizations-divisible.en.3.md
