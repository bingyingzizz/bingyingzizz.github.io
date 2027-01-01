# imp.balanced-hom-tensor-adjunction · implication · reviewed translation

**Constructing mutually inverse maps.** Given $f$, write $g(m)(n)=f(m\otimes n)$. Right $S$-linearity gives $g(m)(ns)=g(m)(n)s$, and the balancing relation gives $g(mr)(n)=g(m)(rn)$, so $g(mr)=g(m)r$. Conversely, given a right $R$-linear $g$, the map $(m,n)\mapsto g(m)(n)$ is biadditive and balanced, so by `prop.balanced-tensor-universal` it induces a unique group homomorphism $f$. By the right $S$-linearity of $g(m)$, $f$ preserves the right $S$-action on every pure tensor and hence everywhere. The two correspondences are pointwise inverse to each other and preserve addition.

> continued in proofs/imp.balanced-hom-tensor-adjunction.en.3.md
