# imp.lieg-integration · implication · draft translation

Indeed if $p(x)=p(a)p(w)$ and $w\in U$ then $k=a^{-1}xw^{-1}\in\ker p$ and $x=akw$. If $akw=ak_1w_1$ with $w,w_1\in U$ and $k,k_1\in\ker p$ then $p(w)=p(w_1)$, hence $w=w_1$ and $k=k_1$. Each $akU$ maps diffeomorphically under $p$ onto $p(a)V$, so $p$ is a covering map.

**Construct $F$.** Connected manifolds are path connected and locally path connected. By `prop.covering-index` the number of sheets of $p$ equals the index of a subgroup of $\pi_1(G)$. As $\pi_1(G)$ is trivial, $p$ has only one sheet. A bijective local diffeomorphism is a diffeomorphism, so $p$ is a Lie group isomorphism. Put $F=q\circ p^{-1}$; then $F$ is a smooth group homomorphism and $\mathrm dF_e(v)=\mathrm dq_e(v,u(v))=u(v)$.

> continued in proofs/imp.lieg-integration.en.5.md
