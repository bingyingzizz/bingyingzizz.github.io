# imp.cohomology-exact-sequence · implication · draft translation

Write $Z^k=\ker d^k$ and $B^k=\operatorname{im}d^{k-1}$. Since $K^{k-1}\to B^k$ is epic, $\operatorname{coker}d^{k-1}$ is precisely $K^k/B^k$. By `prop.cycle-boundary-sequences` we have the short exact sequences
$$0\to Z^k\to K^k\to B^{k+1}\to0,\qquad 0\to B^{k+1}\to Z^{k+1}\to H^{k+1}(K)\to0.$$
Because $B^k\subseteq Z^k$, the epimorphism in the first sequence induces $q:K^k/B^k\to B^{k+1}$. The kernel of the composite $Z^k\hookrightarrow K^k\to K^k/B^k$ is $B^k$. By the coimage-to-image isomorphism in `prop.image-kernel-cokernel`, the induced $H^k(K)=Z^k/B^k\to K^k/B^k$ is monic. Morphisms out of $K^k/B^k$ annihilating this subobject correspond precisely to morphisms out of $K^k$ annihilating 

> continued in proofs/imp.cohomology-exact-sequence.en.3.md
