# imp.balanced-hom-tensor-adjunction · implication · draft translation

**Constructing mutually inverse maps.** Given $f$, write $g(m)(n)=f(m\otimes n)$. Right $S$-linearity gives $g(m)(ns)=g(m)(n)s$, and the balancing relation gives $g(mr)(n)=g(m)(rn)$, hence $g(mr)=g(m)r$. Conversely, given a right $R$-linear map $g$, the map $(m,n)\mapsto g(m)(n)$ is biadditive and balanced; by `prop.balanced-tensor-universal` it uniquely induces a group homomorphism $f$. By the right-linearity of $g(m)$ over $S$, the map $f$ preserves the right action of $S$ on every pure tensor and hence everywhere. The two correspondences are pointwise inverse and preserve addition.

> continued in proofs/imp.balanced-hom-tensor-adjunction.en.3.md
