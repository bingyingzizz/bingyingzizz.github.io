# imp.q20-prufer-realizations-divisible · implication · draft translation

**Prüfer $p$-group**: $\mathbb{Z}[1/p]/\mathbb{Z} = \varinjlim_{k}\mathbb{Z}/p^{k}$, the embedding at stage $k$ is $[a]\mapsto a/p^k+\mathbb Z$; multiplication by $p$ between stages preserves this fraction, and the union of the images of all stages is the entire group. A compatible family of homomorphisms determines values at each stage, agreeing on overlaps by compatibility, and hence glues uniquely to a homomorphism on the whole group. This verifies the colimit property. By `prop.roots-of-unity-cyclic` choose a primitive $p$-th root of unity $z_1$, and use `thm.fundamental-algebra` to choose $z_{k+1}^p=z_k$ recursively. If $z_k$ has order $p^k$, $z_{k+1}$ has $p^{k+1}$-th pow

> continued in proofs/imp.q20-prufer-realizations-divisible.en.3.md
