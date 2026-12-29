# imp.canonical-sheaf-representability · implication · draft translation

**First represent subsheaves of representables.** Take $F\subseteq h_Y$; then $u$ gives $f:U\to Y$. By `prop.topos-is-pretopos` and `prop.pretopos-factorization` write $f=mq$ where $q:U\to Q$ is the quotient of the kernel pair $R=U\times_Y U$ and $m$ is monic.

The single arrow $q$ covers. The two restrictions of $u$ to $R$ agree as checked in $F\subseteq h_Y$, so descend to $F(Q)$, with image in $h_Y(Q)$ equal to $m$. Thus $h_Q\to F$ is pointwise injective and locally surjective. The local preimages agree by injectivity, and representable presheaves are sheaves by `def.canonical-topology`, so the preimages glue uniquely.

> continued in proofs/imp.canonical-sheaf-representability.en.5.md
