# imp.contractible-pair-homology · implication · draft translation

thm.long-exact-pair + prop.reduced-homology-properties ⇒ cor.contractible-pair-homology

Use the vanishing reduced homology of the whole space in the long exact sequence of the pair

By `prop.reduced-homology-properties`, the reduced homology of $X$ vanishes entirely, so $H_p(X)=0$ for $p\ge1$, and the augmentation induces an isomorphism $\bar\varepsilon_X:H_0(X)\cong\mathbb Z$. Below we use `thm.long-exact-pair`.

When $p\ge2$, both $H_p(X)$ and $H_{p-1}(X)$ are zero, so $\partial_*:H_p(X,A)\to H_{p-1}(A)$ is an isomorphism, and $H_{p-1}(A)=\widetilde H_{p-1}(A)$.

> continued in proofs/imp.contractible-pair-homology.en.2.md
